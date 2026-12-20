import { Composition, Still } from "remotion"
import { Demo } from "./demo"
import { Thumbnail } from "./thumbnail"
import { duration, FPS, frames } from "./timeline"

export function Root() {
  return (
    <>
      <Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={frames(duration)} />
      <Still id="Thumbnail" component={Thumbnail} width={1920} height={1080} />
    </>
  )
}
