import { Experience } from './features/experience/Experience'
import { Hero } from './features/hero/Hero'
import { Questions } from './features/interview/Questions'
import { StageRail } from './features/interview/StageRail'
import { TechnicalRound } from './features/interview/TechnicalRound'
import { JourneySection } from './features/journey/JourneySection'
import { usePrefersReducedMotion } from './features/journey/useJourneyPlayer'
import { VoiceOrb } from './features/orb/VoiceOrb'
import { STAGES_ID } from './features/interview/stageNav'
import { useSmoothScroll } from './lib/smoothScroll'

// The page is an interview: the orb asks, each section is a stage.
export default function App() {
  const reduced = usePrefersReducedMotion()
  useSmoothScroll(!reduced)

  return (
    <main className="relative min-h-screen bg-ink text-white">
      <VoiceOrb />
      <StageRail />
      <Hero />
      <div id={STAGES_ID} className="relative z-10">
        <JourneySection />
        <Experience />
        <TechnicalRound />
        <Questions />
      </div>
    </main>
  )
}
