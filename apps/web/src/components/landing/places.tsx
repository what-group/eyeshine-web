"use client"

import * as React from "react"
import { Toggle } from "@ui-sdk/react/toggle"
import { EyeClosedIcon, RotateCcwIcon } from "lucide-react"
import { Button } from "@eyeshine/ui/components/button"
import { cn } from "@eyeshine/ui/lib/utils"
import { Headline } from "@eyeshine/ui/brand/headline"
import { placement, RoomBackdrop, ThingArt, things } from "@eyeshine/ui/brand/room-things"

type State = { current: number; looked: readonly string[] }

const start: State = { current: 0, looked: [] }

function nextOpen(from: number, looked: readonly string[]) {
  const order = things.map((_, step) => (from + step + 1) % things.length)
  return order.find((index) => !looked.includes(things[index].id)) ?? from
}

export function Places() {
  const [{ current, looked }, setState] = React.useState(start)
  const thing = things[current]
  const done = looked.length === things.length

  const mark = (index: number, shut: boolean) =>
    setState(({ looked }) => {
      const { id } = things[index]
      const rest = looked.filter((name) => name !== id)
      return { current: index, looked: shut ? [...rest, id] : rest }
    })
  const lookedHere = () =>
    setState(({ current, looked }) => {
      const all = [...new Set([...looked, things[current].id])]
      return { current: nextOpen(current, all), looked: all }
    })

  return (
    <div className="overflow-hidden rounded-[2.5rem] bg-background md:grid md:grid-cols-2">
      <div className="relative aspect-[4/5] max-h-[calc(100svh-20.5rem)] w-full overflow-hidden bg-tone-calm text-tone-dark md:max-h-none">
        <div className="absolute inset-0 mx-auto aspect-[4/5] h-full">
          <RoomBackdrop />
          {things.map((item, index) => (
            <Toggle
              key={item.id}
              aria-label={item.name}
              pressed={looked.includes(item.id)}
              onPressedChange={(shut) => mark(index, shut)}
              style={placement(item.box)}
              className={cn(
                "absolute block rounded-2xl border-0 bg-transparent p-0 text-tone-dark transition-[scale] duration-150 ease-out active:scale-[0.96] data-pressed:bg-transparent",
                index === current && !done && "motion-safe:animate-[nudge_1.6s_ease-in-out_infinite]"
              )}
            >
              <ThingArt thing={item} asleep={looked.includes(item.id)} />
            </Toggle>
          ))}
        </div>
      </div>
      <div className="flex min-h-64 flex-col p-6 md:justify-center md:p-12">
        <div aria-live="polite" className="flex-1 md:flex-none">
          <p className="font-bold">
            {looked.length} of {things.length} looked at
          </p>
          <Headline as="p" text={done ? "Look at you go" : thing.name} iris="fill-tone-signal" className="mt-2 text-[2.1rem] md:text-6xl" />
          <p className="mt-1 text-lg leading-snug font-medium md:mt-4 md:text-2xl">
            {done ? "No checklist can promise a room is safe. But you’ve looked where most people never do." : thing.line}
          </p>
        </div>
        {done ? (
          <Button size="xl" className="mt-5 w-full md:mt-10 md:w-auto md:self-start" onClick={() => setState(start)}>
            <RotateCcwIcon strokeWidth={3} aria-hidden="true" />
            Wake them up
          </Button>
        ) : (
          <Button size="xl" className="mt-5 w-full md:mt-10 md:w-auto md:self-start" onClick={lookedHere}>
            <EyeClosedIcon strokeWidth={3} aria-hidden="true" />
            Looked. Next!
          </Button>
        )}
      </div>
    </div>
  )
}
