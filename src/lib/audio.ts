// src/lib/audio.ts
// Placeholder audio manager — silently fails if MP3 files are missing.
// Add MP3 files to /public/sounds/ to enable audio.

const PATHS: Record<string, string> = {
  correct: '/sounds/correct.mp3',
  wrong:   '/sounds/wrong.mp3',
  boost:   '/sounds/boost.mp3',
  attack:  '/sounds/attack.mp3',
  tick:    '/sounds/tick.mp3',
  victory: '/sounds/victory.mp3',
}

export type SoundName = keyof typeof PATHS

export function playSound(name: SoundName, volume = 0.65) {
  if (typeof window === 'undefined') return
  try {
    const audio = new Audio(PATHS[name])
    audio.volume = volume
    audio.play().catch(() => { /* autoplay blocked — silent fail */ })
  } catch {
    /* file missing — silent fail */
  }
}
