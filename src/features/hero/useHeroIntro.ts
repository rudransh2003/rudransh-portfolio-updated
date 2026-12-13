// Hero choreography. No JSX, no copy.
//   1. the orb listens while your answer rises into place, word by word, each
//      word sliding up out of its own clipped box (a masked reveal)
//   2. the cursor and the links and scroll hint fade in
//   3. the glide: scrolling through the hero moves the orb into its corner and
//      fades the captions, while stage 02 scrolls up into place. Tied to the
//      scroll position (smoothed by Lenis), so it follows your hand: slow, fast,
//      stopped or reversed. No timed animation, no scroll lock.
// Targets: [data-hero-ui] [data-answer-text] [data-cursor] [data-after]
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { RefObject } from 'react'
import { orbState, setOrbMini } from '../orb/orbState'

gsap.registerPlugin(ScrollTrigger, SplitText)

const LISTENING = 0.28
const RESTING = 0.15
// The answer's reveal: a short beat after load, then one word every WORD_STAGGER
// seconds, each rising into place over WORD_DURATION. A long duration on a
// strong ease-out: words arrive quickly, then glide the last few pixels.
const START_DELAY = 0.4
const WORD_STAGGER = 0.07
const WORD_DURATION = 1.3
const WORD_EASE = 'power4.out'
// Room inside each word's clip box for descenders (g, p, y), taken back with a
// negative margin so the line spacing doesn't change.
const MASK_BLEED = '0.18em'
// The captions are gone by this share of the hero's scroll, well before the
// orb lands, so text never trails across the arriving canvas.
const CAPTIONS_GONE_AT = '45%'

export function useHeroIntro(
  scope: RefObject<HTMLElement | null>,
  answer: string,
  reduced: boolean,
) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(scope)
      const answerEl = q('[data-answer-text]')[0] as HTMLElement
      const cursor = q('[data-cursor]')
      const heroUi = q('[data-hero-ui]')

      // 3: the glide. Progress through the hero (top of page → stage 02 at the top)
      // is the orb's path into the corner. The small corner canvas takes over at the
      // end, where the full-screen orb has reached exactly its size and place.
      // Under reduced motion this still follows the scroll: it only moves when you do.
      const glide = ScrollTrigger.create({
        trigger: scope.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          orbState.glide = self.progress
          setOrbMini(self.progress >= 1)
        },
        // also on load/resize: a reload mid-page lands past the hero without scrolling
        onRefresh: (self) => {
          orbState.glide = self.progress
          setOrbMini(self.progress >= 1)
        },
      })
      orbState.glide = glide.progress
      setOrbMini(glide.progress >= 1)

      // the captions fade as they scroll away
      gsap.fromTo(
        heroUi,
        { opacity: 1 },
        {
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: scope.current, start: 'top top', end: `${CAPTIONS_GONE_AT} top`, scrub: true },
        },
      )

      const cleanup = () => {
        orbState.glide = 0
        setOrbMini(false)
      }

      if (reduced) {
        answerEl.textContent = answer
        gsap.set(q('[data-after]'), { opacity: 1 })
        orbState.levelTarget = RESTING
        return cleanup
      }

      // 1–2: the masked reveal. The full answer is laid out from the first frame (no
      // reflow as it plays), split into words, and each word slides up out of its own
      // clip box. Only transform and opacity animate, so the GPU does the work, even
      // with the orb's shader running underneath. useGSAP's context reverts the split
      // on cleanup; the text is set fresh on every run.
      answerEl.textContent = answer
      const split = SplitText.create(answerEl, { type: 'words', mask: 'words', aria: 'none' })
      gsap.set(split.masks, { paddingBottom: MASK_BLEED, marginBottom: `-${MASK_BLEED}` })
      // the cursor blinks via a CSS animation that owns its opacity; hide it with visibility
      gsap.set(cursor, { visibility: 'hidden' })

      const tl = gsap.timeline({ delay: START_DELAY })
      tl.call(() => void (orbState.levelTarget = LISTENING))
      tl.from(split.words, {
        yPercent: 135,
        opacity: 0,
        duration: WORD_DURATION,
        ease: WORD_EASE,
        stagger: WORD_STAGGER,
      })
      tl.call(() => void (orbState.levelTarget = RESTING), undefined, '-=0.6')
      tl.set(cursor, { visibility: 'visible' }, '<')
      tl.fromTo(q('[data-after]'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '<')

      return cleanup
    },
    { scope, dependencies: [reduced] },
  )
}
