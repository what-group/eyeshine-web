import {
  Color,
  DirectionalLight,
  HemisphereLight,
  MathUtils,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  Raycaster,
  Scene as Stage,
  SpotLight,
  Vector2,
  Vector3,
  WebGLRenderer,
  Plane,
  type Material,
} from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"
import { director } from "./director"
import { createGlint } from "./glint"
import { createLayout, WALL_HEIGHT } from "./layout"
import { scenes, type Scene, type SceneName } from "./moods"
import { readPalette } from "./palette"
import { Wall } from "./wall"

const { damp, lerp, smoothstep } = MathUtils
const DISTANCE = 11
const IDLE_AFTER = 3000
const ACTIVE_INTERVAL = 1 / 62
const IDLE_INTERVAL = 1 / 31
const smooth = (t: number) => t * t * (3 - 2 * t)

export type Progress = { name: SceneName; amount: number }

type Options = { canvas: HTMLCanvasElement; still: boolean; ratio?: number }

export class Engine {
  private readonly renderer: WebGLRenderer
  private readonly camera = new PerspectiveCamera(30, 1, 0.5, 40)
  private readonly stage = new Stage()
  private readonly palette = readPalette()
  private readonly sun = new DirectionalLight(this.palette.white, 0)
  private readonly sky = new HemisphereLight(this.palette.white, this.palette.calm, 0)
  private readonly torch = new SpotLight(this.palette.white, 0, 0, 0.34, 1)
  private readonly glint = createGlint(this.palette.light)
  private readonly raycaster = new Raycaster()
  private readonly surface = new Plane(new Vector3(0, 0, 1), 0)
  private readonly pointer = new Vector2()
  private readonly target = new Vector3(0, 0, 4)
  private readonly wanted = new Vector3()
  private readonly focus = new Vector3()
  private readonly tone = new Color()
  private wall: Wall
  private portrait = false
  private pointedAt = -Infinity
  private clock = 0
  private scrolled = 0
  private time = 0
  private slow = 0
  private ratio: number
  private frames = 0
  interval = ACTIVE_INTERVAL

  constructor(private readonly options: Options) {
    const { canvas, ratio = Math.min(devicePixelRatio, 1.5) } = options
    this.ratio = ratio
    this.renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" })
    this.renderer.toneMapping = NeutralToneMapping
    this.renderer.shadowMap.enabled = true
    this.portrait = canvas.clientHeight > canvas.clientWidth
    this.wall = this.createWall()
    this.compose()
    this.resize()
  }

  private createWall() {
    const wall = new Wall(createLayout(this.portrait), this.palette)
    if (this.options.still) wall.wake()
    return wall
  }

  private compose() {
    const { stage, sun, torch, glint } = this
    const generator = new PMREMGenerator(this.renderer)
    stage.environment = generator.fromScene(new RoomEnvironment(), 0.03).texture
    generator.dispose()
    sun.position.set(-4, 7, 7)
    sun.castShadow = true
    sun.shadow.autoUpdate = false
    sun.shadow.mapSize.setScalar(this.portrait ? 1024 : 2048)
    sun.shadow.radius = 5
    sun.shadow.bias = -0.0006
    sun.shadow.normalBias = 0.02
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 4.5, bottom: -4.5, near: 1, far: 20 })
    torch.position.set(0, 0, 7)
    glint.position.copy(this.wall.lens).setZ(0.95)
    stage.add(this.wall.group, sun, this.sky, torch, torch.target, glint)
  }

  async prepare() {
    await this.renderer.compileAsync(this.stage, this.camera)
  }

  resize() {
    const { clientWidth: width, clientHeight: height } = this.options.canvas
    const portrait = height > width
    if (portrait !== this.portrait) this.rebuild(portrait)
    this.renderer.setPixelRatio(this.ratio)
    this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    this.camera.fov = MathUtils.radToDeg(2 * Math.atan(WALL_HEIGHT / 2 / DISTANCE))
    this.camera.updateProjectionMatrix()
  }

  private rebuild(portrait: boolean) {
    this.portrait = portrait
    this.stage.remove(this.wall.group)
    this.wall = this.createWall()
    this.wall.wake()
    this.stage.add(this.wall.group)
    this.glint.position.copy(this.wall.lens).setZ(0.95)
  }

  point(x: number, y: number) {
    this.pointer.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2)
    this.pointedAt = this.clock
  }

  poke(x: number, y: number) {
    this.point(x, y)
    const { x: wallX, y: wallY } = this.pointOnWall()
    this.wall.poke(wallX, wallY, this.time)
  }

  private pointOnWall() {
    this.raycaster.setFromCamera(this.pointer, this.camera)
    return this.raycaster.ray.intersectPlane(this.surface, this.wanted) ?? this.wanted
  }

  frame(delta: number, progress: readonly Progress[]) {
    this.watchSpeed(delta)
    this.advance(delta, progress)
    this.draw(this.frames++ % 2 === 0)
  }

  advance(delta: number, progress: readonly Progress[]) {
    const step = Math.min(delta, 0.05)
    this.clock += delta * 1000
    if (!director.paused || this.options.still) this.time += Math.min(delta, 0.2)
    const scene = this.blend(progress)
    this.moveTarget(step)
    this.light(scene)
    this.moveCamera(scene)
    this.wall.color.copy(this.tone)
    this.wall.uniforms.uShine.value = scene.shine
    this.wall.uniforms.uDilate.value = scene.shine
    this.wall.update(step, this.target, { ...scene, still: this.options.still || director.paused, time: this.time })
  }

  draw(shadows = true) {
    this.sun.shadow.needsUpdate = shadows
    this.renderer.render(this.stage, this.camera)
  }

  rewind() {
    this.clock = 0
    this.time = 0
    this.pointedAt = -Infinity
    this.target.set(0, 0, 4)
    this.wall.rewind()
  }

  private blend(progress: readonly Progress[]): Scene {
    let current: Scene = scenes.watched
    this.tone.copy(this.palette[current.tone])
    for (const { name, amount } of progress) {
      const next = scenes[name]
      const t = smooth(amount)
      this.tone.lerp(this.palette[next.tone], t)
      current = {
        tone: next.tone,
        day: lerp(current.day, next.day, t),
        open: lerp(current.open, next.open, t),
        lens: lerp(current.lens, next.lens, t),
        shine: lerp(current.shine, next.shine, t),
        zoom: lerp(current.zoom, next.zoom, t),
        glint: lerp(current.glint, next.glint, t),
      }
    }
    return current
  }

  private moveTarget(delta: number) {
    const idle = this.clock - this.pointedAt > IDLE_AFTER && scrollY === this.scrolled
    this.scrolled = scrollY
    this.interval = idle ? IDLE_INTERVAL : ACTIVE_INTERVAL
    const reach = (WALL_HEIGHT / 2) * Math.min(this.camera.aspect, 1)
    if (idle) {
      const beat = Math.floor(this.time / 1.9)
      this.wanted.set(Math.sin(beat * 2.4) * reach, Math.cos(beat * 1.7) * 1.8, 0)
    } else this.pointOnWall()
    const lambda = this.options.still ? 1e6 : 9
    this.target.set(
      damp(this.target.x, this.options.still ? 0 : this.wanted.x, lambda, delta),
      damp(this.target.y, this.options.still ? 0 : this.wanted.y, lambda, delta),
      2.5
    )
  }

  private light({ day, shine, glint }: Scene) {
    const flicker = 0.92 + Math.sin(this.time * 3.1) * 0.05 + Math.sin(this.time * 7.7) * 0.03
    this.sun.intensity = day * 1.95
    this.sky.intensity = day * 0.95
    this.stage.environmentIntensity = 0.08 + day * 0.36
    this.torch.intensity = shine * 130
    this.torch.target.position.set(this.target.x, this.target.y, 0)
    const { uPower, uMark } = this.glint.material.uniforms
    uPower.value = glint ** 4 * flicker * 0.7
    uMark.value = glint ** 4
    this.glint.visible = glint > 0.01
  }

  private moveCamera({ zoom }: Scene) {
    const { camera, wall } = this
    const { clientWidth: width, clientHeight: height } = this.options.canvas
    const near = this.portrait ? 5.6 : 6.2
    this.focus.set(wall.lens.x * zoom, wall.lens.y * zoom, 0)
    camera.position.set(
      this.focus.x + this.target.x * 0.1,
      this.focus.y + this.target.y * 0.08,
      lerp(DISTANCE, near, zoom)
    )
    camera.lookAt(this.focus)
    this.glint.scale.setScalar(this.portrait ? 1.6 : 2.8)
    const lift = this.portrait ? lerp(this.headroom(), 0.2, zoom) * height : 0
    const aside = this.portrait ? 0 : -0.22 * zoom * width
    camera.setViewOffset(width, height, aside, lift, width, height)
  }

  private headroom() {
    const { aspect } = this.camera
    return smoothstep(aspect, 0.47, 0.53) * (1 - smoothstep(aspect, 0.6, 0.7)) * 0.12
  }

  private watchSpeed(delta: number) {
    this.slow = damp(this.slow, delta > this.interval + 0.009 && delta < 0.2 ? 1 : 0, 0.8, delta)
    if (this.slow < 0.85 || this.ratio <= 1) return
    this.slow = 0
    this.ratio = Math.max(1, this.ratio * 0.8)
    this.resize()
  }

  dispose() {
    this.stage.environment?.dispose()
    this.stage.traverse((node) => {
      const { geometry, material } = node as Partial<{ geometry: { dispose(): void }; material: Material }>
      geometry?.dispose()
      material?.dispose()
    })
    this.renderer.dispose()
  }
}
