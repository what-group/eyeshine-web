import type * as React from "react"
import { Eye } from "@eyeshine/ui/brand/eye"
import { cn } from "@eyeshine/ui/lib/utils"
import { PauseIcon, PlayIcon } from "lucide-react"
import { useCurrentFrame } from "remotion"
import { fade, pop, ramp } from "./motion"
import { cues } from "./story"
import { endOf, FPS, startOf } from "./timeline"

const BARS = 34

const barHeight = (index: number) => 22 + Math.abs(Math.sin(index * 1.7) * Math.cos(index * 0.6)) * 70 + (index % 3) * 4

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

type NoteProps = { name: string; face: string; from: number; to: number; className?: string; style?: React.CSSProperties }

function VoiceNote({ name, face, from, to, className, style }: NoteProps) {
  const time = useCurrentFrame() / FPS
  const heard = Math.min(to - from, Math.max(0, time - from))
  const playing = time >= from && time < to
  const Icon = playing ? PauseIcon : PlayIcon
  return (
    <div className={cn("absolute flex items-center gap-5 rounded-full p-4 pe-9 text-tone-dark", className)} style={style}>
      <span className={cn("flex size-24 items-center justify-center rounded-full", face)}>
        <Eye className="size-9" iris="fill-tone-signal" delay={0.7} />
        <Eye className="size-9" iris="fill-tone-signal" delay={0.7} />
      </span>
      <Icon className="size-11" fill="currentColor" />
      <div className="flex flex-col gap-1">
        <span className="text-2xl font-bold">{name}</span>
        <span className="flex h-11 items-center gap-1">
          {Array.from({ length: BARS }, (_, index) => (
            <span
              key={index}
              className="w-1.5 rounded-full bg-tone-dark"
              style={{ height: `${barHeight(index)}%`, opacity: heard / (to - from) > index / BARS ? 1 : 0.3 }}
            />
          ))}
        </span>
      </div>
      <span className="w-14 self-end pb-1 text-end text-2xl font-medium tabular-nums">{clock(playing ? heard : to - from)}</span>
    </div>
  )
}

function Message({ time }: { time: number }) {
  const shown = pop(time, cues.message)
  return (
    <p
      className="absolute end-57.5 top-195 rounded-[2.5rem] bg-tone-light px-10 py-6 text-4xl font-semibold text-tone-dark"
      style={{ scale: shown, opacity: 1 - fade(time, cues.unfold - 0.25, 0.25), transformOrigin: "100% 0" }}
    >
      Reached! This is my room
    </p>
  )
}

export function Chat() {
  const time = useCurrentFrame() / FPS
  const docked = ramp(time, cues.unfold, 1.1)
  const gone = ramp(time, endOf("bye") + 0.1, 0.5)
  const replied = pop(time, startOf("reply") - 0.6)
  return (
    <>
      <Message time={time} />
      <VoiceNote
        name="Didi"
        face="bg-tone-alarm"
        from={startOf("hello")}
        to={endOf("bye")}
        className="start-15 top-15 origin-top-left bg-background"
        style={{
          scale: pop(time, cues.note) * (1.45 - docked * 0.71),
          translate: `${(1 - docked) * 90}px ${(1 - docked) * 360 - gone * 300}px`,
        }}
      />
      <VoiceNote
        name="You"
        face="bg-tone-calm"
        from={startOf("reply")}
        to={endOf("reply")}
        className="end-15 top-15 origin-top-right bg-tone-light"
        style={{ scale: replied * 0.74 }}
      />
    </>
  )
}
