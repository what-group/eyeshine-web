import { gsap } from "gsap"
import { Observer } from "gsap/Observer"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type Lenis from "lenis"

gsap.registerPlugin(Observer, ScrollTrigger)

type Pan = { index: number; last: number; step: (by: number) => void }

const still: Pan = { index: 0, last: 1, step: () => {} }

let pan = still

const listeners = new Set<() => void>()

export const getPan = () => pan
export const getServerPan = () => still

export function subscribeToPan(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

function update(change: Partial<Pan>) {
  pan = { ...pan, ...change }
  listeners.forEach((listener) => listener())
}

export function linkPan(lenis: Lenis, section: HTMLElement) {
  const track = section.querySelector<HTMLElement>("[data-pan-track]")
  if (!track) return () => {}
  let distance = 0
  let stops: number[] = []

  const measure = () => {
    const cards = [...track.children] as HTMLElement[]
    distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth)
    stops = cards.map((card) => Math.min(distance, Math.abs(card.offsetLeft - cards[0].offsetLeft)))
    stops = stops.filter((stop, index) => index === 0 || stop > stops[index - 1])
    section.style.setProperty("--pan", `${distance}px`)
  }
  const nearest = (x: number) =>
    stops.reduce((best, stop, index) => (Math.abs(stop - x) < Math.abs(stops[best] - x) ? index : best), 0)

  section.dataset.linked = ""
  measure()
  const rtl = getComputedStyle(track).direction === "rtl" ? -1 : 1
  const tween = gsap.to(track, {
    x: () => -distance * rtl,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: ({ progress }) => {
        const index = nearest(progress * distance)
        if (index !== pan.index) update({ index })
      },
    },
  })
  const trigger = tween.scrollTrigger
  const top = () => trigger?.start ?? 0
  const offset = () => window.scrollY - top()
  const goTo = (index: number) => lenis.scrollTo(top() + stops[gsap.utils.clamp(0, stops.length - 1, index)], { lerp: 0.11 })

  const drag = Observer.create({
    target: section,
    type: "touch,pointer",
    lockAxis: true,
    dragMinimum: 6,
    onChangeX: ({ deltaX, isDragging }) => {
      if (isDragging) lenis.scrollTo(window.scrollY - deltaX * rtl, { immediate: true })
    },
    onDragEnd: ({ axis, velocityX }) => {
      if (axis !== "x") return
      const landing = nearest(offset() - velocityX * 0.22 * rtl)
      requestAnimationFrame(() => goTo(landing))
    },
  })
  ScrollTrigger.addEventListener("refreshInit", measure)
  update({ index: 0, last: stops.length - 1, step: (by) => goTo(nearest(offset()) + by) })

  return () => {
    ScrollTrigger.removeEventListener("refreshInit", measure)
    drag.kill()
    trigger?.kill()
    tween.revert()
    delete section.dataset.linked
    update(still)
  }
}
