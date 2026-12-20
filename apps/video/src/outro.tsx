import type * as React from "react"
import { Headline } from "@eyeshine/ui/brand/headline"
import { Logo } from "@eyeshine/ui/brand/logo"
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion"
import { NAME, outro as cues } from "./bumpers"
import { Rise } from "./ending"
import { fade, ramp } from "./motion"
import { Stage } from "./stage"
import { FPS } from "./timeline"
import { Wall, type ProgressAt } from "./wall"

const LOGO = { x: 120, y: 630, size: 150 }
const logoEye = { x: LOGO.x + (LOGO.size * 68) / 128, y: LOGO.y + (LOGO.size * 72) / 128 }
const REACH = 2300

const lightsUp: ProgressAt = (frame) => [
  { name: "dark", amount: 1 },
  { name: "back", amount: fade(frame / FPS, cues.lights, 0.5) },
]

const look = (time: number) => (time < cues.look ? null : logoEye)

const wink = (time: number) => ramp(time, cues.wink, 0.1) - ramp(time, cues.wink + 0.32, 0.12)

export function Outro() {
  const time = useCurrentFrame() / FPS
  const opened = ramp(time, cues.open, 0.8, Easing.out(Easing.cubic))
  const closed = ramp(time, cues.close, 0.75, Easing.inOut(Easing.cubic))
  const iris = Math.max(0, REACH * opened * (1 - closed))
  const x = 960 + (logoEye.x - 960) * closed
  const y = 540 + (logoEye.y - 540) * closed
  return (
    <Stage lookAt={look}>
      <AbsoluteFill className="bg-tone-calm" style={{ clipPath: `circle(${iris}px at ${x}px ${y}px)` }}>
        <Wall progressAt={lightsUp} />
        <Rise at={cues.words} className="absolute start-30 top-[90px]">
          <div className="[&_svg.eye:nth-of-type(2)]:[--shut:var(--wink)]" style={{ "--wink": wink(time) } as React.CSSProperties}>
            <Headline as="p" text="Keep looking" iris="fill-tone-alarm" className="max-w-[6ch] text-[15rem]" />
          </div>
        </Rise>
        <Rise at={cues.name} className="absolute inset-0">
          <div className="absolute" style={{ left: LOGO.x, top: LOGO.y, width: LOGO.size, height: LOGO.size }}>
            <Logo className="size-full" />
          </div>
          <p className="display absolute start-[300px] top-[640px] text-[8rem]">{NAME}</p>
        </Rise>
        <Rise at={cues.line} className="absolute start-30 top-[825px]">
          <p className="text-[2.75rem] font-medium">Open source, for Android 12 and newer</p>
        </Rise>
        <Rise at={cues.credit} className="absolute start-30 top-[905px]">
          <p className="text-3xl font-semibold opacity-80">Made by Boss Bandits</p>
        </Rise>
      </AbsoluteFill>
    </Stage>
  )
}

export const OUTRO = cues.length
