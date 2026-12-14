import { useGSAP } from '@gsap/react'
import clsx from 'clsx'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Fragment, useRef } from 'react'
import type { InterviewStage } from '../../types'
import { usePrefersReducedMotion } from '../journey/useJourneyPlayer'

gsap.registerPlugin(ScrollTrigger)

// The interviewer's question that opens each stage. Words light up as you
// scroll, like a caption being spoken. `compact` is for stages where the
// content (e.g. the full-screen canvas) should own the screen.
export function StageHeader({
  stage,
  className,
  compact = false,
  muted = false,
}: {
  stage: InterviewStage
  className?: string
  compact?: boolean
  /** The question steps back so the answer under it leads. */
  muted?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.fromTo(
        '[data-word]',
        // no filter: blur here. It repaints every word each frame, and this reveal
        // runs during the dive's landing, where frames matter most.
        { opacity: 0.12, y: 10 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 45%', scrub: 1 },
        },
      )
      gsap.fromTo(
        '[data-meta]',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.6, scrollTrigger: { trigger: ref.current, start: 'top 85%' } },
      )
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <header ref={ref} className={clsx('max-w-4xl', className ?? 'mb-10 md:mb-14')}>
      <h2
        className={clsx(
          'leading-display font-semibold tracking-tight',
          muted ? 'text-white/40' : 'text-white',
          compact ? 'text-3xl md:text-5xl' : 'text-4xl md:text-6xl',
        )}
      >
        {stage.question.split(' ').map((word, i) => (
          <Fragment key={i}>
            <span data-word className="inline-block">
              {word}
            </span>{' '}
          </Fragment>
        ))}
      </h2>
      {stage.subtitle && (
        <p
          data-meta
          className={clsx('text-white/50', compact ? 'mt-3 max-w-2xl text-sm md:text-base' : 'mt-5 max-w-2xl md:text-lg')}
        >
          {stage.subtitle}
        </p>
      )}
    </header>
  )
}
