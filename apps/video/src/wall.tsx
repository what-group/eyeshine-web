import * as React from "react"
import { Engine, type Progress } from "@eyeshine/ui/scene/engine"
import { AbsoluteFill, cancelRender, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion"

export type ProgressAt = (frame: number) => Progress[]

export function Wall({ progressAt }: { progressAt: ProgressAt }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const simulated = React.useRef(-1)
  const [engine, setEngine] = React.useState<Engine | null>(null)
  const [handle] = React.useState(() => delayRender("Building the wall of eyes"))
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  React.useEffect(() => {
    if (!canvas.current) return
    const next = new Engine({ canvas: canvas.current, still: false, ratio: devicePixelRatio })
    next.prepare().then(() => setEngine(next)).catch(cancelRender)
    return () => next.dispose()
  }, [])

  React.useLayoutEffect(() => {
    if (!engine) return
    if (frame < simulated.current) {
      engine.rewind()
      simulated.current = -1
    }
    if (simulated.current < 0) engine.resize()
    while (simulated.current < frame) {
      simulated.current++
      engine.advance(1 / fps, progressAt(simulated.current))
    }
    engine.draw()
    continueRender(handle)
  }, [engine, frame, fps, progressAt, handle])

  return (
    <AbsoluteFill>
      <canvas ref={canvas} className="size-full" />
    </AbsoluteFill>
  )
}
