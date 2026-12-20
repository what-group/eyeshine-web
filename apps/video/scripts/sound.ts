import { existsSync } from "node:fs"
import { rm, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { duration, endStart, startOf } from "../src/timeline.ts"
import { client, ffmpeg, loudness, publicFolder } from "./audio.ts"

const FULL_SCALE = 32768
const PEAK = 0.5

const effects = {
  sent: { text: "A soft, friendly message-sent swish on a phone, short and dry", seconds: 0.6 },
  buzz: { text: "A phone vibrating once, briefly, on a soft bed", seconds: 0.7 },
  tap: { text: "A single fingertip tapping a glass phone screen, close, quiet and dry", seconds: 0.5 },
  swell: { text: "A soft, low, uneasy swell that rises for two seconds and stops, cinematic, restrained", seconds: 2.2 },
  shut: { text: "A tiny soft cartoon plop, one eyelid closing, warm and round", seconds: 0.5 },
  switch: { text: "A wall light switch clicking off in a quiet bedroom", seconds: 0.5 },
  torch: { text: "A small click as a phone torch turns on, dry", seconds: 0.5 },
  ping: { text: "One gentle, warm sonar ping, soft attack, short tail", seconds: 1.5 },
  glint: { text: "A delicate bright glass glint shimmer, very short", seconds: 0.9 },
  home: { text: "Quiet Indian apartment at night, room tone: a ceiling fan turning steadily, very distant street traffic with a faint far-off horn, a dog barking once far away, no voices, no music", seconds: 22 },
  move: { text: "A quick, soft, airy swish of a camera move, quiet and smooth", seconds: 0.6 },
}

const score = [
  { until: startOf("night"), text: "[Intro]", styles: ["solo felt piano", "intimate", "sparse", "a secret being told", "slightly uneasy", "70 bpm", "modern documentary score"] },
  { until: startOf("morning"), text: "[Fear]", styles: ["low cello drone", "dark", "one high held string", "slow rising tension", "held breath"] },
  { until: startOf("link"), text: "[Morning]", styles: ["drone falls away", "fragile felt piano", "quiet relief"] },
  { until: startOf("torch"), text: "[Purpose]", styles: ["soft muted pulse", "warm low strings", "determined", "documentary storytelling", "steady"] },
  { until: startOf("look"), text: "[Dark]", styles: ["dark ambience", "thin high strings", "suspense", "no rhythm"] },
  { until: startOf("found"), text: "[Search]", styles: ["soft staccato strings", "pulse returns", "building tension", "restrained"] },
  { until: startOf("bye"), text: "[Still]", styles: ["one held low note", "nearly silent", "serious", "no rhythm"] },
  { until: endStart, text: "[Home]", styles: ["felt piano theme returns", "vulnerable", "warm strings", "love", "slow"] },
  { until: duration, text: "[Ending]", styles: ["felt piano theme resolves", "full warm strings", "relief", "final chord"] },
]

async function compose(file: URL) {
  let from = 0
  const chunks = score.map(({ until, text, styles }) => {
    const durationMs = Math.round((until - from) * 1000)
    from = until
    return { text, durationMs, positiveStyles: styles, negativeStyles: ["vocals", "singing", "big drums", "epic", "corporate", "playful", "comedy", "ukulele", "distortion"], contextAdherence: "high" as const }
  })
  const audio = await client.music.compose({ compositionPlan: { chunks }, modelId: "music_v2_5" })
  await writeFile(file, Buffer.from(await new Response(audio as BodyInit).arrayBuffer()))
  console.log("Saved score.mp3")
}

async function effect(name: string, { text, seconds }: { text: string; seconds: number }, file: URL) {
  const audio = await client.textToSoundEffects.convert({ text, durationSeconds: seconds, promptInfluence: 0.7, modelId: "eleven_text_to_sound_v3" })
  const raw = new URL(`${name}.raw.mp3`, file)
  await writeFile(raw, Buffer.from(await new Response(audio as BodyInit).arrayBuffer()))
  const gain = (FULL_SCALE * PEAK) / Math.max(...loudness(raw))
  ffmpeg(raw, "-af", `volume=${gain.toFixed(2)}`, "-b:a", "128k", fileURLToPath(file))
  await rm(raw)
  console.log(`Saved ${name}.mp3`)
}

const folder = await publicFolder("sound")
const music = new URL("score.mp3", folder)
if (!existsSync(music)) await compose(music)

for (const [name, wanted] of Object.entries(effects)) {
  const file = new URL(`${name}.mp3`, folder)
  if (!existsSync(file)) await effect(name, wanted, file)
}
