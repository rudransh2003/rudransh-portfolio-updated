import { SocialLinks } from '../../components/SocialLinks'
import { CopyEmailButton } from '../../components/CopyEmailButton'
import { closing, interview } from '../../content/portfolio'
import { StageHeader } from './StageHeader'

// Stage 04: the interviewer asks if you have questions. You do.
export function Questions() {
  const stage = interview.stages[3]

  return (
    <section id={stage.id} className="relative mx-auto flex min-h-[90svh] w-full max-w-6xl flex-col justify-center px-5 py-28 md:px-8 md:py-40">
      {/* tight on purpose: the muted question and its answer read as one exchange */}
      <StageHeader stage={stage} muted className="mb-6 md:mb-8" />

      <p className="text-5xl leading-display font-semibold tracking-tight text-white md:text-8xl">{closing.answer}</p>

      <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
        <CopyEmailButton label={closing.cta.label} className="btn-primary">
          {closing.cta.label}
        </CopyEmailButton>
        <SocialLinks includeEmail={false} />
      </div>

      <CopyEmailButton label="Copy email address" className="mt-6 w-fit text-white/70 underline-offset-4 hover:underline">
        {closing.email}
      </CopyEmailButton>

      <p className="mt-28 text-xs text-white/50">{closing.footer}</p>
    </section>
  )
}
