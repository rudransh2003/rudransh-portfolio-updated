// The editable pipeline: which milestones are on the canvas, and in what order.
// Pure helpers + one hook. No JSX, no copy.
import { useCallback, useMemo, useState } from 'react'
import type { Milestone } from '../../types'
import { buildSteps } from './layout'

/** Drag-and-drop payload type for library items. */
export const LIBRARY_MIME = 'application/x-journey-milestone'

/** Put `id` at step index `slot` (1 = first after start), moving it if already there. */
export function placeAt(order: string[], id: string, slot: number) {
  const rest = order.filter((x) => x !== id)
  const i = Math.max(0, Math.min(rest.length, slot - 1))
  return [...rest.slice(0, i), id, ...rest.slice(i)]
}

const sameOrder = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i])

export function usePipeline(milestones: Milestone[]) {
  const initial = useMemo(() => milestones.map((m) => m.id), [milestones])
  const byId = useMemo(() => new Map(milestones.map((m) => [m.id, m])), [milestones])
  const [order, setOrder] = useState(initial)

  const steps = useMemo(() => buildSteps(order.map((id) => byId.get(id)!)), [order, byId])
  const onCanvas = useMemo(() => new Set(order), [order])

  // each update returns the same array when nothing changed, so React skips the render
  const place = useCallback(
    (id: string, slot: number) =>
      setOrder((o) => {
        const next = placeAt(o, id, slot)
        return sameOrder(o, next) ? o : next
      }),
    [],
  )
  const add = useCallback((id: string) => setOrder((o) => (o.includes(id) ? o : [...o, id])), [])
  const remove = useCallback((id: string) => setOrder((o) => o.filter((x) => x !== id)), [])
  const reset = useCallback(() => setOrder(initial), [initial])

  return {
    order,
    steps,
    onCanvas,
    isDefault: sameOrder(order, initial),
    place,
    add,
    remove,
    reset,
  }
}

export type Pipeline = ReturnType<typeof usePipeline>

/**
 * Library panel open/closed. Closed until asked for, so the canvas starts calm;
 * it folds away when the journey starts (the camera needs the room).
 */
export function useLibraryOpen(started: boolean) {
  const [open, setOpen] = useState(false)
  const [seenStarted, setSeenStarted] = useState(started)
  if (seenStarted !== started) {
    setSeenStarted(started)
    if (started) setOpen(false)
  }
  return [open, setOpen] as const
}
