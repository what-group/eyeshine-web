"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { Button } from "@eyeshine/ui/components/button"
import { getPan, getServerPan, subscribeToPan } from "@/lib/pan"

export function PanArrows({ className }: { className?: string }) {
  const { index, last, step } = React.useSyncExternalStore(subscribeToPan, getPan, getServerPan)
  return (
    <div className={className}>
      <Button size="xl" className="w-14 px-0" aria-label="Previous screen" disabled={index === 0} focusableWhenDisabled onClick={() => step(-1)}>
        <ArrowLeftIcon strokeWidth={3} aria-hidden="true" className="rtl:-scale-x-100" />
      </Button>
      <Button size="xl" className="w-14 px-0" aria-label="Next screen" disabled={index === last} focusableWhenDisabled onClick={() => step(1)}>
        <ArrowRightIcon strokeWidth={3} aria-hidden="true" className="rtl:-scale-x-100" />
      </Button>
    </div>
  )
}
