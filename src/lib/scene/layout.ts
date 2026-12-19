export type Spot = { x: number; y: number; radius: number; tilt: number; pair: number }

export const LENS = 0

export const WALL_HEIGHT = 5.6

const GAP = 1.14
const REACH = 1.07

function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Region = {
  seed: number
  lens: Spot
  x: [number, number]
  y: [number, number]
  sizes: [count: number, radius: number][]
}

const portrait: Region = {
  seed: 11,
  lens: { x: 0.1, y: 1.32, radius: 0.46, tilt: 0, pair: LENS },
  x: [-1.9, 1.5],
  y: [0.66, 2.75],
  sizes: [[2, 0.27], [4, 0.2], [6, 0.13], [6, 0.085]],
}

const landscape: Region = {
  seed: 5,
  lens: { x: 2.45, y: 0.05, radius: 0.82, tilt: 0, pair: LENS },
  x: [0.62, 6],
  y: [-2.7, 2.6],
  sizes: [[3, 0.44], [5, 0.31], [7, 0.21], [8, 0.13]],
}

function createPair(x: number, y: number, radius: number, tilt: number, pair: number): Spot[] {
  return [-1, 1].map((side) => ({
    x: x + Math.cos(tilt) * radius * REACH * side,
    y: y + Math.sin(tilt) * radius * REACH * side,
    radius,
    tilt,
    pair,
  }))
}

export function createLayout(isPortrait: boolean): Spot[] {
  const { seed, lens, x, y, sizes } = isPortrait ? portrait : landscape
  const random = createRandom(seed)
  const between = ([from, to]: [number, number]) => from + random() * (to - from)
  const spots: Spot[] = [lens]
  const fits = (spot: Spot) =>
    spots.every((other) => Math.hypot(other.x - spot.x, other.y - spot.y) > (other.radius + spot.radius) * GAP)
  let pair = LENS
  for (const [count, size] of sizes) {
    for (let placed = 0, tries = 0; placed < count && tries < 2500; tries++) {
      const eyes = createPair(between([x[0] + size * 2.2, x[1]]), between(y), size, (random() - 0.5) * 0.5, pair + 1)
      if (!eyes.every(fits)) continue
      spots.push(...eyes)
      pair++
      placed++
    }
  }
  return spots
}
