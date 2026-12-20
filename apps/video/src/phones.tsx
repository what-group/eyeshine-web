import { Phone } from "@eyeshine/ui/brand/phone"
import { Video } from "@remotion/media"
import { AbsoluteFill, Freeze, Sequence, staticFile, useCurrentFrame } from "remotion"
import { pose, ramp } from "./motion"
import { cues, phones } from "./story"
import { FPS, frames } from "./timeline"

const TAP_IN_TAKE = 52 / 30
const ROOM_FINISHED = 5.6

function Footage({ take, skip = 0 }: { take: string; skip?: number }) {
  return <Video muted src={staticFile(`app/${take}.mp4`)} trimBefore={frames(skip)} className="absolute inset-0 size-full object-cover" />
}

function Take({ take, at, skip }: { take: string; at: number; skip?: number }) {
  const footage = <Footage take={take} skip={skip} />
  if (useCurrentFrame() < frames(at)) return <Freeze frame={0}>{footage}</Freeze>
  return (
    <Sequence from={frames(at)} layout="none">
      {footage}
    </Sequence>
  )
}

function Tap({ time }: { time: number }) {
  const pressed = ramp(time, cues.tap - 0.3, 0.3)
  const released = ramp(time, cues.tap, 0.35)
  return (
    <span
      className="absolute start-1/2 top-[35%] size-24 -translate-1/2 rounded-full bg-background ring-8 ring-tone-dark"
      style={{ scale: 1.8 - pressed * 0.9 + released * 0.6, opacity: pressed * (1 - released) }}
    />
  )
}

function Held({ phone, children }: { phone: keyof typeof phones; children: React.ReactNode }) {
  const time = useCurrentFrame() / FPS
  const { from, to, first, moves } = phones[phone]
  if (time < from || time > to) return null
  const { x, y, width, turn } = pose(time, first, moves)
  const sway = Math.sin(time * 1.1)
  return (
    <AbsoluteFill style={{ perspective: 2600 }}>
      <div className="absolute top-0 left-0 w-100 origin-top" style={{ transform: `translate(${x - 200}px, ${y + sway * 5}px) scale(${width / 400}) rotateY(${turn + sway}deg)` }}>
        {children}
      </div>
    </AbsoluteFill>
  )
}

export function Phones() {
  const time = useCurrentFrame() / FPS
  return (
    <>
      <Held phone="scan">
        <Phone label="Eyeshine scanning the room, then saying: nothing yet, keep looking" tone="bg-tone-dark text-background">
          {time < cues.result ? <Take take="scan" at={cues.tap - TAP_IN_TAKE} /> : <Take take="result" at={cues.result} />}
        </Phone>
        <Tap time={time} />
      </Held>
      <Held phone="room">
        <Phone label="Eyeshine’s drawn room with every place looked at" tone="bg-tone-dark text-background">
          <Take take="room" at={phones.room.from} skip={ROOM_FINISHED} />
        </Phone>
      </Held>
      <Held phone="found">
        <Phone label="What to do if you find a camera, with the numbers to call" tone="bg-tone-dark text-background">
          <Take take="found" at={cues.help + 0.4} />
        </Phone>
      </Held>
    </>
  )
}
