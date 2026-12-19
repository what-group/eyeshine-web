import type { ReactNode } from "react"
import { Eye } from "./eye"

export const ROOM = { width: 400, height: 500 }

export type Thing = {
  id: string
  name: string
  line: string
  box: readonly [x: number, y: number, width: number, height: number]
  art: (asleep: boolean) => ReactNode
}

const ink = { stroke: "currentColor", strokeWidth: 7, strokeLinecap: "round", strokeLinejoin: "round" } as const

export const things: readonly Thing[] = [
  {
    id: "smoke",
    name: "Smoke detector",
    line: "It should be watching for smoke. Only smoke.",
    box: [140, 0, 100, 62],
    art: (asleep) => (
      <>
        <path d="M14 4h72v8a36 36 0 0 1-72 0z" className="fill-background" {...ink} />
        <Eye x="31" y="10" width="38" height="38" asleep={asleep} iris="fill-tone-alarm" delay={0.4} />
      </>
    ),
  },
  {
    id: "ac",
    name: "AC, fans and vents",
    line: "Shine a torch through the slats. Cold air only, please.",
    box: [258, 38, 134, 68],
    art: (asleep) => (
      <>
        <rect x="6" y="8" width="122" height="50" rx="14" className="fill-background" {...ink} />
        <path d="M62 44h50" {...ink} />
        <Eye x="16" y="16" width="34" height="34" asleep={asleep} iris="fill-tone-signal" delay={1.6} />
      </>
    ),
  },
  {
    id: "shelf",
    name: "Shelf corners",
    line: "High corners see the whole room. So should you.",
    box: [6, 52, 112, 74],
    art: (asleep) => (
      <>
        <path d="M18 62V22h16v40M34 62V14h16v48" className="fill-tone-signal" {...ink} />
        <path d="M6 64h100" {...ink} strokeWidth={10} />
        <Eye x="60" y="22" width="38" height="38" asleep={asleep} iris="fill-iris-leaf" delay={2.5} />
      </>
    ),
  },
  {
    id: "frame",
    name: "Picture frames",
    line: "Nobody looks twice at hotel art. Look twice.",
    box: [140, 92, 112, 92],
    art: (asleep) => (
      <>
        <rect x="8" y="8" width="96" height="76" rx="10" className="fill-tone-signal" {...ink} />
        <path d="M12 80 42 50l20 18 14-12 24 24z" className="fill-iris-leaf" {...ink} />
        <Eye x="56" y="16" width="36" height="36" asleep={asleep} iris="fill-tone-light" delay={3.2} />
      </>
    ),
  },
  {
    id: "router",
    name: "Wi-Fi router",
    line: "Blinking is fine. Staring isn’t.",
    box: [296, 112, 98, 74],
    art: (asleep) => (
      <>
        <path d="M20 40V10M78 40V10" {...ink} />
        <rect x="8" y="34" width="82" height="34" rx="12" className="fill-tone-light" {...ink} />
        <Eye x="33" y="30" width="34" height="34" asleep={asleep} iris="fill-tone-alarm" delay={4.1} />
      </>
    ),
  },
  {
    id: "hole",
    name: "Holes in the wall",
    line: "Every hole has a reason. Find out what it is.",
    box: [12, 142, 66, 60],
    art: (asleep) => (
      <>
        <path d="M10 18 22 24M54 8 46 18M58 46 48 40" {...ink} strokeWidth={5} />
        <Eye x="15" y="12" width="38" height="38" asleep={asleep} iris="fill-tone-calm" delay={0.9} />
      </>
    ),
  },
  {
    id: "mirror",
    name: "Mirrors",
    line: "Check how it’s fixed, and what’s in the gap behind it.",
    box: [306, 190, 84, 122],
    art: (asleep) => (
      <>
        <ellipse cx="42" cy="61" rx="35" ry="54" className="fill-background" {...ink} />
        <path d="M52 98 62 80M42 98l4-7" {...ink} strokeWidth={5} />
        <Eye x="20" y="28" width="44" height="44" asleep={asleep} iris="fill-tone-signal" delay={2.1} />
      </>
    ),
  },
  {
    id: "hook",
    name: "Hooks and hangers",
    line: "A hook needs two screws. It never needs a lens.",
    box: [8, 212, 86, 96],
    art: (asleep) => (
      <>
        <path d="M10 14h66" {...ink} strokeWidth={10} />
        <path d="M43 50v8L12 84h62L43 58" className="fill-tone-light" {...ink} />
        <Eye x="26" y="14" width="34" height="34" asleep={asleep} iris="fill-tone-alarm" delay={3.7} />
      </>
    ),
  },
  {
    id: "lamp",
    name: "Lamps and bulbs",
    line: "Look under the shade. Mind the bulb, it’s hot.",
    box: [8, 314, 82, 92],
    art: (asleep) => (
      <>
        <path d="M41 56v30M22 88h38" {...ink} />
        <path d="M24 8h34l16 48H8z" className="fill-tone-light" {...ink} />
        <Eye x="24" y="17" width="34" height="34" asleep={asleep} iris="fill-tone-calm" delay={1.2} />
      </>
    ),
  },
  {
    id: "clock",
    name: "Clocks",
    line: "Facing the bed? Give it a long, hard look back.",
    box: [282, 316, 62, 82],
    art: (asleep) => (
      <>
        <path d="M14 78l8-10M48 78l-8-10" {...ink} />
        <circle cx="13" cy="18" r="9" className="fill-background" {...ink} strokeWidth={5} />
        <circle cx="49" cy="18" r="9" className="fill-background" {...ink} strokeWidth={5} />
        <circle cx="31" cy="44" r="25" className="fill-tone-alarm" {...ink} />
        <Eye x="13" y="26" width="36" height="36" asleep={asleep} iris="fill-tone-light" delay={2.9} />
      </>
    ),
  },
  {
    id: "charger",
    name: "Chargers",
    line: "Not yours, and still plugged in? Be suspicious.",
    box: [342, 322, 56, 78],
    art: (asleep) => (
      <>
        <path d="M28 54c0 14 10 12 14 20" {...ink} />
        <rect x="7" y="6" width="42" height="48" rx="12" className="fill-background" {...ink} />
        <Eye x="13" y="14" width="30" height="30" asleep={asleep} iris="fill-tone-alarm" delay={4.6} />
      </>
    ),
  },
  {
    id: "tv",
    name: "TV and set-top box",
    line: "You watch it. It shouldn’t return the favour.",
    box: [6, 410, 108, 86],
    art: (asleep) => (
      <>
        <path d="M40 18 26 4M66 18 80 4" {...ink} />
        <rect x="7" y="18" width="94" height="62" rx="14" className="fill-iris-leaf" {...ink} />
        <Eye x="28" y="24" width="50" height="50" asleep={asleep} iris="fill-tone-light" delay={0.2} />
      </>
    ),
  },
  {
    id: "board",
    name: "Extension boards",
    line: "Count the holes. One extra is one too many.",
    box: [134, 440, 138, 56],
    art: (asleep) => (
      <>
        <path d="M116 28c10 0 10-14 20-14" {...ink} />
        <rect x="6" y="6" width="112" height="44" rx="14" className="fill-background" {...ink} />
        <circle cx="28" cy="28" r="6" fill="currentColor" />
        <circle cx="96" cy="28" r="6" fill="currentColor" />
        <Eye x="45" y="11" width="34" height="34" asleep={asleep} iris="fill-tone-signal" delay={3.4} />
      </>
    ),
  },
  {
    id: "plant",
    name: "Plants and tissue boxes",
    line: "Move the leaves. Lift the box. Say sorry to the plant.",
    box: [296, 402, 98, 96],
    art: (asleep) => (
      <>
        <path d="M49 48C20 46 14 26 16 10c20 2 34 14 33 38C50 22 64 8 84 8c2 22-10 38-35 40z" className="fill-iris-leaf" {...ink} />
        <path d="M20 48h58l-8 42H28z" className="fill-tone-signal" {...ink} />
        <Eye x="32" y="51" width="34" height="34" asleep={asleep} iris="fill-tone-alarm" delay={1.9} />
      </>
    ),
  },
]

export function RoomBackdrop() {
  return (
    <svg viewBox={`0 0 ${ROOM.width} ${ROOM.height}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
      <path d="M-400 384h1200v116H-400z" className="fill-tone-alarm" />
      <path d="M-400 384h1200" {...ink} />
      <path d="M286 396h108M298 396v40M382 396v40" {...ink} />
      <path d="M10 404h78" {...ink} />
      <rect x="108" y="222" width="164" height="112" rx="24" className="fill-tone-light" {...ink} />
      <rect x="122" y="282" width="62" height="44" rx="16" className="fill-background" {...ink} />
      <rect x="196" y="282" width="62" height="44" rx="16" className="fill-background" {...ink} />
      <path d="M102 330q0-14 14-14h148q14 0 14 14v88H102z" className="fill-tone-signal" {...ink} />
      <path d="M102 356h176" {...ink} />
    </svg>
  )
}

export function placement([x, y, width, height]: Thing["box"]) {
  return {
    insetInlineStart: `${(x / ROOM.width) * 100}%`,
    top: `${(y / ROOM.height) * 100}%`,
    width: `${(width / ROOM.width) * 100}%`,
    height: `${(height / ROOM.height) * 100}%`,
  }
}

export function RoomPicture({ looked }: { looked: readonly string[] }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-tone-calm text-tone-dark">
      <RoomBackdrop />
      {things.map((thing) => (
        <div key={thing.id} className="absolute" style={placement(thing.box)}>
          <ThingArt thing={thing} asleep={looked.includes(thing.id)} />
        </div>
      ))}
    </div>
  )
}

export function ThingArt({ thing, asleep }: { thing: Thing; asleep: boolean }) {
  const [, , width, height] = thing.box
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="size-full overflow-visible">
      {thing.art(asleep)}
    </svg>
  )
}
