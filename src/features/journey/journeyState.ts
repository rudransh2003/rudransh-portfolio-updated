// Which step is active / visited, shared with the nodes through context.
// Kept out of the node objects on purpose: React Flow then never has to rebuild
// the nodes when the journey steps, and dragging only touches the dragged node.
// `remove` lets a node take itself off the pipeline.
import { createContext, useContext } from 'react'

export type NodeState = 'idle' | 'visited' | 'active' | 'background'

export const JourneyStateContext = createContext<{
  active: number
  visitedMax: number
  /** the journey is playing: everything but the active card steps back */
  running: boolean
  remove: (id: string) => void
}>({ active: 0, visitedMax: 0, running: false, remove: () => {} })

export function useNodeState(index: number): NodeState {
  const { active, visitedMax, running } = useContext(JourneyStateContext)
  if (index === active) return 'active'
  if (running) return 'background'
  return index <= visitedMax ? 'visited' : 'idle'
}

export const useRemoveNode = () => useContext(JourneyStateContext).remove
