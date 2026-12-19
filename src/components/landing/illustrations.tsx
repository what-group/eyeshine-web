import { Eye } from "./eye"

const frame = "h-full w-full overflow-visible"

export function ListenArt() {
  return (
    <svg data-loop viewBox="0 0 400 400" aria-hidden="true" className={frame}>
      {[0, 1, 2, 3].map((index) => (
        <circle
          key={index}
          cx="200"
          cy="200"
          r={250}
          fill="none"
          stroke="currentColor"
          strokeWidth="20"
          className="ripple"
          style={{ "--ripple-delay": `${index * -0.75}s`, scale: 0.4 + index * 0.18 } as React.CSSProperties}
        />
      ))}
      <Eye x="110" y="110" width="180" height="180" iris="fill-tone-alarm" delay={2} />
    </svg>
  )
}

export function ShineArt() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={frame}>
      <path d="M-90 560 L110 130 L290 310 Z" className="fill-background" />
      <circle cx="200" cy="210" r="168" fill="none" strokeWidth="16" className="stroke-tone-alarm" />
      <Eye x="80" y="90" width="240" height="240" iris="fill-tone-signal" delay={3} />
      <path
        d="M286 18 q9 88 98 98 q-89 10 -98 98 q-9 -88 -98 -98 q89 -10 98 -98z"
        className="fill-background stroke-tone-dark"
        strokeWidth="14"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DarkArt() {
  const lamps = Array.from({ length: 10 }, (_, index) => (index / 10) * Math.PI * 2)
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={frame}>
      {lamps.map((angle, index) => (
        <circle
          key={angle}
          cx={(200 + Math.cos(angle) * 158).toFixed(1)}
          cy={(200 + Math.sin(angle) * 158).toFixed(1)}
          r="25"
          className={index % 2 ? "fill-tone-calm" : "fill-tone-alarm"}
        />
      ))}
      <Eye x="92" y="92" width="216" height="216" iris="fill-tone-calm" delay={1} />
    </svg>
  )
}

export function UnplugArt() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={frame}>
      <rect x="60" y="-10" width="280" height="210" rx="44" className="fill-background" stroke="currentColor" strokeWidth="14" />
      <circle cx="200" cy="44" r="17" fill="currentColor" />
      <circle cx="158" cy="112" r="17" fill="currentColor" />
      <circle cx="242" cy="112" r="17" fill="currentColor" />
      <g data-plug>
        <path d="M200 330 C200 392 270 366 460 340" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
        <rect x="150" y="60" width="16" height="70" rx="8" fill="currentColor" />
        <rect x="234" y="60" width="16" height="70" rx="8" fill="currentColor" />
        <rect x="100" y="112" width="200" height="222" rx="52" className="fill-tone-alarm" stroke="currentColor" strokeWidth="14" />
        <g data-plug-eye className="eye">
          <Eye x="132" y="148" width="136" height="136" iris="fill-tone-light" delay={4} />
        </g>
      </g>
    </svg>
  )
}
