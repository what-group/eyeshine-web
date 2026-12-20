import { Headline } from "@eyeshine/ui/brand/headline"
import { useCurrentFrame } from "remotion"
import { fade, pop } from "./motion"
import { cues } from "./story"
import { FPS } from "./timeline"

type TitleProps = { from: number; to: number; className: string; children: React.ReactNode }

function Title({ from, to, className, children }: TitleProps) {
  const time = useCurrentFrame() / FPS
  if (time < from || time > to) return null
  const shown = pop(time, from)
  const left = fade(time, to - 0.2, 0.2)
  return (
    <div className={className} style={{ opacity: Math.min(1, shown * 1.6) * (1 - left), translate: `0 ${(1 - shown) * 60 - left * 30}px` }}>
      {children}
    </div>
  )
}

export function Titles() {
  return (
    <>
      <Title from={cues.name} to={cues.middle + 0.2} className="absolute start-30 top-107 text-tone-dark">
        <p className="display text-[11rem]">Eyeshine</p>
      </Title>
      <Title from={cues.keep} to={cues.phoneOut + 0.1} className="absolute start-30 top-80 text-tone-dark">
        <Headline as="p" text="Keep looking" iris="fill-tone-light" className="max-w-[8ch] text-[13rem]" />
      </Title>
    </>
  )
}
