import { execFileSync } from "node:child_process"
import { mkdir } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js"

const RATE = 16000
const WAV_HEADER = 44

export const PER_SECOND = 100

if (!process.env.ELEVENLABS_API_KEY) {
  console.error("Add ELEVENLABS_API_KEY to apps/video/.env, then run this again.")
  process.exit(1)
}

export const client = new ElevenLabsClient()

export async function publicFolder(name: string) {
  const folder = new URL(`../public/${name}/`, import.meta.url)
  await mkdir(folder, { recursive: true })
  return folder
}

export function ffmpeg(from: URL, ...to: string[]) {
  return execFileSync("remotion", ["ffmpeg", "-v", "error", "-y", "-i", fileURLToPath(from), ...to], { maxBuffer: 1e8 })
}

export function loudness(file: URL) {
  const wav = ffmpeg(file, "-map_metadata", "-1", "-fflags", "+bitexact", "-ac", "1", "-ar", String(RATE), "-f", "wav", "-")
  const samples = new Int16Array(wav.buffer.slice(wav.byteOffset + WAV_HEADER, wav.byteOffset + wav.byteLength))
  const size = RATE / PER_SECOND
  return Array.from({ length: Math.floor(samples.length / size) }, (_, index) =>
    Math.max(...samples.subarray(index * size, (index + 1) * size).map(Math.abs))
  )
}
