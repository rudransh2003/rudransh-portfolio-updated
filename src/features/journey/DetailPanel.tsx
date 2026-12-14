import { useGSAP } from '@gsap/react'
import clsx from 'clsx'
import gsap from 'gsap'
import { Mail, X } from 'lucide-react'
import { useRef } from 'react'
import { journey, ui } from '../../content/portfolio'
import { linkProps } from '../../lib/links'
import type { Step } from './layout'

interface Props {
  step: Step
  animate: boolean
  onClose: () => void
}

// Right-hand sheet on desktop, bottom sheet on mobile.
export function DetailPanel({ step, animate, onClose }: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!animate) return
      gsap.fromTo(ref.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
      gsap.fromTo(
        '[data-reveal]',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.06, delay: 0.12 },
      )
    },
    { scope: ref, dependencies: [step.id] },
  )

  const m = step.milestone

  return (
    <aside
      ref={ref}
      data-lenis-prevent
      className={clsx(
        'panel absolute z-10 flex flex-col overflow-y-auto p-6 [scrollbar-color:rgb(255_255_255/0.15)_transparent] [scrollbar-width:thin]',
        // pb-24 on phones: the controls bar floats over the sheet's bottom edge
        'inset-x-2 bottom-2 max-h-[55%] rounded-2xl pb-24 md:pb-6',
        // right-40 leaves room for the fixed stage rail and its label
        'md:inset-x-auto md:top-20 md:right-40 md:bottom-24 md:max-h-none md:w-[420px]',
      )}
    >
      {/* z-10: the content rows below are GSAP-animated (transformed), which stacks them
          above an un-indexed absolute button and swallowed its clicks */}
      <button
        onClick={onClose}
        aria-label={ui.close}
        className="icon-btn absolute top-3 right-3 z-10"
      >
        <X size={16} />
      </button>

      {m ? (
        <>
          {m.date && (
            <p data-reveal className="label">
              {m.date}
            </p>
          )}
          <h3 data-reveal className="mt-3 pr-8 text-2xl font-semibold tracking-tight text-white">
            {m.title}
          </h3>
          <p data-reveal className="mt-3 leading-relaxed text-white/70">
            {m.summary}
          </p>

          {m.media && (
            <img data-reveal src={m.media.src} alt={m.media.alt} className="mt-5 rounded-xl border border-white/10" />
          )}

          <dl data-reveal className="mt-6 grid grid-cols-2 gap-2.5">
            {m.metrics.map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/3 px-3.5 py-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-white tabular-nums">{s.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-white/55">{s.label}</dd>
              </div>
            ))}
          </dl>

          <Section title={ui.built} items={m.built} />

          <div data-reveal className="mt-7">
            <h4 className="label mb-2">{ui.stack}</h4>
            <p className="text-sm text-white/70">{m.stack.join(' · ')}</p>
          </div>
        </>
      ) : (
        <>
          <h3 data-reveal className="pr-8 text-2xl font-semibold tracking-tight text-white">
            {journey.end.title}
          </h3>
          <p data-reveal className="mt-3 text-sm leading-relaxed text-white/70">
            {journey.end.summary}
          </p>
          <a
            data-reveal
            href={journey.end.cta.href}
            {...linkProps(journey.end.cta.href)}
            className="btn-primary btn-sm mt-6 w-fit"
          >
            <Mail size={16} /> {journey.end.cta.label}
          </a>
        </>
      )}
    </aside>
  )
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div data-reveal className="mt-7">
      <h4 className="label mb-2">{title}</h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-white/70">
            <span className="mt-[9px] h-px w-2 shrink-0 bg-white/30" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
