import type * as React from "react"
import { placement, RoomBackdrop, ThingArt, things } from "@eyeshine/ui/brand/room-things"
import { AbsoluteFill, useCurrentFrame } from "remotion"
import { bounceAt, camera, cues, focusAt, nightAt, onScreen, shutAt, torchAt, unfolded, type Camera } from "./story"
import { FPS } from "./timeline"

const PHOTO = { x: 1130, y: 96, width: 560, height: 660, corner: 56 }
const CLOCK_EYE = { x: 313, y: 360 }

export function Room({ time, night, view = camera(time) }: { time: number; night: number; view?: Camera }) {
  const { x, y, zoom } = view
  return (
    <div className="room absolute inset-0 bg-tone-calm text-tone-dark" style={{ "--night": night } as React.CSSProperties}>
      <div className="absolute start-1/2 top-1/2 h-125 w-100 origin-top-left" style={{ transform: `scale(${zoom}) translate(${-x}px, ${-y}px)` }}>
        <div className="absolute -start-200 -top-150 h-150 w-500 border-b-7 border-tone-dark bg-background" />
        <div className="absolute -start-200 top-96 h-150 w-500 bg-tone-alarm" />
        <RoomBackdrop />
        {things.map((thing) => (
          <div
            key={thing.id}
            className="absolute"
            style={{ ...placement(thing.box), scale: 1 + bounceAt(thing.id, time) * 0.14, "--shut": shutAt(thing.id, time) } as React.CSSProperties}
          >
            <ThingArt thing={thing} asleep={false} />
          </div>
        ))}
      </div>
    </div>
  )
}

function TorchLight({ time }: { time: number }) {
  const torch = torchAt(time)
  if (torch.on === 0) return null
  const { x, y } = onScreen(torch, time)
  const reach = 70 * camera(time).zoom + 110
  return (
    <AbsoluteFill
      style={{ opacity: torch.on, maskImage: `radial-gradient(circle ${reach}px at ${x}px ${y}px, var(--tone-dark) 62%, transparent)` }}
    >
      <Room time={time} night={0.12} />
    </AbsoluteFill>
  )
}

function Glint({ time }: { time: number }) {
  const since = time - cues.glint
  if (since < 0 || time > cues.cats) return null
  const { x, y } = onScreen(CLOCK_EYE, time)
  const size = camera(time).zoom * 24
  const flash = Math.sin(Math.min(1, since / 0.5) * Math.PI)
  return (
    <svg viewBox="-100 -100 200 200" className="absolute overflow-visible" style={{ left: x - size, top: y - size, width: size * 2, height: size * 2 }}>
      <circle r={104 - 8 * Math.exp(-since * 6) * Math.cos(since * 20)} fill="none" strokeWidth="9" className="stroke-tone-light" />
      <path
        d="M0-100Q8-8 100 0 8 8 0 100-8 8-100 0-8-8 0-100z"
        className="fill-background"
        transform={`translate(-14 -16) scale(${flash * 1.2})`}
      />
    </svg>
  )
}

function Waves({ time }: { time: number }) {
  return [0, 0.6, 1.2, 1.9, 2.5, 3.1, 3.8, 4.4].map((late) => {
    const age = (time - cues.tap - late) / 1.9
    if (age <= 0 || age >= 1) return null
    const size = 400 + age * 2100
    return (
      <div
        key={late}
        className="absolute start-1/2 top-1/2 -translate-1/2 rounded-full border-tone-signal"
        style={{ width: size, height: size, borderWidth: 26 * (1 - age) + 4, opacity: 1 - age }}
      />
    )
  })
}

export function World() {
  const time = useCurrentFrame() / FPS
  const open = unfolded(time)
  const between = (from: number, to: number) => from + (to - from) * open
  const arrived = Math.min(1, Math.max(0, (time - cues.photo) / 0.4))
  const settle = (1 - arrived) ** 3
  return (
    <div
      className="absolute overflow-hidden"
      style={{
        left: between(PHOTO.x, 0),
        top: between(PHOTO.y + settle * 500, 0),
        width: between(PHOTO.width, 1920),
        height: between(PHOTO.height, 1080),
        borderRadius: between(PHOTO.corner, 0),
        opacity: arrived,
      }}
    >
      <div className="absolute -inset-10" style={{ filter: `blur(${focusAt(time) * 7}px)` }}>
        <Room time={time} night={nightAt(time)} />
      </div>
      <TorchLight time={time} />
      <Waves time={time} />
      <Glint time={time} />
    </div>
  )
}
