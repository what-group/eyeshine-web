import { DownloadLink } from "./download-link"
import { Headline } from "@eyeshine/ui/brand/headline"

export function Hero() {
  return (
    <section data-stage id="top" className="relative flex min-h-svh items-end md:landscape:items-center">
      <div className="gutter w-full pb-[max(1.5rem,env(safe-area-inset-bottom))] md:portrait:pb-12 md:landscape:pb-0">
        <Headline
          as="h1"
          text="Is this room looking at you?"
          className="max-w-[9ch] leading-none text-[clamp(3.4rem,17.6vw,5.4rem)] md:text-[clamp(5rem,8.6vw,9rem)]"
        />
        <p className="mt-4 max-w-[34ch] text-lg leading-snug font-medium md:mt-6 md:text-xl">
          Reached? Look around once before you unpack. Eyeshine helps you look for hidden cameras, trackers and microphones with just your phone.
        </p>
        <div data-has-download className="mt-6 flex md:mt-8">
          <DownloadLink className="w-full md:w-auto" />
        </div>
      </div>
    </section>
  )
}
