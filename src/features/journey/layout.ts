// Turns journey content into React Flow nodes/edges. Pure functions, no JSX, no copy.
import type { Edge, Node } from '@xyflow/react'
import type { Focus, JourneyContent, Milestone } from '../../types'

// 'ghost' is the dashed placeholder showing where a library item will land
export type StepKind = 'start' | 'milestone' | 'end' | 'ghost'
export const GHOST_ID = '__ghost'
export interface Step {
  id: string
  kind: StepKind
  milestone?: Milestone
}

// Node data is static content only; active/visited state comes from journeyState.ts.
export type JourneyNodeData = {
  kind: StepKind
  index: number
  title: string
  subtitle: string
  date?: string
  focus?: Focus
}
export type JourneyNode = Node<JourneyNodeData, 'journey'>

export type EdgeState = 'idle' | 'traveling' | 'done'
export type JourneyEdgeData = { state: EdgeState; onArrive?: () => void }
export type JourneyEdge = Edge<JourneyEdgeData, 'pulse'>

// Grid geometry. Positions are node centres (canvas uses nodeOrigin [0.5, 0.5]).
// 3 columns keeps the graph compact, so the canvas can fit it at a larger zoom.
const COLS = 3
const GAP_X = 400 // node width (320) + room for the edge between them
const GAP_Y = 220

/** start → milestones (in pipeline order) → end, in play order. */
export function buildSteps(milestones: Milestone[]): Step[] {
  return [
    { id: 'start', kind: 'start' },
    ...milestones.map((m) => ({ id: m.id, kind: 'milestone' as const, milestone: m })),
    { id: 'end', kind: 'end' },
  ]
}

/** Serpentine grid: row 0 runs left→right, row 1 right→left, and so on. */
export function stepPosition(index: number) {
  const row = Math.floor(index / COLS)
  const colInRow = index % COLS
  const col = row % 2 === 0 ? colInRow : COLS - 1 - colInRow
  return { x: col * GAP_X, y: row * GAP_Y }
}

/** Grid slot (step index between first and last) whose centre is closest to a canvas point. */
export function nearestSlot(point: { x: number; y: number }, first: number, last: number) {
  let best = first
  let bestDist = Infinity
  for (let i = first; i <= last; i++) {
    const p = stepPosition(i)
    const dist = (p.x - point.x) ** 2 + (p.y - point.y) ** 2
    if (dist < bestDist) [best, bestDist] = [i, dist]
  }
  return best
}

/**
 * Fresh nodes for the current steps, keeping what React Flow already knows about
 * nodes that stay (their measured size), so a reorder doesn't re-measure everything.
 */
export function syncNodes(current: JourneyNode[], fresh: JourneyNode[], heldId: string | null): JourneyNode[] {
  const byId = new Map(current.map((n) => [n.id, n]))
  return fresh.map((n) => {
    const old = byId.get(n.id)
    if (!old) return n
    // the card under the pointer stays where the pointer has it
    if (n.id === heldId) return { ...old, data: n.data }
    return { ...old, position: n.position, data: n.data, dragging: false }
  })
}

/**
 * Steps as they'd be if `id` went to `slot`: the live preview while dragging.
 * An id that isn't on the canvas yet (a library item) shows as the ghost placeholder.
 */
export function previewSteps(steps: Step[], id: string, slot: number): Step[] {
  const moving = steps.find((s) => s.id === id) ?? { id: GHOST_ID, kind: 'ghost' as const }
  const middle = steps.slice(1, -1).filter((s) => s.id !== id)
  const i = Math.max(0, Math.min(middle.length, slot - 1))
  return [steps[0], ...middle.slice(0, i), moving, ...middle.slice(i), steps[steps.length - 1]]
}

/** Every node sits on its grid slot; React Flow owns them between syncs (dragging moves them). */
export function buildNodes(steps: Step[], content: JourneyContent): JourneyNode[] {
  return steps.map((step, index) => {
    const m = step.milestone
    const text =
      step.kind === 'start'
        ? { title: content.start.label, subtitle: content.start.caption }
        : step.kind === 'end'
          ? { title: content.end.label, subtitle: content.end.title }
          : step.kind === 'ghost'
            ? { title: '', subtitle: '' }
            : { title: m!.title, subtitle: m!.short, date: m!.date, focus: m!.focus }
    return {
      id: step.id,
      type: 'journey',
      position: stepPosition(index),
      // only milestone cards move; start, end and the placeholder stay put
      draggable: step.kind === 'milestone',
      data: { kind: step.kind, index, ...text },
    }
  })
}

/** Which handles connect step i to step i+1, based on where the next node sits. */
function handlesBetween(from: number, to: number) {
  const a = stepPosition(from)
  const b = stepPosition(to)
  if (b.y > a.y) return { sourceHandle: 's-bottom', targetHandle: 't-top' }
  if (b.x > a.x) return { sourceHandle: 's-right', targetHandle: 't-left' }
  return { sourceHandle: 's-left', targetHandle: 't-right' }
}

export function buildEdges(
  steps: Step[],
  visitedMax: number,
  travelingTo: number | null,
  onArrive: () => void,
): JourneyEdge[] {
  return steps.slice(1).map((step, i) => {
    const target = i + 1
    const state: EdgeState =
      travelingTo === target ? 'traveling' : target <= visitedMax ? 'done' : 'idle'
    return {
      id: `e-${steps[i].id}-${step.id}`,
      source: steps[i].id,
      target: step.id,
      type: 'pulse',
      ...handlesBetween(i, target),
      data: { state, onArrive: state === 'traveling' ? onArrive : undefined },
    }
  })
}

/**
 * Where the camera goes while the journey runs: the active card centred in the free
 * space (left of the detail panel on desktop, above the bottom sheet on phones),
 * zoomed to fit that space. Returns the offset to add to the node's centre for
 * setCenter, and the zoom. Sizes are in screen px.
 */
export function focusCamera(width: number, height: number, desktop: boolean) {
  const CARD = { w: 320, h: 140 } // a milestone card, with its scale-up when active
  // free area: [left, right] × [top, bottom]
  const free = desktop
    ? // detail panel: md:right-40 (160) + md:w-[420px]; top status line; bottom controls bar
      { left: 24, right: width - 580 - 24, top: 72, bottom: height - 96 }
    : // bottom sheet takes 55% of the height
      { left: 12, right: width - 12, top: 64, bottom: height * 0.45 - 8 }
  const freeW = Math.max(160, free.right - free.left)
  const freeH = Math.max(120, free.bottom - free.top)
  // a margin round the card so neighbours don't crowd it
  const zoom = Math.max(0.5, Math.min(1.05, freeW / (CARD.w + 140), freeH / (CARD.h + 90)))
  const sx = (free.left + free.right) / 2
  const sy = (free.top + free.bottom) / 2
  return { zoom, dx: (width / 2 - sx) / zoom, dy: (height / 2 - sy) / zoom }
}
