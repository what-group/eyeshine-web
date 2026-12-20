import {
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Euler,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  DoubleSide,
} from "three"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import { createEyeMaterial } from "./eye-material"
import { LENS, type Spot } from "./layout"
import type { Palette } from "./palette"

const { damp, clamp, smoothstep } = MathUtils
const QUARTER = Math.PI / 2
const FRONT = new Vector3(0, 0, 1)
const CREASE = 0.2

type Eye = {
  spot: Spot
  center: Vector3
  gaze: Vector3
  open: number
  poked: number
  startle: number
  wake: number
  rhythm: number
}

export type Mood = { open: number; lens: number; shine: number; zoom: number; still: boolean; time: number }

function createLid() {
  const shell = new SphereGeometry(1.1, 32, 12, 0, Math.PI * 2, 0, QUARTER)
  const lip = new TorusGeometry(1.085, 0.05, 8, 40).rotateX(QUARTER)
  return mergeGeometries([shell, lip]) as BufferGeometry
}

function createClay() {
  const clay = new PlaneGeometry(17, 12, 90, 64)
  const points = clay.getAttribute("position")
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i)
    const y = points.getY(i)
    const swell = Math.sin(x * 1.1 + Math.sin(y * 0.9) * 1.4) * Math.cos(y * 1.3 - x * 0.4)
    const dents = Math.sin(x * 3.1 + y * 2.3) * Math.sin(y * 3.7 - x * 1.9)
    points.setZ(i, swell * 0.09 + dents * 0.018)
  }
  clay.computeVertexNormals()
  return clay
}

export class Wall {
  readonly group = new Group()
  readonly color = new Color()
  readonly uniforms = { uShine: { value: 0 }, uDilate: { value: 0 } }
  readonly lens = new Vector3()
  private readonly clay = new MeshStandardMaterial({ roughness: 0.82, side: DoubleSide, dithering: true })
  private readonly lidClay = new MeshStandardMaterial({ roughness: 0.6, side: DoubleSide, dithering: true })
  private readonly ball = createEyeMaterial(this.uniforms)
  private readonly eyes: Eye[]
  private readonly balls: InstancedMesh
  private readonly upper: InstancedMesh
  private readonly lower: InstancedMesh
  private readonly startle: InstancedBufferAttribute
  private readonly matrix = new Matrix4()
  private readonly turn = new Quaternion()
  private readonly euler = new Euler()
  private readonly size = new Vector3()
  private readonly toward = new Vector3()

  constructor(spots: Spot[], palette: Palette) {
    const pairs = spots[spots.length - 1].pair + 1
    this.eyes = spots.map((spot) => ({
      spot,
      center: new Vector3(spot.x, spot.y, spot.radius * 0.12),
      gaze: new Vector3(0, 0, 1),
      open: 0,
      poked: -Infinity,
      startle: 0,
      wake: 0.15 + (spot.pair / pairs) * 1.1,
      rhythm: 3.2 + ((spot.pair * 1.618) % 1) * 4.5,
    }))
    this.lens.copy(this.eyes[0].center)
    const irises = [palette.signal, palette.leaf, palette.light, palette.calm]
    const lids = [palette.light, palette.calm, palette.signal, palette.leaf]
    const ball = new SphereGeometry(1, 40, 24)
    this.startle = new InstancedBufferAttribute(new Float32Array(spots.length), 1).setUsage(DynamicDrawUsage)
    ball.setAttribute("iris", new InstancedBufferAttribute(new Float32Array(spots.flatMap(({ pair }) => irises[pair % irises.length].toArray())), 3))
    ball.setAttribute("lens", new InstancedBufferAttribute(new Float32Array(spots.map(({ pair }) => Number(pair === LENS))), 1))
    ball.setAttribute("startle", this.startle)
    const lid = createLid()
    this.balls = this.instanced(ball, this.ball)
    this.upper = this.instanced(lid, this.lidClay)
    this.lower = this.instanced(lid.clone().rotateZ(Math.PI), this.lidClay)
    const rims = this.createRims()
    spots.forEach(({ pair }, index) => {
      const color = pair === LENS ? palette.dark : lids[pair % lids.length]
      for (const mesh of [this.upper, this.lower, rims]) mesh.setColorAt(index, color)
    })
    const wall = new Mesh(createClay(), this.clay)
    wall.receiveShadow = true
    this.group.add(wall, rims, this.balls, this.upper, this.lower)
  }

  private instanced(geometry: BufferGeometry, material: InstancedMesh["material"]) {
    const mesh = new InstancedMesh(geometry, material, this.eyes.length)
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false
    return mesh
  }

  private createRims() {
    const rims = new InstancedMesh(new TorusGeometry(1.06, 0.1, 12, 40), this.lidClay, this.eyes.length)
    this.eyes.forEach(({ spot }, index) => {
      this.matrix.makeScale(spot.radius, spot.radius, spot.radius).setPosition(spot.x, spot.y, 0.02)
      rims.setMatrixAt(index, this.matrix)
    })
    rims.castShadow = rims.receiveShadow = true
    rims.frustumCulled = false
    return rims
  }

  poke(x: number, y: number, time: number) {
    const hit = this.eyes.find(({ spot }) => Math.hypot(spot.x - x, spot.y - y) < spot.radius * 1.15)
    this.eyes.filter(({ spot }) => spot.pair === hit?.spot.pair).forEach((eye) => (eye.poked = time))
    return Boolean(hit)
  }

  wake() {
    this.eyes.forEach((eye) => (eye.wake = -1))
  }

  rewind() {
    this.eyes.forEach((eye) => {
      eye.gaze.copy(FRONT)
      Object.assign(eye, { open: 0, startle: 0, poked: -Infinity })
    })
  }

  update(delta: number, target: Vector3, mood: Mood) {
    this.clay.color.copy(this.color)
    this.lidClay.color.setScalar(1 - mood.shine * 0.82)
    this.eyes.forEach((eye, index) => {
      this.updateGaze(eye, target, mood, delta)
      this.updateLids(eye, mood, delta)
      this.place(eye, index)
    })
    this.startle.needsUpdate = true
    for (const mesh of [this.balls, this.upper, this.lower]) mesh.instanceMatrix.needsUpdate = true
  }

  private updateGaze(eye: Eye, target: Vector3, mood: Mood, delta: number) {
    const direction = this.toward.subVectors(target, eye.center).normalize()
    if (eye.spot.pair === LENS) direction.lerp(FRONT, mood.zoom * 0.96).normalize()
    const lambda = mood.still ? 1e6 : 8
    eye.gaze.set(
      damp(eye.gaze.x, direction.x, lambda, delta),
      damp(eye.gaze.y, direction.y, lambda, delta),
      damp(eye.gaze.z, direction.z, lambda, delta)
    ).normalize()
    const near = Math.hypot(target.x - eye.center.x, target.y - eye.center.y)
    eye.startle = damp(eye.startle, 1 - smoothstep(near, eye.spot.radius, eye.spot.radius + 0.8), 8, delta)
  }

  private updateLids(eye: Eye, mood: Mood, delta: number) {
    const awake = mood.time > eye.wake ? 1 : 0
    const phase = mood.time % eye.rhythm
    const blinking = !mood.still && phase < 0.13
    const poked = mood.time - eye.poked < 1.1
    const wanted = eye.spot.pair === LENS ? mood.lens : clamp(mood.open * 1.5 - (eye.rhythm - 3.2) / 9, 0, 1)
    const goal = blinking || poked ? 0 : awake * wanted * (0.9 + eye.startle * 0.1)
    eye.open = damp(eye.open, goal, mood.still ? 1e6 : goal < eye.open ? 22 : 9, delta)
  }

  private place(eye: Eye, index: number) {
    const { spot, center, gaze, open } = eye
    this.startle.setX(index, eye.startle)
    this.size.setScalar(spot.radius)
    this.turn.setFromUnitVectors(FRONT, gaze)
    this.balls.setMatrixAt(index, this.matrix.compose(center, this.turn, this.size))
    const lookDown = gaze.y * 0.1
    this.turn.setFromEuler(this.euler.set(CREASE - open * (1.24 + lookDown), 0, spot.tilt))
    this.upper.setMatrixAt(index, this.matrix.compose(center, this.turn, this.size))
    this.size.setScalar(spot.radius * 0.985)
    this.turn.setFromEuler(this.euler.set(CREASE + open * (0.96 - lookDown), 0, spot.tilt))
    this.lower.setMatrixAt(index, this.matrix.compose(center, this.turn, this.size))
  }
}
