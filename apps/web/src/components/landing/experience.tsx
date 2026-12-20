"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { linkPan } from "@/lib/pan"
import { director, setPaused } from "@eyeshine/ui/scene/director"
import type { SceneName } from "@eyeshine/ui/scene/moods"

gsap.registerPlugin(ScrollTrigger)

type Cleanup = () => void

const GAZE_REACH = 12

function isPanning() {
  const box = document.querySelector("[data-pan]")?.getBoundingClientRect()
  return Boolean(box && box.top <= 1 && box.bottom >= innerHeight - 1)
}

function startSmoothScroll(): Cleanup {
  const lenis = new Lenis({
    anchors: true,
    lerp: 0.12,
    virtualScroll: (gesture) => {
      const sideways = Math.abs(gesture.deltaX) > Math.abs(gesture.deltaY)
      if (sideways && isPanning()) gesture.deltaY = gesture.deltaX
      return !sideways || isPanning()
    },
  })
  const tick = (time: number) => lenis.raf(time * 1000)
  lenis.on("scroll", ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  const section = document.querySelector<HTMLElement>("[data-pan]")
  const unlink = section ? linkPan(lenis, section) : undefined
  return () => {
    unlink?.()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}

function scrub(element: HTMLElement, to: gsap.TweenVars, range: ScrollTrigger.Vars) {
  gsap.to(element, { ease: "none", ...to, scrollTrigger: { trigger: element, scrub: true, ...range } })
}

function animateSections(): Cleanup {
  const context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((element) => {
      gsap.from(element, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 92%" },
      })
    })
    gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card, index, cards) => {
      const next = cards[index + 1]
      if (next) scrub(card, { scale: 0.92, rotate: index % 2 ? 1.6 : -1.6 }, { trigger: next, start: "top bottom", end: "top top" })
    })
    gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((element) => {
      gsap.from(element, {
        rotate: Number(element.dataset.tilt),
        y: 90,
        ease: "none",
        scrollTrigger: { trigger: element, start: "top bottom", end: "center center", scrub: 0.5 },
      })
    })
    const footer = document.querySelector<HTMLElement>("[data-footer]")
    if (footer) {
      gsap.to("[data-wall]", {
        y: () => 48 - footer.offsetHeight,
        ease: "none",
        scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      })
    }
    const plug = document.querySelector<HTMLElement>("[data-plug]")
    const card = plug?.closest<HTMLElement>("[data-card]")
    if (plug && card) {
      const eye = plug.querySelector("[data-plug-eye]")
      gsap.to(plug, {
        x: 26,
        y: 58,
        rotate: 16,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: card,
          start: "top 25%",
          end: "top top-=30%",
          scrub: 0.4,
          onUpdate: ({ progress }) => eye?.toggleAttribute("data-shut", progress > 0.55),
        },
      })
    }
  })
  return () => context.revert()
}

type Gaze = { x: number; y: number; beat: number }

function isBlinking(time: number, beat: number) {
  return (time + beat * 1.9) % (3.8 + (beat % 2.7)) < 0.13
}

function animateGaze(): Cleanup {
  const awake = new Map<SVGElement, Gaze>()
  const pointer = { x: innerWidth / 2, y: innerHeight * 0.4, at: -Infinity }
  let drawn = 0
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const eye = target as SVGElement
        eye.toggleAttribute("data-shut", !isIntersecting)
        if (isIntersecting) awake.set(eye, { x: 0, y: 0, beat: Number(eye.dataset.beat) })
        else awake.delete(eye)
      }),
    { rootMargin: "0px 0px -14% 0px" }
  )
  document.querySelectorAll<SVGElement>("[data-eye]").forEach((eye) => observer.observe(eye))
  const onPoint = ({ clientX, clientY }: PointerEvent) =>
    Object.assign(pointer, { x: clientX, y: clientY, at: performance.now() })
  const look = (time: number) => {
    if (director.paused || time - drawn < 1 / 31) return
    drawn = time
    const beat = Math.floor(time / 1.9)
    const idle = performance.now() - pointer.at > 3000
    const x = idle ? innerWidth * (0.5 + Math.sin(beat * 2.4) * 0.6) : pointer.x
    const y = idle ? innerHeight * (0.5 + Math.cos(beat * 1.7) * 0.5) : pointer.y
    const boxes = [...awake].map(([eye, gaze]) => ({ eye, gaze, box: eye.getBoundingClientRect() }))
    boxes.forEach(({ eye, gaze, box }) => {
      const dx = x - box.x - box.width / 2
      const dy = y - box.y - box.height / 2
      const distance = Math.hypot(dx, dy) || 1
      const reach = (GAZE_REACH * Math.min(1, distance / (box.width * 1.4))) / distance
      const stepX = (dx * reach - gaze.x) * 0.3
      const stepY = (dy * reach - gaze.y) * 0.3
      eye.toggleAttribute("data-blink", isBlinking(time, gaze.beat))
      if (Math.abs(stepX) + Math.abs(stepY) < 0.06) return
      gaze.x += stepX
      gaze.y += stepY
      eye.style.setProperty("--gaze-x", `${gaze.x.toFixed(1)}px`)
      eye.style.setProperty("--gaze-y", `${gaze.y.toFixed(1)}px`)
    })
  }
  addEventListener("pointermove", onPoint, { passive: true })
  addEventListener("pointerdown", onPoint, { passive: true })
  gsap.ticker.add(look)
  return () => {
    observer.disconnect()
    gsap.ticker.remove(look)
    removeEventListener("pointermove", onPoint)
    removeEventListener("pointerdown", onPoint)
  }
}

function watchLoops(): Cleanup {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => target.toggleAttribute("data-live", isIntersecting))
  )
  document.querySelectorAll("[data-loop]").forEach((loop) => observer.observe(loop))
  return () => observer.disconnect()
}

function trackScenes(still: boolean) {
  const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]").map((element) => ({
    name: element.dataset.scene as SceneName,
    trigger: ScrollTrigger.create({ trigger: element, start: "top bottom", end: "top top" }),
  }))
  const read = () =>
    scenes.map(({ name, trigger }) => ({
      name,
      amount: still ? Math.round(trigger.progress) : trigger.progress,
    }))
  return { read, stop: () => scenes.forEach(({ trigger }) => trigger.kill()) }
}

function watchStages(onChange: (visible: boolean) => void): Cleanup {
  const visible = new Set<Element>()
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) =>
      isIntersecting ? visible.add(target) : visible.delete(target)
    )
    onChange(visible.size > 0)
  })
  document.querySelectorAll("[data-stage]").forEach((stage) => observer.observe(stage))
  return () => observer.disconnect()
}

async function startWall(canvas: HTMLCanvasElement, still: boolean, signal: AbortSignal) {
  const { Engine } = await import("@eyeshine/ui/scene/engine")
  if (signal.aborted) return
  const engine = new Engine({ canvas, still })
  await engine.prepare()
  if (signal.aborted) return engine.dispose()
  const scenes = trackScenes(still)
  let visible = true
  let drawn = 0
  const tick = (time: number) => {
    const elapsed = time - drawn
    if (!visible || elapsed < engine.interval) return
    drawn = time
    engine.frame(Math.min(elapsed, 1), scenes.read())
  }
  const point = ({ clientX, clientY }: PointerEvent) => engine.point(clientX, clientY)
  const poke = ({ clientX, clientY }: PointerEvent) => engine.poke(clientX, clientY)
  const resize = new ResizeObserver(() => engine.resize())
  const stopStages = watchStages((next) => (visible = next))
  resize.observe(canvas)
  addEventListener("pointermove", point, { passive: true })
  addEventListener("pointerdown", poke, { passive: true })
  gsap.ticker.add(tick)
  canvas.dataset.ready = "true"
  signal.addEventListener("abort", () => {
    gsap.ticker.remove(tick)
    removeEventListener("pointermove", point)
    removeEventListener("pointerdown", poke)
    stopStages()
    scenes.stop()
    resize.disconnect()
    engine.dispose()
  })
}

export function Experience() {
  const canvas = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const controller = new AbortController()
    ScrollTrigger.config({ ignoreMobileResize: true })
    setPaused(still)
    const cleanups = still ? [] : [startSmoothScroll(), animateSections(), animateGaze(), watchLoops()]
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    if (canvas.current) startWall(canvas.current, still, controller.signal).catch(console.warn)
    return () => {
      controller.abort()
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return (
    <div data-wall aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 h-lvh bg-tone-alarm">
      <canvas ref={canvas} className="size-full opacity-0 transition-opacity duration-500 data-ready:opacity-100" />
    </div>
  )
}
