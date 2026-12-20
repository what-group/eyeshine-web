"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { Button } from "@eyeshine/ui/components/button"
import { director, setPaused, subscribe } from "@eyeshine/ui/scene/director"

export function MotionButton() {
  const paused = React.useSyncExternalStore(
    subscribe,
    () => director.paused,
    () => false
  )
  const Icon = paused ? PlayIcon : PauseIcon
  return (
    <Button
      variant="ghost"
      size="icon-xl"
      aria-label={paused ? "Play background motion" : "Pause background motion"}
      onClick={() => setPaused(!paused)}
    >
      <Icon aria-hidden="true" fill="currentColor" />
    </Button>
  )
}
