import { useState, type ReactNode } from 'react'
import { contactEmail } from '../content/portfolio'

export function CopyEmailButton({
  label,
  className,
  children,
  'data-reveal': shouldReveal,
}: {
  label: string
  className?: string
  children: ReactNode
  'data-reveal'?: boolean
}) {
  const [copyState, setCopyState] = useState<'copied' | 'error' | null>(null)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  const status = copyState === 'copied' ? 'Email copied' : copyState === 'error' ? 'Could not copy email' : ''

  return (
    <span data-reveal={shouldReveal ? '' : undefined} className="inline-flex items-center gap-2">
      <button type="button" onClick={copyEmail} aria-label={label} title={status || label} className={className}>
        {children}
      </button>
      {status && (
        <span role="status" aria-live="polite" className="text-xs text-white/70">
          {status}
        </span>
      )}
    </span>
  )
}
