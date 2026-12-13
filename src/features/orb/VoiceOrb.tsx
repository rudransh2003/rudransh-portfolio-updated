import clsx from 'clsx'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { interview } from '../../content/portfolio'
import { navigateTo } from '../interview/stageNav'
import { usePrefersReducedMotion } from '../journey/useJourneyPlayer'
import { createOrb } from './createOrb'
import { onOrbMini, orbState } from './orbState'

const HERO_LIFT = 0.13 // raise the orb above the hero captions
const hasWebGL2 = () => !!document.createElement('canvas').getContext('webgl2')

// The corner orb's box, in CSS px. The glide aims at exactly this box, so the
// hand-off from the full-screen canvas to the corner canvas is invisible.
const MINI = { phone: { size: 56, inset: 12 }, wide: { size: 64, inset: 24 } }
const wideQuery = window.matchMedia('(min-width: 768px)')
const miniBox = () => (wideQuery.matches ? MINI.wide : MINI.phone)
const onWideChange = (cb: () => void) => {
  wideQuery.addEventListener('change', cb)
  return () => wideQuery.removeEventListener('change', cb)
}

/** Ease in and out (power1.inOut): the glide starts and lands gently. */
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)

// The one WebGL canvas on the page. Full-screen behind the hero; as you scroll
// through the hero the orb glides and shrinks into the bottom-right corner,
// where a small canvas takes over and keeps "listening".
export function VoiceOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // useSyncExternalStore, not a subscribe-in-useEffect: the hero can flip `mini` in its
  // layout effect before a plain effect would have subscribed (e.g. reload on stage 02),
  // and that missed update left the full-size orb behind the canvas.
  const mini = useSyncExternalStore(onOrbMini, () => orbState.mini)
  const box = useSyncExternalStore(onWideChange, miniBox)
  const [supported] = useState(hasWebGL2)
  const reduced = usePrefersReducedMotion()

  // The render loop follows the mode that is actually on screen (React state),
  // not orbState.mini: that flips a moment before the wrapper resizes.
  const miniRef = useRef(mini)
  useLayoutEffect(() => {
    miniRef.current = mini
  }, [mini])

  // render loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !supported) return
    let orb: ReturnType<typeof createOrb>
    try {
      orb = createOrb(canvas)
    } catch (err) {
      console.error(err)
      return
    }
    if (!orb) return
    const gl = orb

    const onMove = (e: PointerEvent) => {
      orbState.mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      orbState.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove)

    const speed = reduced ? 0.2 : 1
    let level = 0
    let mx = 0
    let my = 0
    const start = performance.now()

    const draw = (now: number) => {
      const W = canvas.width
      const H = canvas.height
      if (!W || !H) return
      const isMini = miniRef.current
      const g = isMini ? 1 : orbState.glide

      // speaking/listening in the hero, scroll-reactive once it heads for the corner
      const scrolling = Math.min(1, 0.15 + Math.abs(orbState.scrollVelocity) / 40)
      const target = orbState.levelTarget + (scrolling - orbState.levelTarget) * g
      level += (target - level) * 0.06
      mx += (orbState.mouse.x - mx) * 0.05
      my += (orbState.mouse.y - my) * 0.05

      let centerX = W / 2
      let centerY = H / 2
      let unit = Math.min(W, H)
      if (!isMini) {
        // where it rests in the hero (lifted above the captions, leaning toward the pointer)...
        const heroUnit = Math.min(W, H)
        // portrait screens need the orb higher to clear the captions
        const lift = HERO_LIFT * Math.max(1, (H / W) * 0.9)
        const heroX = W / 2 + mx * 0.035 * heroUnit
        const heroY = H / 2 + (lift + my * 0.035) * heroUnit
        // ...and exactly where the corner orb will be (canvas px, y up)
        const px = W / canvas.clientWidth
        const { size, inset } = miniBox()
        const cornerX = W - (inset + size / 2) * px
        const cornerY = (inset + size / 2) * px
        const cornerUnit = size * px

        const e = ease(g)
        centerX = heroX + (cornerX - heroX) * e
        centerY = heroY + (cornerY - heroY) * e
        // size on a log scale, so shrinking looks even all the way down
        unit = heroUnit * (cornerUnit / heroUnit) ** e
      }

      gl.render({ time: ((now - start) / 1000) * speed, level, centerX, centerY, unit })
    }

    // Resizing clears the canvas; draw straight away so the hand-off to the corner
    // canvas (or any resize) never shows a blank frame.
    const dpr = Math.min(window.devicePixelRatio, 1.5)
    const ro = new ResizeObserver(([entry]) => {
      gl.resize(Math.round(entry.contentRect.width * dpr), Math.round(entry.contentRect.height * dpr))
      draw(performance.now())
    })
    ro.observe(canvas)

    let raf = 0
    const frame = (now: number) => {
      draw(now)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.destroy()
    }
  }, [supported, reduced])

  return (
    <div
      aria-hidden={!mini}
      // Full size it floats above the stages (z-20) but below the hero captions (z-30):
      // gliding into its corner it passes over the rising canvas instead of being
      // clipped by it, and it's already on the layer the corner orb lives on.
      className={clsx('fixed', mini ? 'z-40' : 'pointer-events-none inset-0 z-20')}
      style={mini ? { right: box.inset, bottom: box.inset, width: box.size, height: box.size } : undefined}
    >
      {supported ? (
        <canvas ref={canvasRef} className="block h-full w-full" />
      ) : (
        <div className="absolute top-[40%] left-1/2 aspect-square w-[45vmin] -translate-1/2 rounded-full bg-[radial-gradient(circle_at_40%_35%,var(--color-glow),var(--color-brand)_55%,transparent_72%)] blur-[2px]" />
      )}
      {mini && (
        <button
          onClick={() => navigateTo(interview.stages[0].id)}
          className="absolute inset-0 rounded-full"
          aria-label={interview.stages[0].short}
        />
      )}
    </div>
  )
}
