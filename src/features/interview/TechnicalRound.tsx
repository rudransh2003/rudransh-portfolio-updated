import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { interview, technical } from '../../content/portfolio'
import { usePrefersReducedMotion } from '../journey/useJourneyPlayer'
import { StageHeader } from './StageHeader'

gsap.registerPlugin(ScrollTrigger)

// Stage 03: skill groups as a typographic list, frontend first. No cards: rows and hairlines.
export function TechnicalRound() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const stage = interview.stages[2]

  useGSAP(
    () => {
      if (reduced) return
      ScrollTrigger.batch('[data-skill]', {
        start: 'top 88%',
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06 }),
      })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <section ref={ref} id={stage.id} className="relative mx-auto w-full max-w-6xl px-5 py-28 md:px-8 md:py-40">
      <StageHeader stage={stage} compact />

      <div className="space-y-16">
        {technical.groups.map((g) => (
          <div key={g.title}>
            <h3 className="label mb-4">{g.title}</h3>
            <ul className="border-b border-white/10">
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  data-skill
                  className="group grid gap-1 border-t border-white/10 py-5 transition-colors duration-300 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8 md:py-6"
                >
                  <span className="text-lg font-medium text-white transition-transform duration-300 group-hover:translate-x-1 md:text-xl">
                    {s.name}
                  </span>
                  <span className="text-white/50 transition-colors duration-300 group-hover:text-white/70">{s.proof}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
