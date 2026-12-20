import { Composition, Still } from "remotion"
import { Demo } from "./demo"
import { Intro, INTRO } from "./intro"
import { Outro, OUTRO } from "./outro"
import { Thumbnail } from "./thumbnail"
import { duration, FPS, frames } from "./timeline"

export function Root() {
  return (
    <>
      <Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={frames(duration)} />
      <Composition id="Intro" component={Intro} width={1920} height={1080} fps={FPS} durationInFrames={frames(INTRO)} />
      <Composition id="Outro" component={Outro} width={1920} height={1080} fps={FPS} durationInFrames={frames(OUTRO)} />
      <Still id="Thumbnail" component={Thumbnail} width={1920} height={1080} />
    </>
  )
}
