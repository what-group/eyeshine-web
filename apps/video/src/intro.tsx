import type * as React from "react"
import { Eye } from "@eyeshine/ui/brand/eye"
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion"
import { intro as cues, LETTER, NAME } from "./bumpers"
import { pop, pose, ramp } from "./motion"
import { Stage } from "./stage"
import { FPS } from "./timeline"

const EYE = 300
const GAP = 40
const EYES_Y = 370
const rightEye = { x: 960 + (EYE + GAP) / 2, y: EYES_Y }
const PUPIL = (EYE * 0.17) / 2 + 2

const viewer = { x: 960, y: 560 }
const look = (time: number) =>
  pose(time, viewer, [
    { at: cues.left, lasts: 0.2, to: { x: 120, y: 260 } },
    { at: cues.right, lasts: 0.22, to: { x: 1800, y: 260 } },
    { at: cues.name - 0.15, lasts: 0.25, to: { x: 960, y: 820 } },
    { at: cues.credit + 0.4, lasts: 0.25, to: viewer },
    { at: cues.dive - 0.2, lasts: 0.2, to: rightEye },
  ])

const stripes = ["bg-tone-calm", "bg-tone-signal", "bg-tone-light", "bg-tone-alarm"]

function Stripes({ time }: { time: number }) {
  return stripes.map((tone, index) => {
    const swept = ramp(time, cues.stripes + index * cues.stripe, 0.5)
    if (swept === 0) return null
    return (
      <div
        key={tone}
        className={`absolute -inset-y-40 -start-100 w-[3200px] ${tone}`}
        style={{ transform: `translateX(${(swept - 1) * 3400}px) skewX(-14deg)` }}
      />
    )
  })
}

const wink = (time: number) => ramp(time, cues.wink, 0.1) - ramp(time, cues.wink + 0.32, 0.12)

function Eyes({ time }: { time: number }) {
  const shown = pop(time, cues.eyes)
  const closed = 1 - ramp(time, cues.open, 0.16)
  const shut = [closed, Math.max(closed, wink(time))]
  return (
    <div className="absolute inset-x-0 flex justify-center" style={{ top: EYES_Y - EYE / 2, gap: GAP, scale: shown, opacity: Math.min(1, shown * 3) }}>
      {shut.map((amount, index) => (
        <Eye key={index} width={EYE} height={EYE} style={{ "--shut": amount } as React.CSSProperties} />
      ))}
    </div>
  )
}

function Popping({ time, at, children }: { time: number; at: number; children: React.ReactNode }) {
  const shown = pop(time, at)
  return (
    <span
      className="inline-block"
      style={{ opacity: Math.min(1, shown * 2), transform: `translateY(${(1 - shown) * 140}px) rotate(${(1 - shown) * -14}deg)` }}
    >
      {children}
    </span>
  )
}

function Name({ time }: { time: number }) {
  const credit = pop(time, cues.credit)
  return (
    <div className="absolute inset-x-0 top-[600px] flex flex-col items-center text-tone-dark">
      <p aria-label={NAME} className="display text-[13rem]">
        {[...NAME].map((letter, index) => (
          <Popping key={index} time={time} at={cues.name + index * LETTER}>
            {letter}
          </Popping>
        ))}
      </p>
      <p className="mt-2 text-5xl font-semibold" style={{ opacity: Math.min(1, credit * 1.5), translate: `0 ${(1 - credit) * 40}px` }}>
        by Boss Bandits
      </p>
    </div>
  )
}

export function Intro() {
  const time = useCurrentFrame() / FPS
  const dive = ramp(time, cues.dive, 0.85, Easing.in(Easing.cubic))
  const zoom = 1 + dive * 7
  const swallowed = ramp(time, cues.dive + 0.35, 0.5, Easing.in(Easing.quad))
  return (
    <Stage lookAt={look}>
      <Stripes time={time} />
      <AbsoluteFill style={{ transformOrigin: `${rightEye.x}px ${rightEye.y}px`, scale: zoom }}>
        <Eyes time={time} />
        <Name time={time} />
      </AbsoluteFill>
      {swallowed > 0 && (
        <div
          className="absolute -translate-1/2 rounded-full bg-tone-dark"
          style={{ left: rightEye.x, top: rightEye.y, width: 2, height: 2, scale: PUPIL * zoom + swallowed * 2400 }}
        />
      )}
    </Stage>
  )
}

export const INTRO = cues.length
