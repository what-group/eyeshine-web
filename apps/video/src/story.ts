import { things } from "@eyeshine/ui/brand/room-things"
import { fade, pose, ramp, type Move } from "./motion"
import { endOf, endStart, startOf, when } from "./timeline"

export type Camera = { x: number; y: number; zoom: number }
export type Point = { x: number; y: number }

const FRAME = { width: 1920, height: 1080 }

const wide: Camera = { x: 200, y: 250, zoom: 2.16 }
const wallStart: Camera = { x: 60, y: 250, zoom: 2.16 }
const wallEnd: Camera = { x: 330, y: 250, zoom: 2.16 }

export const cues = {
  photo: 0.3,
  message: 0.9,
  note: 1.8,
  play: 2.9,
  unfold: when("hello", "okay") - 0.1,
  firstNight: when("night", "off") + 0.1,
  redLight: when("night", "red") - 0.05,
  sunrise: when("morning", "till") - 0.2,
  relief: when("morning", "detector") + 0.35,
  wake: when("link", "know") - 0.1,
  phoneIn: when("link", "have") - 0.2,
  name: when("link", "eyeshine") - 0.15,
  middle: when("scan", "stand") - 0.1,
  tap: when("scan", "scan") + 0.2,
  result: startOf("result") - 0.1,
  keep: when("result", "keep") - 0.1,
  phoneOut: endOf("result") + 0.05,
  lightsOff: when("torch", "off") + 0.1,
  torchOn: when("torch", "on") + 0.05,
  glint: when("torch", "shine") + 0.2,
  cats: when("torch", "cat’s") - 0.05,
  lightsOn: startOf("look") - 0.2,
  looked: when("look", "plant") + 0.7,
  dread: startOf("found") - 0.2,
  stare: when("found", "something") + 0.5,
  help: when("found", "take") - 0.35,
  callMe: when("found", "then") - 0.1,
  dusk: startOf("bye") - 0.15,
  goodNight: endOf("bye") + 0.15,
  plant: when("reply", "twice") + 0.35,
  plantSleeps: when("reply", "now") + 0.35,
}

const cameraMoves: Move<Camera>[] = [
  { at: cues.unfold, lasts: 1.2, to: wide },
  { at: when("hello", "before"), lasts: 4.6, to: { zoom: 2.6, y: 262 } },
  { at: cues.firstNight, lasts: 2.2, to: { x: 190, y: 190, zoom: 2.9 } },
  { at: cues.redLight + 0.3, lasts: 2.3, to: { x: 190, y: 30, zoom: 8 } },
  { at: startOf("morning") + 0.3, lasts: 2.6, to: { ...wide, zoom: 2.3 } },
  { at: when("morning", "see"), lasts: 1.2, to: { x: 190, y: 46, zoom: 5.4 } },
  { at: startOf("link"), lasts: 1.2, to: { ...wide, zoom: 2.4 } },
  { at: cues.phoneIn - 0.2, lasts: 1, to: wallStart },
  { at: cues.middle, lasts: 1, to: wide },
  { at: cues.result, lasts: 1, to: wallStart },
  { at: cues.phoneOut, lasts: 0.9, to: wide },
  { at: when("torch", "lens") - 0.3, lasts: 1.2, to: { x: 296, y: 352, zoom: 4.4 } },
  { at: cues.cats - 0.15, lasts: 0.8, to: { ...wide, zoom: 2.3 } },
  { at: when("look", "smoke") - 0.3, lasts: 0.55, to: { x: 190, y: 34, zoom: 7 } },
  { at: when("look", "clock") - 0.4, lasts: 0.55, to: { x: 313, y: 360, zoom: 6.6 } },
  { at: when("look", "painting") - 0.45, lasts: 0.6, to: { x: 208, y: 128, zoom: 5 } },
  { at: when("look", "painting") + 0.25, lasts: 0.5, to: { zoom: 6.2 } },
  { at: when("look", "behind") - 0.15, lasts: 0.6, to: { x: 348, y: 242, zoom: 5.4 } },
  { at: when("look", "even") - 0.1, lasts: 0.55, to: { x: 345, y: 464, zoom: 6.4 } },
  { at: cues.looked + 0.35, lasts: 0.9, to: wallEnd },
  { at: cues.dread, lasts: 1.6, to: { x: 400, y: 356, zoom: 6 } },
  { at: cues.callMe, lasts: 1.8, to: { x: 330, y: 300, zoom: 2.6 } },
  { at: cues.dusk, lasts: 1.6, to: wide },
  { at: cues.dusk + 1.6, lasts: 4.4, to: { x: 196, y: 300, zoom: 2.8 } },
  { at: startOf("reply") - 0.4, lasts: 1.8, to: { x: 372, y: 446, zoom: 6 } },
  { at: cues.plant - 0.4, lasts: 2.6, to: { zoom: 6.8, x: 366 } },
]

export const camera = (time: number) => pose(time, { x: 200, y: 250, zoom: 1.32 }, cameraMoves)

export const unfolded = (time: number) => ramp(time, cues.unfold, 1.1)

type Light = { night: number }

const lightMoves: Move<Light>[] = [
  { at: when("hello", "never") - 0.3, lasts: 1.2, to: { night: 0.3 } },
  { at: cues.firstNight, lasts: 0.2, to: { night: 1 } },
  { at: cues.sunrise, lasts: 1.8, to: { night: 0 } },
  { at: cues.wake - 0.2, lasts: 1, to: { night: 0.35 } },
  { at: cues.phoneIn, lasts: 1, to: { night: 0.2 } },
  { at: cues.lightsOff, lasts: 0.25, to: { night: 1 } },
  { at: cues.lightsOn, lasts: 0.3, to: { night: 0.12 } },
  { at: cues.dread, lasts: 1.2, to: { night: 1 } },
  { at: cues.dusk, lasts: 1.2, to: { night: 0.4 } },
  { at: cues.goodNight, lasts: 0.3, to: { night: 0.84 } },
]

export const nightAt = (time: number) => pose(time, { night: 0 }, lightMoves).night

type Torch = Point & { on: number }

const torchMoves: Move<Torch>[] = [
  { at: cues.torchOn, lasts: 0.12, to: { on: 1 } },
  { at: cues.torchOn + 0.15, lasts: 1.3, to: { x: 196, y: 130 } },
  { at: cues.torchOn + 1.5, lasts: 0.9, to: { x: 346, y: 240 } },
  { at: cues.torchOn + 2.45, lasts: 0.6, to: { x: 313, y: 360 } },
  { at: cues.cats, lasts: 0.5, to: { on: 0 } },
]

export const torchAt = (time: number) => pose(time, { x: 40, y: 80, on: 0 }, torchMoves)

type Blink = { at: number; shut: number }

const boring = ["shelf", "ac", "router", "hole", "hook", "lamp", "tv", "board", "charger"]
const order = ["charger", "clock", "mirror", "router", "ac", "smoke", "frame", "shelf", "hole", "hook", "lamp", "tv", "board", "plant"]

export const looks: Record<string, number> = {
  ...Object.fromEntries(boring.map((id, index) => [id, when("look", "check") + 0.1 + index * 0.16])),
  smoke: when("look", "obviously") + 0.2,
  clock: when("look", "clock") + 0.2,
  frame: when("look", "painting") + 0.5,
  mirror: when("look", "mirror") + 0.25,
  plant: cues.looked,
}

function blinksOf(id: string): Blink[] {
  const place = order.indexOf(id)
  const blinks = [
    ...(id === "smoke" ? [{ at: cues.redLight, shut: 0 }, { at: cues.relief, shut: 1 }] : []),
    { at: cues.wake + place * 0.05, shut: 0 },
    { at: cues.lightsOff, shut: 1 },
    { at: id === "clock" ? cues.glint : cues.cats + 0.1 + ((place * 5) % 14) * 0.03, shut: 0 },
    { at: looks[id], shut: 1 },
  ]
  if (id === "charger") blinks.push({ at: cues.stare, shut: 0 }, { at: cues.dusk, shut: 1 })
  if (id === "plant") blinks.push({ at: cues.plant, shut: 0 }, { at: cues.plantSleeps, shut: 1 })
  return blinks
}

const blinks = Object.fromEntries(things.map(({ id }) => [id, blinksOf(id)]))

export function shutAt(id: string, time: number) {
  return blinks[id].reduce((current, { at, shut }) => current + (shut - current) * fade(time, at, 0.13), 1)
}

export function bounceAt(id: string, time: number) {
  const latest = blinks[id].findLast(({ at }) => at <= time)
  if (!latest) return 0
  const since = time - latest.at
  return Math.exp(-since * 9) * Math.sin(since * 22)
}

export function onScreen({ x, y }: Point, time: number): Point {
  const view = camera(time)
  return { x: FRAME.width / 2 + (x - view.x) * view.zoom, y: FRAME.height / 2 + (y - view.y) * view.zoom }
}

const chargerEye = { x: 370, y: 351 }
const plantEye = { x: 345, y: 470 }
export const smokeEye = { x: 190, y: 29 }

export function gazeAt(time: number): Point | null {
  if (time >= endStart) return null
  if (time >= startOf("reply") - 0.5) return onScreen(plantEye, time)
  if (time >= cues.dread) return onScreen(chargerEye, time)
  if (time >= cues.redLight && time < cues.relief) return onScreen(smokeEye, time)
  if (time >= cues.lightsOff && time < cues.lightsOn) return onScreen(torchAt(time), time)
  return { x: FRAME.width / 2, y: FRAME.height / 2 }
}

type Hold = { x: number; y: number; width: number; turn: number }

const below = 1240

export const phones = {
  scan: {
    from: cues.phoneIn,
    to: cues.phoneOut + 0.8,
    first: { x: 1380, y: below, width: 690, turn: -16 },
    moves: [
      { at: cues.phoneIn, lasts: 0.9, to: { y: 330, turn: -9 } },
      { at: cues.middle, lasts: 1, to: { x: 960, y: 330, turn: 0 } },
      { at: cues.tap + 0.1, lasts: 1.4, to: { width: 560, y: 60 } },
      { at: cues.result, lasts: 1, to: { x: 1400, y: 250, width: 760, turn: -9 } },
      { at: cues.phoneOut, lasts: 0.7, to: { y: below, turn: -16 } },
    ],
  },
  room: {
    from: cues.looked + 0.4,
    to: cues.dread + 0.6,
    first: { x: 1500, y: below, width: 450, turn: -16 },
    moves: [
      { at: cues.looked + 0.35, lasts: 0.9, to: { y: 48, turn: -8 } },
      { at: cues.dread - 0.1, lasts: 0.7, to: { y: below, turn: -16 } },
    ],
  },
  found: {
    from: cues.help,
    to: cues.callMe + 0.8,
    first: { x: 1440, y: below, width: 450, turn: -16 },
    moves: [
      { at: cues.help, lasts: 0.9, to: { y: 48, turn: -8 } },
      { at: cues.callMe, lasts: 0.7, to: { y: below, turn: -16 } },
    ],
  },
} satisfies Record<string, { from: number; to: number; first: Hold; moves: Move<Hold>[] }>

export const focusAt = (time: number) =>
  ramp(time, cues.phoneIn, 0.9) - ramp(time, cues.phoneOut, 0.7)

type Sound = { at: number; name: string; volume: number }

const swish = (at: number, volume = 0.12): Sound => ({ at, name: "move", volume })

export const sounds: Sound[] = [
  { at: cues.photo, name: "sent", volume: 0.35 },
  { at: cues.message, name: "sent", volume: 0.3 },
  { at: cues.note, name: "buzz", volume: 0.5 },
  { at: cues.play, name: "tap", volume: 0.5 },
  swish(cues.unfold + 0.2),
  { at: cues.firstNight - 0.05, name: "switch", volume: 0.6 },
  { at: cues.redLight - 1, name: "swell", volume: 0.5 },
  swish(cues.phoneIn),
  { at: cues.tap, name: "tap", volume: 0.6 },
  { at: cues.tap + 0.15, name: "ping", volume: 0.45 },
  { at: cues.tap + 2, name: "ping", volume: 0.3 },
  swish(cues.result),
  { at: cues.lightsOff, name: "switch", volume: 0.7 },
  { at: cues.torchOn, name: "torch", volume: 0.6 },
  { at: cues.glint, name: "glint", volume: 0.5 },
  { at: cues.cats - 1, name: "swell", volume: 0.4 },
  { at: cues.lightsOn, name: "switch", volume: 0.6 },
  ...Object.values(looks).map((at) => ({ at, name: "shut", volume: 0.14 })),
  swish(when("look", "smoke") - 0.25),
  swish(when("look", "clock") - 0.35),
  swish(when("look", "painting") - 0.4),
  swish(when("look", "behind") - 0.05),
  swish(when("look", "even") - 0.05),
  { at: cues.goodNight, name: "switch", volume: 0.6 },
  { at: startOf("reply") - 0.55, name: "buzz", volume: 0.35 },
  { at: cues.plantSleeps, name: "shut", volume: 0.14 },
]
