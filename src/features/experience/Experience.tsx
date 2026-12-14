import { experience, journey } from '../../content/portfolio'

// The same milestones as the canvas, readable without clicking anything.
export function Experience() {
  return (
    <section id="experience" className="relative mx-auto w-full max-w-6xl px-5 pt-28 md:px-8 md:pt-40">
      <h2 className="text-3xl leading-display font-semibold tracking-tight text-white md:text-5xl">{experience.title}</h2>

      {journey.milestones.map((m) => (
        <article key={m.id} className="mt-12 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
          <div>
            <h3 className="text-lg font-medium text-white md:text-xl">{m.title}</h3>
            {m.date && <p className="mt-1 text-sm text-white/50">{m.date}</p>}
          </div>
          <div>
            <ul className="list-disc space-y-2 pl-4 text-white/70">
              {m.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/50">{m.stack.join(', ')}</p>
          </div>
        </article>
      ))}

      <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
        <div>
          <h3 className="label mb-2">{experience.educationTitle}</h3>
          <p className="text-white">{experience.education.degree}</p>
          <p className="text-sm text-white/50">
            {experience.education.school}, {experience.education.date}
          </p>
        </div>
        <div>
          <h3 className="label mb-2">{experience.alsoTitle}</h3>
          <p className="text-white/70">{experience.also}</p>
        </div>
      </div>
    </section>
  )
}
