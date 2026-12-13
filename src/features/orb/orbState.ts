// Shared, mutable state for the voice orb. Written by the hero timeline and the
// scroll engine, read every frame by VoiceOrb. Plain object: no React re-renders.
export const orbState = {
  /** Scroll progress through the hero: 0 = orb centre stage, 1 = in its corner. */
  glide: 0,
  /** How "loud" the orb is (0–1). Smoothed in VoiceOrb. */
  levelTarget: 0.15,
  /** Pointer position, -1..1 on both axes. */
  mouse: { x: 0, y: 0 },
  /** Lenis scroll velocity (px/frame); drives the mini orb while you scroll. */
  scrollVelocity: 0,
  /** After the hero, the orb shrinks into the corner and keeps listening. */
  mini: false,
}

type Listener = (mini: boolean) => void
const listeners = new Set<Listener>()

export function setOrbMini(mini: boolean) {
  if (orbState.mini === mini) return
  orbState.mini = mini
  listeners.forEach((l) => l(mini))
}

export function onOrbMini(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
