import clsx from 'clsx'
import { ChevronLeft, ChevronRight, FastForward, Play, RotateCcw } from 'lucide-react'
import { journey, ui } from '../../content/portfolio'
import type { Step } from './layout'
import type { JourneyPlayer } from './useJourneyPlayer'

const stepLabel = (s: Step) =>
  s.milestone?.title ?? (s.kind === 'end' ? journey.end.title : journey.start.label)

export function JourneyControls({ steps, player }: { steps: Step[]; player: JourneyPlayer }) {
  const { started, active, visitedMax, travelingTo, isFirst, isLast } = player
  const busy = travelingTo !== null

  // phones: both bars hug the left edge, the mini orb owns the bottom-right corner
  if (!started) {
    return (
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 max-md:left-4 max-md:translate-x-0 max-md:gap-1">
        <button onClick={player.next} className="btn-primary max-md:px-5">
          <Play size={14} className="fill-current" />
          {ui.run}
        </button>
        <button onClick={player.skipToEnd} className="rounded-full px-4 py-3 text-sm whitespace-nowrap text-white/70 transition hover:text-white max-md:px-3">
          {ui.skip}
        </button>
      </div>
    )
  }

  return (
    <div className="panel absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full px-2 py-1.5 max-md:left-4 max-md:translate-x-0">
      <button onClick={player.prev} disabled={isFirst || busy} aria-label={ui.prev} className="icon-btn">
        <ChevronLeft size={18} />
      </button>

      <div className="flex items-center gap-1.5 px-2">
        {steps.map((s, i) => (
          <button
            key={s.id}
            onClick={() => player.goTo(i)}
            aria-label={stepLabel(s)}
            aria-current={i === active ? 'step' : undefined}
            className={clsx(
              // the dot is 6px tall; the ::after stretches the tap target to ~30px
              "relative h-1.5 rounded-full transition-all duration-300 after:absolute after:-inset-x-0.5 after:-inset-y-3 after:content-['']",
              i === active ? 'w-6 bg-white' : i <= visitedMax ? 'w-1.5 bg-white/50' : 'w-1.5 bg-white/15',
            )}
          />
        ))}
      </div>

      <button onClick={player.next} disabled={isLast || busy} aria-label={ui.next} className="icon-btn">
        <ChevronRight size={18} />
      </button>

      <div className="ml-1 flex items-center border-l border-white/10 pl-1">
        {!isLast && (
          <button onClick={player.skipToEnd} disabled={busy} aria-label={ui.skip} className="icon-btn">
            <FastForward size={16} />
          </button>
        )}
        <button onClick={player.restart} aria-label={ui.restart} className="icon-btn">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  )
}
