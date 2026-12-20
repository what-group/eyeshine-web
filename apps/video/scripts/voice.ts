import { writeFile } from "node:fs/promises"
import { lines, type Beat, type Speaker } from "../src/script.ts"
import { client, loudness, PER_SECOND, publicFolder } from "./audio.ts"
import { quietLevel, tighten, type Word } from "./tighten.ts"

const voices: Record<Speaker, string> = { didi: "QTKSa2Iyv0yoxvXY2V8a", sister: "1ea3IFhmSWgw8sJkSvfJ" }

type Spoken = { speaker: Speaker; from: number; to: number; words: Word[] }

function wordsOf(text: string, starts: number[], ends: number[]): Word[] {
  return [...text.matchAll(/\S+/g)].map((word) => ({
    text: word[0].toLowerCase().replace(/[^\p{L}\p{N}’]/gu, ""),
    start: starts[word.index],
    end: ends[word.index + word[0].length - 1],
  }))
}

function longestQuiet(levels: number[], start: number, end: number) {
  const threshold = quietLevel(levels)
  let best = { from: start, to: start }
  let from = start
  for (let index = start; index <= end; index++) {
    if (levels[index] < threshold && index < end) continue
    if (index - from > best.to - best.from) best = { from, to: index }
    from = index + 1
  }
  return best
}

function boundaries(words: Word[][], levels: number[]) {
  const gaps = words.slice(1).map((next, index) => {
    const before = words[index].at(-1)!
    return longestQuiet(levels, Math.round((before.end - 0.25) * PER_SECOND), Math.round((next[0].start + 0.7) * PER_SECOND))
  })
  return words.map((_, index) => ({
    from: index === 0 ? 0 : gaps[index - 1].to / PER_SECOND - 0.06,
    to: index === words.length - 1 ? levels.length / PER_SECOND : gaps[index].from / PER_SECOND + 0.1,
  }))
}

async function record(speaker: Speaker): Promise<[Beat, Spoken][]> {
  const own = lines.filter((line) => line.speaker === speaker)
  const take = own.map(({ say }) => say).join("\n\n")
  const { audioBase64, alignment } = await client.textToSpeech.convertWithTimestamps(voices[speaker], {
    text: take,
    modelId: "eleven_multilingual_v2",
    outputFormat: "mp3_44100_128",
    voiceSettings: { stability: 0.3, similarityBoost: 0.9, style: 0.3 },
    audioEffects: { environmentId: "small_room", sendLevel: 0.25, distance: 0.1 },
  })
  if (!alignment) throw new Error(`No word times came back for ${speaker}.`)
  const file = new URL(`${speaker}.mp3`, await publicFolder("voice"))
  await writeFile(file, Buffer.from(audioBase64, "base64"))

  let offset = 0
  const words = own.map(({ say }) => {
    const until = offset + say.length
    const found = wordsOf(
      say,
      alignment.characterStartTimesSeconds.slice(offset, until),
      alignment.characterEndTimesSeconds.slice(offset, until)
    )
    offset = until + 2
    return found
  })
  const tight = tighten(file, words)
  return boundaries(tight, loudness(file)).map((span, index) => [own[index].beat, { speaker, ...span, words: tight[index] }])
}

const takes = await Promise.all((Object.keys(voices) as Speaker[]).map(record))
await writeFile(new URL("../src/voice.json", import.meta.url), JSON.stringify(Object.fromEntries(takes.flat()), null, 2) + "\n")
console.log("Saved public/voice and src/voice.json")
