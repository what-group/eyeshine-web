import { cn } from "@eyeshine/ui/lib/utils"
import { CameraScreen, FoundScreen, ListenScreen, PlacesScreen, ScanScreen, UnplugScreen } from "@eyeshine/ui/brand/app-screens"
import { Headline } from "@eyeshine/ui/brand/headline"
import { PanArrows } from "./pan-arrows"

const screens = [
  { screen: ScanScreen, caption: "Bags down. Tap Scan.", tone: "bg-tone-alarm", tilt: -7 },
  { screen: ListenScreen, caption: "25 seconds. Go find the AC remote.", tone: "bg-tone-light", tilt: 6 },
  { screen: CameraScreen, caption: "Shine a light. See who winks.", tone: "bg-tone-calm", tilt: -5 },
  { screen: UnplugScreen, caption: "“I’m just a clock.” Let’s check.", tone: "bg-tone-signal", tilt: 8 },
  { screen: PlacesScreen, caption: "Nobody suspects the plant. Look anyway.", tone: "bg-iris-leaf", tilt: -6 },
  { screen: FoundScreen, caption: "Found one? Help is one tap away.", tone: "bg-tone-light", tilt: 5 },
]

export function Screens() {
  return (
    <section className="relative z-10 bg-background pt-24 pb-24 md:pt-40 md:pb-32">
      <div className="gutter">
        <Headline text="Look how simple" iris="fill-tone-signal" className="text-[clamp(3.6rem,17.6vw,6rem)] md:max-w-none md:text-[clamp(5rem,9.4vw,10rem)]" />
        <p className="mt-5 max-w-[36ch] text-lg leading-snug font-medium md:text-xl">
          Open it and tap Scan. That’s the whole tutorial.
        </p>
      </div>
      <div data-pan className="group/pan max-md:-mt-14 md:mt-8 data-linked:h-[calc(100svh+var(--pan))]">
        <div className="flex flex-col justify-center gap-5 overflow-x-auto scrollbar-none select-none group-data-linked/pan:sticky group-data-linked/pan:top-0 group-data-linked/pan:h-svh group-data-linked/pan:touch-pan-y group-data-linked/pan:cursor-grab group-data-linked/pan:overflow-hidden group-data-linked/pan:pt-20 group-data-linked/pan:active:cursor-grabbing max-md:group-data-linked/pan:pb-24">
          <ul data-pan-track aria-label="App screens" className="gutter flex w-max gap-3 md:gap-5">
            {screens.map(({ screen: Screen, caption, tone, tilt }) => (
              <li
                key={caption}
                className={cn("flex h-[min(35rem,100svh-12rem)] w-[80vw] max-w-[21rem] shrink-0 flex-col overflow-hidden rounded-[2.5rem] md:h-[min(42rem,100svh-12.5rem)] md:w-[27rem] md:max-w-none", tone)}
              >
                <p className="display px-6 pt-7 text-[1.9rem] leading-none md:px-8 md:pt-9 md:text-[2.4rem]">{caption}</p>
                <div data-tilt={tilt} className="mx-auto mt-6 w-[78%] shrink-0">
                  <Screen />
                </div>
              </li>
            ))}
          </ul>
          <PanArrows className="gutter hidden gap-2 md:group-data-linked/pan:flex" />
        </div>
      </div>
    </section>
  )
}
