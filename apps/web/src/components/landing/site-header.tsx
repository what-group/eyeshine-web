import Image from "next/image"
import logo from "@/app/icon.svg"
import { links } from "@eyeshine/ui/lib/links"
import { BrandIcon } from "@eyeshine/ui/brand/brand-icon"
import { MotionButton } from "./motion-button"

const pages = [
  { href: "#checks", label: "How it looks" },
  { href: "#places", label: "Where to look" },
  { href: "#found", label: "Found one?" },
]

export function SiteHeader() {
  return (
    <header className="gutter fixed inset-x-0 top-0 z-30 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <div className="flex h-15 items-center justify-between rounded-full bg-background ps-2.5 pe-2 ring-3 ring-foreground">
        <a href="#top" className="flex items-center gap-2.5 no-underline">
          <Image src={logo} alt="" width={42} height={42} loading="eager" />
          <span className="display pb-0.5 text-2xl">Eyeshine</span>
        </a>
        <nav aria-label="Main" className="hidden items-center md:flex">
          {pages.map(({ href, label }) => (
            <a key={label} href={href} className="inline-flex h-11 items-center rounded-full px-4 font-semibold no-underline hover:bg-muted">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center">
          <MotionButton />
          <a href={links.source} aria-label="Eyeshine on GitHub" className="grid size-11 place-items-center rounded-full hover:bg-muted">
            <BrandIcon name="github" className="size-6" />
          </a>
        </div>
      </div>
    </header>
  )
}
