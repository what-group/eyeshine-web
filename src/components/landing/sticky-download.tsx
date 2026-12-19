"use client"

import * as React from "react"

export function StickyDownload({ children }: { children: React.ReactNode }) {
  const [shown, setShown] = React.useState(false)

  React.useEffect(() => {
    const covered = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) =>
        isIntersecting ? covered.add(target) : covered.delete(target)
      )
      setShown(covered.size === 0)
    })
    document.querySelectorAll("[data-has-download]").forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div
      inert={!shown}
      data-shown={shown || undefined}
      className="fixed inset-x-0 bottom-0 z-20 translate-y-[calc(100%+0.5rem)] px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out data-shown:translate-y-0 motion-reduce:transition-none md:hidden"
    >
      {children}
    </div>
  )
}
