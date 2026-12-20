import { Headline } from "@eyeshine/ui/brand/headline"
import { Logo } from "@eyeshine/ui/brand/logo"
import { Stage } from "./stage"
import { cues } from "./story"
import { Room } from "./world"

const view = { x: 138, y: 31, zoom: 10 }
const redEye = { x: 1480, y: 520 }

export function Thumbnail() {
  return (
    <Stage lookAt={() => redEye}>
      <Room time={cues.redLight + 1} night={1} view={view} />
      <div className="absolute start-25 top-62 text-background">
        <Headline as="p" text="Look up" className="max-w-[4ch] text-[20rem] leading-[0.72]" />
      </div>
      <div className="absolute start-322 bottom-28 flex items-center gap-6 text-background">
        <Logo className="size-22" />
        <span className="display text-6xl">Eyeshine</span>
      </div>
    </Stage>
  )
}
