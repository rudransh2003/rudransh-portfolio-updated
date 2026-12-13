import clsx from 'clsx'
import { Check, ChevronDown, GripVertical, Plus, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'
import { journey, ui } from '../../content/portfolio'
import { LIBRARY_MIME, type Pipeline } from './pipeline'

interface Props {
  pipeline: Pipeline
  open: boolean
  onOpenChange: (open: boolean) => void
}

const titles = new Map(journey.milestones.map((m) => [m.id, m.title]))
// sits just below the overlaid stage heading, on its left edge; z-[7] keeps it above
// the heading's fade. JourneyCanvas's fitOptions assumes this position and width.
const anchor = 'left-content absolute top-60 z-[7] md:top-[13.5rem]'

/** Left panel: every milestone, grouped. Drag one onto the canvas or click to add it. */
export function WorkLibrary({ pipeline, open, onOpenChange }: Props) {
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set())
  const toggleGroup = (title: string) =>
    setCollapsed((c) => {
      const next = new Set(c)
      if (!next.delete(title)) next.add(title)
      return next
    })

  if (!open) {
    return (
      <button
        onClick={() => onOpenChange(true)}
        aria-label={ui.library.open}
        className={clsx(
          anchor,
          // solid, no backdrop-blur: a backdrop filter over the canvas is costly to
          // repaint while the stage scrolls in
          'panel flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm text-white/70 transition hover:border-white/25 hover:text-white',
        )}
      >
        <Plus size={14} />
        {ui.library.title}
      </button>
    )
  }

  return (
    <aside
      data-lenis-prevent
      className={clsx(
        anchor,
        // sized to its content, never past the controls bar (top offset + 6rem)
        'panel flex max-h-[calc(100%-21rem)] w-[min(16rem,calc(100%-2.5rem))] flex-col rounded-2xl md:max-h-[calc(100%-19.5rem)]',
      )}
    >
      <header className="flex items-center gap-2 border-b border-white/10 py-1.5 pr-1.5 pl-4">
        <span className="flex-1 text-sm font-medium text-white">{ui.library.title}</span>
        {!pipeline.isDefault && (
          <button
            onClick={pipeline.reset}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-xs text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw size={14} />
            {ui.library.reset}
          </button>
        )}
        <button onClick={() => onOpenChange(false)} aria-label={ui.library.close} className="icon-btn">
          <X size={16} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-3 py-2.5 [scrollbar-color:rgb(255_255_255/0.15)_transparent] [scrollbar-width:thin]">
        <p className="mb-2 px-1 text-xs leading-relaxed text-white/50 [@media(max-height:640px)]:hidden">
          {ui.library.hint}
          <span className="max-md:hidden"> {ui.keyboardHint}</span>
        </p>

        {journey.categories.map((group) => {
          const isOpen = !collapsed.has(group.title)
          return (
            <section key={group.title} className="mb-1.5">
              <button
                onClick={() => toggleGroup(group.title)}
                aria-expanded={isOpen}
                className="label flex w-full items-center justify-between rounded-lg px-1 py-1 transition hover:text-white"
              >
                {group.title}
                <ChevronDown size={14} className={clsx('text-white/40 transition-transform', !isOpen && '-rotate-90')} />
              </button>

              {isOpen && (
                <ul className="mt-1 space-y-1">
                  {group.ids.map((id) => {
                    const placed = pipeline.onCanvas.has(id)
                    return (
                      <li key={id}>
                        <button
                          draggable={!placed}
                          onDragStart={(e) => {
                            e.dataTransfer.setData(LIBRARY_MIME, id)
                            e.dataTransfer.effectAllowed = 'copy'
                          }}
                          onClick={() => pipeline.add(id)}
                          disabled={placed}
                          title={placed ? ui.library.onCanvas : undefined}
                          className={clsx(
                            'flex w-full items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left text-sm transition',
                            placed
                              ? 'cursor-default border-white/5 text-white/40'
                              : 'cursor-grab border-white/10 bg-white/[0.03] text-white hover:border-white/25 hover:bg-white/[0.06] active:cursor-grabbing',
                          )}
                        >
                          {placed ? (
                            <Check size={14} className="shrink-0 text-white/40" />
                          ) : (
                            <GripVertical size={14} className="shrink-0 text-white/40" />
                          )}
                          <span className="leading-snug">{titles.get(id)}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </aside>
  )
}
