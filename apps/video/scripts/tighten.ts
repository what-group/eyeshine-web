import { renameSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { ffmpeg, loudness, PER_SECOND } from "./audio.ts"

const LONGEST_GAP = 0.5

export type Word = { text: string; start: number; end: number }
type Span = { from: number; to: number }

export const quietLevel = (levels: number[]) => Math.max(...levels) * 0.015

function spokenSpans(levels: number[]): Span[] {
  const limit = quietLevel(levels)
  const spans: Span[] = []
  levels.forEach((level, index) => {
    if (level < limit) return
    const time = index / PER_SECOND
    const last = spans.at(-1)
    if (last && time - last.to <= LONGEST_GAP) last.to = time + 1 / PER_SECOND
    else spans.push({ from: time, to: time + 1 / PER_SECOND })
  })
  return spans.map(({ from, to }) => ({ from: Math.max(0, from - LONGEST_GAP / 2), to: to + LONGEST_GAP / 2 }))
}

function moved(time: number, spans: Span[]) {
  return spans.reduce((sum, { from, to }) => sum + Math.min(to - from, Math.max(0, time - from)), 0)
}

export function tighten(file: URL, words: Word[][]) {
  const spans = spokenSpans(loudness(file))
  const parts = spans.map(({ from, to }, index) => `[0:a]atrim=${from}:${to},asetpts=PTS-STARTPTS[a${index}]`)
  const joined = `${spans.map((_, index) => `[a${index}]`).join("")}concat=n=${spans.length}:v=0:a=1[out]`
  const tight = new URL("tight.mp3", file)
  ffmpeg(file, "-filter_complex", [...parts, joined].join(";"), "-map", "[out]", "-b:a", "192k", fileURLToPath(tight))
  renameSync(tight, file)
  return words.map((line) => line.map(({ text, start, end }) => ({ text, start: moved(start, spans), end: moved(end, spans) })))
}
