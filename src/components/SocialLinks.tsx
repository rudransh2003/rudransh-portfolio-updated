import clsx from 'clsx'
import { FileText, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { CopyEmailButton } from './CopyEmailButton'
import { profile } from '../content/portfolio'
import { linkProps } from '../lib/links'
import type { LinkIcon } from '../types'

// lucide-react 1.x ships no brand marks, so GitHub and LinkedIn are drawn here.
function Brand({ d, size }: { d: string; size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d={d} />
    </svg>
  )
}

const GITHUB =
  'M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3'
const LINKEDIN =
  'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'

const ICONS: Record<LinkIcon, (size: number) => ReactNode> = {
  github: (s) => <Brand d={GITHUB} size={s} />,
  linkedin: (s) => <Brand d={LINKEDIN} size={s} />,
  resume: (s) => <FileText size={s} aria-hidden />,
  email: (s) => <Mail size={s} aria-hidden />,
}

/** Profile links as icon buttons; the label is the accessible name and the hover tooltip. */
export function SocialLinks({
  size = 20,
  className,
  includeEmail = true,
}: {
  size?: number
  className?: string
  includeEmail?: boolean
}) {
  return (
    <div className={clsx('flex items-center gap-1', className)}>
      {profile.links.map((l) => {
        if (!includeEmail && l.icon === 'email') return null

        if (l.icon === 'email') {
          return (
            <CopyEmailButton key={l.label} label={l.label} className="icon-btn">
              {ICONS[l.icon](size)}
            </CopyEmailButton>
          )
        }

        return (
          <a key={l.label} href={l.href} {...linkProps(l.href)} aria-label={l.label} title={l.label} className="icon-btn">
            {ICONS[l.icon](size)}
          </a>
        )
      })}
    </div>
  )
}
