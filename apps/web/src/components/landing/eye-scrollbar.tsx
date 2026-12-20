"use client"

import * as React from "react"
import { Eye } from "@eyeshine/ui/brand/eye"

const scrollable = () => document.documentElement.scrollHeight - innerHeight

export function EyeScrollbar() {
  const track = React.useRef<HTMLDivElement>(null)
  const thumb = React.useRef<HTMLDivElement>(null)
  const grip = React.useRef(0)

  React.useEffect(() => {
    let frame = 0
    const place = () => {
      frame = 0
      if (!track.current || !thumb.current) return
      const room = track.current.clientHeight - thumb.current.offsetHeight
      const progress = scrollable() > 0 ? scrollY / scrollable() : 0
      thumb.current.style.translate = `0 ${(room * progress).toFixed(1)}px`
    }
    const queue = () => {
      frame ||= requestAnimationFrame(place)
    }
    const resize = new ResizeObserver(queue)
    resize.observe(document.body)
    document.addEventListener("scroll", queue, { passive: true })
    place()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      document.removeEventListener("scroll", queue)
    }
  }, [])

  const scrollTo = (pointerY: number) => {
    if (!track.current || !thumb.current) return
    const room = track.current.clientHeight - thumb.current.offsetHeight
    const top = pointerY - track.current.getBoundingClientRect().top - grip.current
    window.scrollTo({ top: (top / room) * scrollable(), behavior: "instant" })
  }

  const grab = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !thumb.current) return
    event.preventDefault()
    const box = thumb.current.getBoundingClientRect()
    const inside = event.clientY >= box.top && event.clientY <= box.bottom
    grip.current = inside ? event.clientY - box.top : box.height / 2
    event.currentTarget.setPointerCapture(event.pointerId)
    if (!inside) scrollTo(event.clientY)
  }

  const drag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) scrollTo(event.clientY)
  }

  return (
    <div
      ref={track}
      aria-hidden="true"
      onPointerDown={grab}
      onPointerMove={drag}
      className="eye-scrollbar group fixed inset-y-2 end-1 z-40 w-8 touch-none rounded-full transition-colors duration-150 hover:bg-tone-dark/15 active:bg-tone-dark/15"
    >
      <div
        ref={thumb}
        className="grid h-16 w-8 cursor-grab place-items-center rounded-full bg-tone-dark text-tone-dark ring-2 ring-background group-active:cursor-grabbing"
      >
        <Eye
          className="size-8"
          iris="fill-tone-light"
          delay={2.2}
        />
      </div>
    </div>
  )
}
