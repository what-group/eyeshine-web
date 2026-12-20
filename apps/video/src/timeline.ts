import type { Beat, Speaker } from "./script.ts"
import voice from "./voice.json" with { type: "json" }

export const FPS = Number(process.env.REMOTION_FPS ?? 30)

const OPENING = 3.2
const ENDING = 5.2

const pauseAfter: Record<Beat, number> = {
  hello: 0.3,
  night: 0.4,
  morning: 0.3,
  link: 0.1,
  scan: 0.1,
  result: 0.4,
  torch: 0.4,
  look: 2,
  found: 0.6,
  bye: 0.9,
  reply: 0.8,
}

type Word = { text: string; start: number; end: number }
export type Spoken = { beat: Beat; speaker: Speaker; start: number; from: number; to: number; words: Word[] }

const recorded = voice as Record<Beat, Omit<Spoken, "beat" | "start">>

function layOut() {
  let start = OPENING
  return (Object.keys(pauseAfter) as Beat[]).map((beat) => {
    const spoken: Spoken = { beat, start, ...recorded[beat] }
    start += spoken.to - spoken.from + pauseAfter[beat]
    return spoken
  })
}

export const spoken = layOut()

const last = spoken[spoken.length - 1]

export const endStart = last.start + last.to - last.from + pauseAfter.reply
export const duration = endStart + ENDING

export const frames = (seconds: number) => Math.round(seconds * FPS)

function find(beat: Beat) {
  const found = spoken.find((item) => item.beat === beat)
  if (!found) throw new Error(`No beat called ${beat}.`)
  return found
}

export const startOf = (beat: Beat) => find(beat).start

export function endOf(beat: Beat) {
  const { start, from, to } = find(beat)
  return start + to - from
}

export function when(beat: Beat, text: string, nth = 0) {
  const { start, from, words } = find(beat)
  const word = words.filter((item) => item.text === text)[nth]
  if (!word) throw new Error(`Nobody says “${text}” in ${beat}.`)
  return start + word.start - from
}
