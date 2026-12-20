import { Easing, interpolate, spring } from "remotion"
import { FPS, frames } from "./timeline.ts"

const glide = Easing.bezier(0.6, 0, 0.15, 1)

export function ramp(time: number, at: number, lasts: number, easing = glide) {
  return interpolate(time, [at, at + lasts], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing })
}

export const fade = (time: number, at: number, lasts: number) => ramp(time, at, lasts, Easing.linear)

export function pop(time: number, at: number) {
  return spring({ frame: time * FPS - frames(at), fps: FPS, config: { damping: 15, stiffness: 130 } })
}

export type Move<Pose> = { at: number; lasts: number; to: Partial<Pose> }

export function pose<Pose extends Record<string, number>>(time: number, first: Pose, moves: readonly Move<Pose>[]) {
  const current = { ...first }
  for (const { at, lasts, to } of moves) {
    const amount = ramp(time, at, lasts)
    if (amount === 0) break
    for (const key in to) current[key] = (current[key] + ((to[key] as number) - current[key]) * amount) as Pose[typeof key]
  }
  return current
}
