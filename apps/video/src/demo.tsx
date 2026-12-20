import { Sequence } from "remotion"
import { Chat } from "./chat"
import { Ending } from "./ending"
import { Phones } from "./phones"
import { Sound } from "./sound"
import { Stage } from "./stage"
import { endStart, frames } from "./timeline"
import { Titles } from "./titles"
import { World } from "./world"

export function Demo() {
  return (
    <Stage>
      <Sequence name="The room" durationInFrames={frames(endStart)}>
        <World />
        <Titles />
        <Phones />
        <Chat />
      </Sequence>
      <Sequence name="Look back" from={frames(endStart)}>
        <Ending />
      </Sequence>
      <Sound />
    </Stage>
  )
}
