// Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { orbState } from '../features/orb/orbState'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const instance = new Lenis({ lerp: 0.09 })
    lenis = instance
    instance.on('scroll', (l) => {
      orbState.scrollVelocity = l.velocity
      ScrollTrigger.update()
    })
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [enabled])
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/** Scroll to a selector ('#work') or pixel offset, smoothly when Lenis is running. */
export function scrollToTarget(target: string | number, duration = 1.6) {
  if (lenis) {
    lenis.scrollTo(target, { duration, force: true, easing: easeInOutCubic })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }
}
