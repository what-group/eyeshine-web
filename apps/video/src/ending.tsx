import { BrandIcon } from "@eyeshine/ui/brand/brand-icon"
import { Headline } from "@eyeshine/ui/brand/headline"
import { Logo } from "@eyeshine/ui/brand/logo"
import { QrCode } from "@eyeshine/ui/brand/qr-code"
import { buttonVariants } from "@eyeshine/ui/components/button"
import { links } from "@eyeshine/ui/lib/links"
import { cn } from "@eyeshine/ui/lib/utils"
import { AbsoluteFill, useCurrentFrame } from "remotion"
import { fade, pop } from "./motion"
import { FPS } from "./timeline"
import { Wall, type ProgressAt } from "./wall"

const LIGHTS = 0.7

const lightsUp: ProgressAt = (frame) => [
  { name: "dark", amount: 1 },
  { name: "back", amount: fade(frame / FPS, LIGHTS, 0.5) },
]

function Rise({ at, className, children }: { at: number; className?: string; children: React.ReactNode }) {
  const shown = pop(useCurrentFrame() / FPS, at)
  return (
    <div className={className} style={{ translate: `0 ${(1 - shown) * 70}px`, opacity: Math.min(1, shown * 1.6) }}>
      {children}
    </div>
  )
}

export function Ending() {
  return (
    <AbsoluteFill className="bg-tone-dark">
      <Wall progressAt={lightsUp} />
      <AbsoluteFill className="justify-center ps-30">
        <Rise at={LIGHTS + 0.2}>
          <Headline as="p" text="Look back" iris="fill-tone-alarm" className="max-w-[5ch] text-[16rem]" />
        </Rise>
        <Rise at={LIGHTS + 0.7} className="mt-8 flex items-center gap-5">
          <Logo className="size-20" />
          <span className="display text-6xl">Eyeshine</span>
        </Rise>
        <Rise at={LIGHTS + 0.9}>
          <p className="mt-5 text-4xl font-medium">Free and open source, for Android 12 and newer</p>
        </Rise>
        <Rise at={LIGHTS + 1.1} className="mt-10 flex items-center gap-8">
          <span className={cn(buttonVariants({ size: "xl" }), "h-28 gap-5 px-12 text-4xl [&_svg]:size-11!")}>
            <BrandIcon name="android" />
            Download for Android
          </span>
          <QrCode value={links.latest} label="QR code for the latest Eyeshine release" className="size-44 rounded-4xl bg-background p-5" />
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
