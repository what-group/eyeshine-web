import { getRelease } from "@/lib/release"
import { links } from "@eyeshine/ui/lib/links"
import { DownloadLink } from "./download-link"
import { Headline } from "@eyeshine/ui/brand/headline"
import { QrCode } from "@eyeshine/ui/brand/qr-code"

export async function Download() {
  const { details } = await getRelease()
  return (
    <section data-stage id="download" className="relative">
      <div className="relative flex min-h-[115svh] items-end pb-10 md:landscape:items-center md:landscape:pb-0">
        <div className="gutter w-full">
          <Headline text="Look back." iris="fill-tone-alarm" className="text-[clamp(4.4rem,23vw,7.4rem)] md:max-w-[5ch] md:text-[clamp(6rem,12vw,13rem)]" />
          <p className="mt-4 max-w-[40ch] text-lg leading-snug font-medium md:mt-6 md:text-xl">
            Install it before the trip, not in the hotel lift. Free and open source, for Android 12 and newer. It comes from GitHub, so Android will ask you to allow it.
          </p>
          <div className="mt-7 flex items-center gap-8 md:mt-9">
            <div data-has-download className="w-full md:w-auto">
              <DownloadLink className="w-full md:w-auto" />
              {details && <p className="mt-3 text-center font-semibold">{details}</p>}
            </div>
            <figure className="hidden items-center gap-4 md:flex">
              <QrCode value={links.latest} label="QR code for the latest Eyeshine release" className="size-28 rounded-2xl bg-background p-3" />
              <figcaption className="max-w-[12ch] leading-snug font-semibold">Scan to open it on your phone</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
