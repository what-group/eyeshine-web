const REACH = 12
const BEAT = 1.9

export const BLINK = 0.13

export const beatAt = (time: number) => Math.floor(time / BEAT)

export const beatStart = (beat: number) => beat * BEAT

export function glanceAt(beat: number) {
  return { x: 0.5 + Math.sin(beat * 2.4) * 0.6, y: 0.5 + Math.cos(beat * 1.7) * 0.5 }
}

export function sinceBlink(time: number, offset: number) {
  return (time + offset * BEAT) % (3.8 + (offset % 2.7))
}

export function gazeToward(dx: number, dy: number, width: number) {
  const distance = Math.hypot(dx, dy) || 1
  const reach = (REACH * Math.min(1, distance / (width * 1.4))) / distance
  return { x: dx * reach, y: dy * reach }
}
