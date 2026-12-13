// The journey "engine": which step is active, whether a pulse is traveling,
// and whether the detail panel is open. No JSX, no copy.
import { useCallback, useEffect, useState } from 'react'

/** How long the pulse takes to travel one edge. */
export const TRAVEL_MS = 1100

export function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

interface PlayerState {
  active: number
  travelingTo: number | null
  visitedMax: number
  panelOpen: boolean
}

const INITIAL: PlayerState = { active: 0, travelingTo: null, visitedMax: 0, panelOpen: false }

/** `pipelineKey` changes whenever the pipeline is edited; the journey then starts over. */
export function useJourneyPlayer(stepCount: number, pipelineKey: string) {
  const reducedMotion = usePrefersReducedMotion()
  const [state, setState] = useState<PlayerState>(INITIAL)
  const last = stepCount - 1

  // reset during render (not in an effect) so no frame ever shows a stale step index
  const [playedKey, setPlayedKey] = useState(pipelineKey)
  if (playedKey !== pipelineKey) {
    setPlayedKey(pipelineKey)
    setState(INITIAL)
  }

  const goTo = useCallback(
    (index: number) => {
      const i = Math.max(0, Math.min(last, index))
      setState((s) => ({
        active: i,
        travelingTo: null,
        visitedMax: Math.max(s.visitedMax, i),
        panelOpen: i > 0,
      }))
    },
    [last],
  )

  /** Called by the edge when its pulse reaches the next node. Safe to call twice. */
  const arrive = useCallback(() => {
    setState((s) =>
      s.travelingTo === null
        ? s
        : { active: s.travelingTo, travelingTo: null, visitedMax: Math.max(s.visitedMax, s.travelingTo), panelOpen: true },
    )
  }, [])

  const next = useCallback(() => {
    setState((s) => {
      if (s.travelingTo !== null || s.active >= last) return s
      const target = s.active + 1
      if (reducedMotion) {
        return { active: target, travelingTo: null, visitedMax: Math.max(s.visitedMax, target), panelOpen: true }
      }
      return { ...s, travelingTo: target, panelOpen: false }
    })
  }, [last, reducedMotion])

  const prev = useCallback(() => {
    setState((s) => {
      if (s.travelingTo !== null || s.active === 0) return s
      const i = s.active - 1
      return { ...s, active: i, panelOpen: i > 0 }
    })
  }, [])

  const restart = useCallback(() => setState(INITIAL), [])
  const closePanel = useCallback(() => setState((s) => ({ ...s, panelOpen: false })), [])
  const skipToEnd = useCallback(() => goTo(last), [goTo, last])

  // Fallback: if an edge never reports arrival (e.g. unmounted), arrive anyway.
  useEffect(() => {
    if (state.travelingTo === null) return
    const t = window.setTimeout(arrive, TRAVEL_MS + 500)
    return () => window.clearTimeout(t)
  }, [state.travelingTo, arrive])

  // Keyboard: ← → step, Esc closes the panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea')) return
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'Escape') closePanel()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, closePanel])

  return {
    ...state,
    started: state.visitedMax > 0 || state.travelingTo !== null,
    isFirst: state.active === 0,
    isLast: state.active === last,
    reducedMotion,
    next,
    prev,
    goTo,
    arrive,
    restart,
    closePanel,
    skipToEnd,
  }
}

export type JourneyPlayer = ReturnType<typeof useJourneyPlayer>
