import * as React from "react"
import { cn } from "../lib/utils"

type EyeProps = React.ComponentProps<"svg"> & { iris?: string; asleep?: boolean; delay?: number }

export function Eye({ className, iris = "fill-tone-light", asleep, delay = 0, ...props }: EyeProps) {
  const ball = React.useId()
  return (
    <svg
      data-eye={asleep ? undefined : ""}
      data-beat={delay}
      data-shut={asleep ? "" : undefined}
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={cn("eye", className)}
      {...props}
    >
      <clipPath id={ball}>
        <circle cx="50" cy="50" r="42" />
      </clipPath>
      <circle cx="50" cy="50" r="50" fill="currentColor" />
      <g clipPath={`url(#${ball})`}>
        <circle cx="50" cy="50" r="43" className="fill-background" />
        <g className="eye-gaze">
          <circle cx="50" cy="50" r="27" className={iris} />
          <circle cx="50" cy="50" r="17" className="fill-tone-dark" />
          <circle cx="42" cy="41" r="7" className="fill-background" />
        </g>
        <g className="eye-lid">
          <path d="M0 -10h100v104h-100z" fill="currentColor" />
          <path d="M14 56q36 22 72 0" fill="none" stroke="var(--crease, var(--background))" strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}
