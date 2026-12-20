import { Audio } from "@remotion/media"
import { Sequence, staticFile } from "remotion"
import { fade } from "./motion"
import { cues, sounds } from "./story"
import { endOf, endStart, FPS, frames, spoken, startOf } from "./timeline"

const OPEN = 0.55
const UNDER_VOICE = 0.2

const HOME = 0.14

const levels: [at: number, level: number, lasts: number][] = [
  [cues.dread, 0, 0.5],
  [cues.dusk, 1.2, 0.6],
  [startOf("reply") - 0.6, 2.6, 0.8],
  [endStart - 0.2, 1.7, 0.4],
]

const levelAt = (time: number) => levels.reduce((level, [at, next, lasts]) => level + (next - level) * fade(time, at, lasts), 1)

function musicVolume(frame: number) {
  const time = frame / FPS
  const speaking = spoken.map(({ beat, start }) => fade(time, start - 0.35, 0.35) - fade(time, endOf(beat), 0.6))
  return (OPEN + (UNDER_VOICE - OPEN) * Math.max(...speaking)) * levelAt(time)
}

export function Sound() {
  return (
    <>
      <Audio src={staticFile("sound/score.mp3")} volume={musicVolume} />
      <Sequence name="Her home" from={frames(startOf("hello"))} durationInFrames={frames(endOf("bye") - startOf("hello") + 0.1)} layout="none">
        <Audio loop src={staticFile("sound/home.mp3")} volume={HOME} />
      </Sequence>
      {spoken.map(({ beat, speaker, start, from, to }) => (
        <Sequence key={beat} name={`Voice: ${beat}`} from={frames(start)} durationInFrames={frames(to - from)} layout="none">
          <Audio src={staticFile(`voice/${speaker}.mp3`)} trimBefore={frames(from)} />
        </Sequence>
      ))}
      {sounds.map(({ at, name, volume }, index) => (
        <Sequence key={index} name={name} from={frames(at)} layout="none">
          <Audio src={staticFile(`sound/${name}.mp3`)} volume={volume} />
        </Sequence>
      ))}
    </>
  )
}
