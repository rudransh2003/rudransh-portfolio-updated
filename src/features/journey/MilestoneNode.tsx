import { Handle, Position, type NodeProps } from '@xyflow/react'
import clsx from 'clsx'
import { X } from 'lucide-react'
import { memo } from 'react'
import { ui } from '../../content/portfolio'
import { useNodeState, useRemoveNode } from './journeyState'
import type { JourneyNode } from './layout'

// Invisible handles on every side; layout.ts picks which pair each edge uses.
function Handles() {
  const cls = '!h-2 !w-2 !min-w-0 !border-0 !bg-transparent'
  return (
    <>
      <Handle id="t-left" type="target" position={Position.Left} isConnectable={false} className={cls} />
      <Handle id="t-right" type="target" position={Position.Right} isConnectable={false} className={cls} />
      <Handle id="t-top" type="target" position={Position.Top} isConnectable={false} className={cls} />
      <Handle id="s-left" type="source" position={Position.Left} isConnectable={false} className={cls} />
      <Handle id="s-right" type="source" position={Position.Right} isConnectable={false} className={cls} />
      <Handle id="s-bottom" type="source" position={Position.Bottom} isConnectable={false} className={cls} />
    </>
  )
}

function MilestoneNodeImpl({ id, data }: NodeProps<JourneyNode>) {
  const { kind, index, title, subtitle, date } = data
  const state = useNodeState(index)
  const remove = useRemoveNode()
  const active = state === 'active'
  const lit = state === 'visited'
  // while the journey plays, every card but the active one steps back
  const background = state === 'background'

  // Where a dragged library item will land.
  if (kind === 'ghost') {
    return (
      <div className="h-[108px] w-[320px] rounded-2xl border-2 border-dashed border-brand/60 bg-brand/[0.07]">
        <Handles />
      </div>
    )
  }

  // Start / end: a terminal-style pill.
  if (kind !== 'milestone') {
    return (
      <div
        className={clsx(
          'relative flex items-center gap-2.5 rounded-full border px-6 py-3 font-mono text-base transition-all duration-500',
          active
            ? 'border-white/40 bg-white/[0.06] text-white'
            : background
              ? 'border-white/10 bg-white/[0.03] text-white/50 opacity-30'
              : lit
                ? 'border-white/25 bg-white/5 text-white'
                : 'border-white/10 bg-white/[0.03] text-white/50',
        )}
      >
        <span
          className={clsx(
            'h-2.5 w-2.5 rounded-full',
            kind === 'start' ? 'bg-white/70' : 'bg-brand',
            active && 'motion-safe:animate-pulse',
          )}
        />
        <span>{title}()</span>
        <span className="text-white/50">{subtitle}</span>
        <Handles />
      </div>
    )
  }

  return (
    <div
      className={clsx(
        // opaque tints, no backdrop-blur: blur repaints on every drag frame
        'group relative w-[320px] rounded-2xl border p-5 transition-[transform,border-color,background-color,box-shadow,opacity] duration-500',
        active
          ? 'scale-[1.03] border-brand/60 bg-surface-active shadow-[0_24px_60px_-24px_rgb(95_96_250/0.55)]'
          : background
            ? 'border-white/10 bg-surface opacity-25 hover:opacity-60'
            : lit
              ? 'border-white/20 bg-surface-raised hover:border-white/35'
              : 'border-white/20 bg-surface opacity-90 hover:opacity-100',
      )}
    >
      {date && <p className="label mb-2">{date}</p>}
      {/* nodrag: pressing it must not start a drag; stopPropagation: nor open the node.
          Hidden while the journey plays: an edit would restart it. */}
      {state !== 'active' && state !== 'background' && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            remove(id)
          }}
          aria-label={ui.remove}
          title={ui.remove}
          className="nodrag absolute -top-3 -right-3 z-10 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-surface-control text-white/70 opacity-0 transition group-hover:opacity-100 hover:border-red-400/50 hover:text-red-300 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <X size={14} />
        </button>
      )}
      <h3 className="text-lg leading-snug font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm leading-snug text-white/50">{subtitle}</p>
      <Handles />
    </div>
  )
}

export const MilestoneNode = memo(MilestoneNodeImpl)
