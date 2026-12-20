import * as React from "react"

export function Logo({ className }: { className?: string }) {
  const ball = React.useId()
  return (
    <svg viewBox="0 0 128 128" aria-hidden="true" className={className}>
      <clipPath id={ball}>
        <circle cx="64" cy="66" r="43" />
      </clipPath>
      <rect width="128" height="128" rx="38" className="fill-tone-alarm" />
      <circle cx="64" cy="66" r="50" className="fill-tone-dark" />
      <g clipPath={`url(#${ball})`}>
        <circle cx="64" cy="66" r="43" className="fill-background" />
        <circle cx="68" cy="72" r="28" className="fill-tone-light" />
        <circle cx="68" cy="72" r="18" className="fill-tone-dark" />
        <path d="M14 18h100v28q-50 16-100 0z" className="fill-tone-alarm" />
        <path d="M14 46q50 16 100 0" fill="none" strokeWidth="8" className="stroke-tone-dark" />
      </g>
      <path d="M76 52q2.2 10.8 13 13q-10.8 2.2-13 13q-2.2-10.8-13-13q10.8-2.2 13-13z" className="fill-background" />
    </svg>
  )
}
