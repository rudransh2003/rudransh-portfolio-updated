import { useGSAP } from '@gsap/react'
import { BaseEdge, getBezierPath, type EdgeProps } from '@xyflow/react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import type { JourneyEdge } from './layout'
import { TRAVEL_MS } from './useJourneyPlayer'

// A dashed track. When traveling, a glowing pulse runs along it and the
// track fills in behind it; once done, the track stays lit.
export function PulseEdge(props: EdgeProps<JourneyEdge>) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data } = props
  const [path] = getBezierPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition })
  const state = data?.state ?? 'idle'

  const fillRef = useRef<SVGPathElement>(null)
  const dotRef = useRef<SVGCircleElement>(null)
  const onArriveRef = useRef(data?.onArrive)
  useEffect(() => {
    onArriveRef.current = data?.onArrive
  }, [data?.onArrive])

  useGSAP(
    () => {
      const fill = fillRef.current
      const dot = dotRef.current
      if (!fill || !dot) return
      const len = fill.getTotalLength()

      if (state === 'traveling') {
        const progress = { t: 0 }
        gsap.set(fill, { opacity: 1, strokeDasharray: len, strokeDashoffset: len })
        gsap.set(dot, { opacity: 1 })
        gsap.to(progress, {
          t: 1,
          duration: TRAVEL_MS / 1000,
          ease: 'power2.inOut',
          onUpdate: () => {
            const p = fill.getPointAtLength(progress.t * len)
            dot.setAttribute('cx', String(p.x))
            dot.setAttribute('cy', String(p.y))
            fill.style.strokeDashoffset = String(len * (1 - progress.t))
          },
          onComplete: () => {
            gsap.to(dot, { opacity: 0, duration: 0.3 })
            onArriveRef.current?.()
          },
        })
      } else {
        gsap.set(dot, { opacity: 0 })
        gsap.set(fill, { opacity: state === 'done' ? 1 : 0, strokeDasharray: 'none', strokeDashoffset: 0 })
      }
    },
    { dependencies: [state, path] },
  )

  return (
    <>
      <BaseEdge id={id} path={path} style={{ stroke: 'var(--color-edge)', strokeWidth: 2, strokeDasharray: '10 6' }} />
      <path
        ref={fillRef}
        d={path}
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth={2.5}
        style={{ opacity: 0 }}
      />
      <circle
        ref={dotRef}
        r={4}
        fill="#fff"
        style={{ opacity: 0, filter: 'drop-shadow(0 0 6px var(--color-brand-soft))' }}
      />
    </>
  )
}
