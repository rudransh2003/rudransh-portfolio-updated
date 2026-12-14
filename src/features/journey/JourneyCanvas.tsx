import {
  Background,
  BackgroundVariant,
  ReactFlow,
  useReactFlow,
  type FitViewOptions,
  type OnNodesChange,
} from '@xyflow/react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { journey } from '../../content/portfolio'
import {
  GHOST_ID,
  buildEdges,
  buildNodes,
  nearestSlot,
  focusCamera,
  previewSteps,
  stepPosition,
  syncNodes,
  type JourneyNode,
} from './layout'
import { JourneyStateContext } from './journeyState'
import { LIBRARY_MIME, type Pipeline } from './pipeline'
import { MilestoneNode } from './MilestoneNode'
import { PulseEdge } from './PulseEdge'
import { TRAVEL_MS, type JourneyPlayer } from './useJourneyPlayer'

const nodeTypes = { journey: MilestoneNode }
const edgeTypes = { pulse: PulseEdge }
const isDesktop = () => window.matchMedia('(min-width: 768px)').matches
// Keep the graph below the overlaid stage heading and above the controls bar.
// Desktop leaves room for the stage rail (right) and, when open, the library (left).
// No stage rail on phones, so no extra right margin.
function fitOptions(libraryOpen: boolean): FitViewOptions {
  // maxZoom: a short pipeline (everything removed) must not blow up to fill the screen
  if (!isDesktop()) return { maxZoom: 1, padding: { top: '220px', bottom: '110px', left: '6%', right: '6%' } }
  // the open library sits on the content column's left edge (see .left-content), 16rem wide
  const libraryRight = Math.max(0, (window.innerWidth - 1152) / 2) + 32 + 256
  const left = libraryOpen ? (`${libraryRight + 30}px` as const) : '6%'
  return { maxZoom: 1, padding: { top: '210px', bottom: '110px', left, right: '170px' } }
}

interface Props {
  pipeline: Pipeline
  player: JourneyPlayer
  libraryOpen: boolean
}

export function JourneyCanvas({ pipeline, player, libraryOpen }: Props) {
  const { setCenter, fitView, getNode, screenToFlowPosition } = useReactFlow()
  const wrapRef = useRef<HTMLDivElement>(null)
  const { active, visitedMax, travelingTo, started, arrive, goTo, reducedMotion } = player
  const { steps, place, remove } = pipeline

  // React Flow owns the nodes between pipeline edits: its own changes (measuring,
  // dragging) are applied as they come, so a drag only ever touches one node.
  // Active/visited state reaches the nodes through context instead of node data.
  const [nodes, setNodes] = useState(() => buildNodes(steps, journey))
  const onNodesChange: OnNodesChange<JourneyNode> = useCallback(
    (changes) => setNodes((current) => changes.applyTo(current)),
    [],
  )
  // While something is dragged, `preview` says where it would land, and the other
  // cards slide aside to show it. A library item shows as a dashed ghost card.
  const [preview, setPreview] = useState<{ id: string; slot: number } | null>(null)
  const showPreview = useCallback(
    (id: string, slot: number) => setPreview((p) => (p?.id === id && p.slot === slot ? p : { id, slot })),
    [],
  )
  const layoutSteps = useMemo(
    () => (preview ? previewSteps(steps, preview.id, preview.slot) : steps),
    [steps, preview],
  )
  // the card being dragged follows the pointer, not its slot
  const heldId = preview && preview.id !== GHOST_ID ? preview.id : null

  // layout changed (edit committed, or preview moved): glide every node to its slot
  const [syncedLayout, setSyncedLayout] = useState(layoutSteps)
  if (syncedLayout !== layoutSteps) {
    setSyncedLayout(layoutSteps)
    setNodes((current) => syncNodes(current, buildNodes(layoutSteps, journey), heldId))
  }

  const journeyState = useMemo(() => ({ active, visitedMax, running: started, remove }), [active, visitedMax, started, remove])
  // stable, so React Flow never sees new fit options mid-drag
  const [fitViewOptions] = useState(() => fitOptions(libraryOpen))

  // a drop must not also count as a click that opens the node
  const lastDragEnd = useRef(0)

  const edges = useMemo(
    () => buildEdges(layoutSteps, visitedMax, travelingTo, arrive),
    [layoutSteps, visitedMax, travelingTo, arrive],
  )

  // Camera: follow the pulse to its target, leaving room for the detail panel.
  // Before start, the <ReactFlow fitView> prop frames the whole graph; we only re-fit after a restart.
  const focus = travelingTo ?? active
  const wasStarted = useRef(false)
  useEffect(() => {
    const duration = reducedMotion ? 0 : TRAVEL_MS
    if (!started) {
      if (wasStarted.current) fitView({ ...fitOptions(libraryOpen), duration })
      wasStarted.current = false
      return
    }
    wasStarted.current = true
    // follow the node wherever it was dragged to
    const { x, y } = getNode(steps[focus].id)?.position ?? stepPosition(focus)
    const box = wrapRef.current
    if (!box) return
    const { zoom, dx, dy } = focusCamera(box.clientWidth, box.clientHeight, isDesktop())
    setCenter(x + dx, y + dy, { zoom, duration })
    // libraryOpen only shapes the next fit; toggling it shouldn't move the camera
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, started, reducedMotion, setCenter, fitView, getNode, steps])

  // A node added or removed changes the graph's shape, and the library opening or
  // closing changes the room it has. The initial refit also waits for node measurement.
  const count = steps.length
  const framed = useRef({ count: -1, libraryOpen })
  useEffect(() => {
    if (started || (count === framed.current.count && libraryOpen === framed.current.libraryOpen)) return
    framed.current = { count, libraryOpen }
    // wait a frame or two so a newly added node is measured before fitting
    const t = window.setTimeout(() => fitView({ ...fitOptions(libraryOpen), duration: reducedMotion ? 0 : 600 }), 80)
    return () => window.clearTimeout(t)
  }, [count, started, libraryOpen, reducedMotion, fitView])

  // Dragging a card previews its new slot live; letting go commits it.
  const slotFor = useCallback((point: { x: number; y: number }) => nearestSlot(point, 1, steps.length - 2), [steps.length])
  const onNodeDrag = useCallback(
    (_: unknown, node: JourneyNode) => showPreview(node.id, slotFor(node.position)),
    [showPreview, slotFor],
  )
  const onNodeDragStop = useCallback(
    (_: unknown, node: JourneyNode) => {
      lastDragEnd.current = performance.now()
      place(node.id, slotFor(node.position))
      setPreview(null) // the card then glides from the pointer to its slot
    },
    [place, slotFor],
  )

  // Library items dragged over the canvas: a ghost card opens the slot they'd take
  // (any slot up to and including the end's), and dropping inserts them there.
  const librarySlot = (e: React.DragEvent) =>
    nearestSlot(screenToFlowPosition({ x: e.clientX, y: e.clientY }), 1, steps.length - 1)
  const onDragOver = (e: React.DragEvent) => {
    if (!e.dataTransfer.types.includes(LIBRARY_MIME)) return
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
    showPreview(GHOST_ID, librarySlot(e))
  }
  const onDrop = (e: React.DragEvent) => {
    const id = e.dataTransfer.getData(LIBRARY_MIME)
    setPreview(null)
    if (!id) return
    e.preventDefault()
    place(id, librarySlot(e))
  }
  const onDragLeave = (e: React.DragEvent) => {
    // dragleave also fires moving between children; only clear when truly leaving
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPreview(null)
  }
  // a drag cancelled anywhere (Esc, dropped outside) clears the ghost
  useEffect(() => {
    const clear = () => setPreview((p) => (p?.id === GHOST_ID ? null : p))
    window.addEventListener('dragend', clear)
    return () => window.removeEventListener('dragend', clear)
  }, [])

  return (
    <JourneyStateContext value={journeyState}>
      <ReactFlow<JourneyNode>
        ref={wrapRef}
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        nodeOrigin={[0.5, 0.5]}
        onNodesChange={onNodesChange}
        onNodeDrag={onNodeDrag}
        onNodeDragStop={onNodeDragStop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onNodeClick={(_, node) => {
          if (node.data.kind === 'ghost' || performance.now() - lastDragEnd.current < 200) return
          goTo(node.data.index)
        }}
        forceColorMode="dark"
        fitView
        fitViewOptions={fitViewOptions}
        minZoom={0.3}
        maxZoom={1.6}
        nodesDraggable
        nodesConnectable={false}
        elementsSelectable={false}
        // bottom-right belongs to the mini orb
        attributionPosition="top-right"
        zoomOnScroll={false}
        preventScrolling={false}
      >
        {/* the pattern scales with zoom (fitted at ~0.6), so size is set for that, not 1:1 */}
        <Background variant={BackgroundVariant.Dots} gap={24} size={2.4} color="var(--color-grid-dot)" />
      </ReactFlow>
    </JourneyStateContext>
  )
}
