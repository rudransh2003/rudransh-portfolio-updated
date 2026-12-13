import { ReactFlowProvider } from '@xyflow/react'
import clsx from 'clsx'
import { interview, journey } from '../../content/portfolio'
import { StageHeader } from '../interview/StageHeader'
import { DetailPanel } from './DetailPanel'
import { JourneyCanvas } from './JourneyCanvas'
import { JourneyControls } from './JourneyControls'
import { useLibraryOpen, usePipeline } from './pipeline'
import { useJourneyPlayer } from './useJourneyPlayer'
import { WorkLibrary } from './WorkLibrary'

export function JourneySection() {
  const pipeline = usePipeline(journey.milestones)
  const { steps } = pipeline
  // any edit (add, remove, reorder) starts the journey over
  const player = useJourneyPlayer(steps.length, pipeline.order.join())
  const [libraryOpen, setLibraryOpen] = useLibraryOpen(player.started)
  const activeStep = steps[player.active]
  const stage = interview.stages[1]

  // Stage 02: the whole section is the canvas, edge to edge. The heading floats over it.
  return (
    <section id={stage.id} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <ReactFlowProvider>
          <JourneyCanvas pipeline={pipeline} player={player} libraryOpen={libraryOpen} />
        </ReactFlowProvider>
      </div>

      {/* heading overlay: fade behind it so nodes passing underneath don't fight the text.
          Once the journey runs it shrinks to a thin band behind the status line. */}
      <div
        className={clsx(
          'pointer-events-none absolute inset-x-0 top-0 z-[5] bg-gradient-to-b from-ink via-ink/70 to-transparent transition-[height] duration-700',
          player.started ? 'h-20' : 'h-56',
        )}
      />
      {/* the question leaves the stage while the journey plays; the cards own the screen */}
      <div
        aria-hidden={player.started}
        className={clsx(
          'pointer-events-none absolute inset-x-0 top-0 z-[6] mx-auto max-w-6xl px-5 pt-14 transition-[opacity,transform] duration-500 md:px-8 md:pt-14',
          player.started && '-translate-y-6 opacity-0',
        )}
      >
        <StageHeader stage={stage} className="mb-0" compact />
      </div>
      <RunStatus
        visible={player.started}
        step={player.active}
        total={steps.length - 1}
        title={activeStep.milestone?.title ?? (activeStep.kind === 'end' ? journey.end.title : journey.start.label)}
      />

      {/* editing restarts the run, so the library steps aside while it plays */}
      {!player.started && <WorkLibrary pipeline={pipeline} open={libraryOpen} onOpenChange={setLibraryOpen} />}

      {player.panelOpen && activeStep.kind !== 'start' && (
        <DetailPanel step={activeStep} animate={!player.reducedMotion} onClose={player.closePanel} />
      )}

      <JourneyControls steps={steps} player={player} />

    </section>
  )
}

/** Slim line that replaces the heading while the journey plays: where you are, and what's on. */
function RunStatus({ visible, step, total, title }: { visible: boolean; step: number; total: number; title: string }) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <div
      aria-live="polite"
      className={clsx(
        'left-content pointer-events-none absolute top-5 z-[6] flex max-w-[calc(100%-2.5rem)] items-baseline gap-3 text-sm transition-[opacity,transform] duration-500 md:top-8',
        visible ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-2 opacity-0',
      )}
    >
      <span className="label">
        {pad(step)}/{pad(total)}
      </span>
      <span className="truncate text-white/70">{title}</span>
    </div>
  )
}
