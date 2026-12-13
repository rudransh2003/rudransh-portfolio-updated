import { useGSAP } from '@gsap/react'
import clsx from 'clsx'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useState } from 'react'
import { interview } from '../../content/portfolio'
import { navigateTo } from './stageNav'
import type { StageId } from '../../types'

// Fixed progress rail on the right: which interview stage you're in.
export function StageRail() {
  const [active, setActive] = useState<StageId>('intro')

  useGSAP(() => {
    // A stage becomes active when its top reaches mid-screen; scrolling back
    // above it hands over to the previous stage.
    interview.stages.slice(1).forEach((stage, i) => {
      const previous = interview.stages[i].id
      ScrollTrigger.create({
        trigger: `#${stage.id}`,
        start: 'top center',
        refreshPriority: -1,
        onEnter: () => setActive(stage.id),
        onLeaveBack: () => setActive(previous),
      })
    })
  })

  return (
    <nav aria-label="Interview stages" className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col gap-4 md:flex">
      {interview.stages.map((s) => {
        const on = s.id === active
        return (
          <button
            key={s.id}
            onClick={() => navigateTo(s.id)}
            aria-label={s.short}
            aria-current={on ? 'step' : undefined}
            className="group flex items-center justify-end gap-3 py-1"
          >
            <span
              className={clsx(
                'text-xs whitespace-nowrap text-white/0 transition-all duration-300 translate-x-1',
                'group-hover:translate-x-0 group-hover:text-white/70 group-focus-visible:translate-x-0 group-focus-visible:text-white/70',
              )}
            >
              <span className="mr-2 tabular-nums">{s.number}</span>
              {s.short}
            </span>
            <span
              className={clsx(
                'h-px rounded-full transition-all duration-500',
                on ? 'w-6 bg-white' : 'w-3 bg-white/25 group-hover:bg-white/50',
              )}
            />
          </button>
        )
      })}
    </nav>
  )
}
