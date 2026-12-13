import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { SocialLinks } from '../../components/SocialLinks'
import { interview, profile } from '../../content/portfolio'
import { navigateTo } from '../interview/stageNav'
import { usePrefersReducedMotion } from '../journey/useJourneyPlayer'
import { useHeroIntro } from './useHeroIntro'

// Stage 01. The orb (VoiceOrb, rendered in App) sits behind this section.
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const stage = interview.stages[0]
  useHeroIntro(ref, interview.answer, reduced)

  return (
    <section ref={ref} id={stage.id} className="relative h-[100svh]">
      <div className="h-full">
        <div data-hero-ui className="relative z-30 mx-auto flex h-full w-full max-w-6xl flex-col px-5 md:px-8">
          <div className="flex-1" />

          {/* live caption: your answer types out */}
          <div className="mb-16 max-w-4xl md:mb-24">
            <p className="text-sm text-white/70">
              {profile.name} <span className="text-white/50">· {profile.role}</span>
            </p>
            <h1 className="mt-3 min-h-[1.2em] text-4xl leading-display font-semibold tracking-tight text-white md:text-6xl">
              <span className="sr-only">{interview.answer}</span>
              <span data-answer-text aria-hidden />
              <span data-cursor aria-hidden className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] bg-white/70 motion-safe:animate-pulse" />
            </h1>

            {/* what you do, under the headline; fades in with the links ([data-after]) */}
            <p data-after className="mt-6 max-w-2xl text-base leading-relaxed text-white/60 opacity-0 md:text-lg">
              {profile.intro}
            </p>

            <div data-after className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm opacity-0">
              {/* -ml-2 lines the first icon up with the text above, past the button's padding */}
              <SocialLinks className="-ml-2" />
              <button
                onClick={() => navigateTo(interview.stages[1].id)}
                className="inline-flex items-center gap-1.5 text-white/50 transition hover:text-white sm:ml-auto"
              >
                {interview.scrollHint} <ArrowDown size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
