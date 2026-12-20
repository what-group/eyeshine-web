import * as React from "react"
import { beatAt, beatStart, BLINK, gazeToward, glanceAt, sinceBlink } from "@eyeshine/ui/lib/gaze"
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { gazeAt, type Point } from "./story"

const LID_TRAVEL = 0.11
const WIDTH = 1920
const HEIGHT = 1080
const fonts = ['400 1em "Bagel Fat One"', '500 1em "Figtree Variable"']

function glance(time: number) {
  const beat = beatAt(time)
  const before = glanceAt(beat - 1)
  const after = glanceAt(beat)
  const turned = interpolate(time - beatStart(beat), [0, 0.4], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })
  return { x: before.x + (after.x - before.x) * turned, y: before.y + (after.y - before.y) * turned }
}

function blink(time: number, offset: number) {
  return interpolate(sinceBlink(time, offset), [0, LID_TRAVEL, BLINK, BLINK + LID_TRAVEL], [0, 1, 1, 0], { extrapolateRight: "clamp" })
}

function moveEyes(stage: HTMLElement, time: number, target: Point | null) {
  const bounds = stage.getBoundingClientRect()
  const { x, y } = target ? { x: target.x / WIDTH, y: target.y / HEIGHT } : glance(time)
  const eyes = [...stage.querySelectorAll<SVGElement>("[data-eye]")].map((eye) => ({ eye, box: eye.getBoundingClientRect() }))
  eyes.forEach(({ eye, box }) => {
    const gaze = gazeToward(
      bounds.x + bounds.width * x - box.x - box.width / 2,
      bounds.y + bounds.height * y - box.y - box.height / 2,
      box.width
    )
    eye.style.setProperty("--gaze-x", `${gaze.x.toFixed(2)}px`)
    eye.style.setProperty("--gaze-y", `${gaze.y.toFixed(2)}px`)
    eye.style.setProperty("--blink", blink(time, Number(eye.dataset.beat)).toFixed(3))
  })
}

function useFonts() {
  const [handle] = React.useState(() => delayRender("Loading fonts"))
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    Promise.all(fonts.map((font) => document.fonts.load(font)))
      .then(() => setReady(true))
      .catch(cancelRender)
  }, [])
  React.useEffect(() => {
    if (ready) continueRender(handle)
  }, [ready, handle])
}

export function Stage({ lookAt = gazeAt, children }: { lookAt?: (time: number) => Point | null; children: React.ReactNode }) {
  const stage = React.useRef<HTMLDivElement>(null)
  const { fps } = useVideoConfig()
  const time = useCurrentFrame() / fps
  useFonts()
  React.useLayoutEffect(() => {
    if (stage.current) moveEyes(stage.current, time, lookAt(time))
  })
  return (
    <AbsoluteFill ref={stage} className="bg-tone-dark font-sans text-foreground antialiased">
      {children}
    </AbsoluteFill>
  )
}
