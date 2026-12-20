import { cn } from "@eyeshine/ui/lib/utils"
import { Headline } from "@eyeshine/ui/brand/headline"
import { DarkArt, ListenArt, ShineArt, UnplugArt } from "@eyeshine/ui/brand/illustrations"

const checks = [
  {
    title: "Who’s here?",
    art: ListenArt,
    tone: "bg-tone-signal",
    body: "Scan for gadgets that look like cameras, trackers or microphones. Step outside, and the ones in your room get weaker.",
  },
  {
    title: "Say cheese",
    art: ShineArt,
    tone: "bg-tone-light",
    body: "Turn slowly with the torch on. A lens facing you can sparkle back, and Eyeshine puts a ring on it. An AI on your phone also points out places cameras hide, such as chargers, clocks and mirrors. Tap PRO to set brightness, focus and zoom yourself.",
  },
  {
    title: "Lights off",
    art: DarkArt,
    tone: "bg-tone-dark text-background [--crease:var(--foreground)]",
    body: "Some cameras see in the dark using a light you can’t. Your phone’s camera often can, so let it look. If the room is still too bright, it says so and hands back to the torch.",
  },
  {
    title: "Power cut",
    art: UnplugArt,
    tone: "bg-tone-calm",
    body: "Switch one thing off at the wall, then on again. If a signal goes and comes back with it, that charger may be doing more than charging.",
  },
]

export function Checks() {
  return (
    <section id="checks" className="relative z-10 rounded-t-[2.5rem] bg-background">
      <div className="gutter pt-24 pb-14 md:pt-36 md:pb-20">
        <Headline
          text="Four ways to look"
          iris="fill-tone-alarm"
          className="max-w-[8ch] text-[clamp(3.6rem,19vw,6rem)] md:max-w-none md:text-[clamp(5rem,10.4vw,11rem)]"
        />
        <p data-rise className="mt-5 max-w-[36ch] text-lg leading-snug font-medium md:text-xl">
          And one to listen. Some gadgets hum too high for you to hear. Your phone can often catch them at it.
        </p>
      </div>
      {checks.map(({ title, body, tone, art: Art }) => (
        <article
          key={title}
          data-card
          className={cn("gutter sticky top-0 flex h-svh flex-col overflow-hidden rounded-[2.5rem] md:grid md:grid-cols-2 md:items-center", tone)}
        >
          <div className="mx-auto min-h-0 w-full max-w-[22rem] flex-1 px-2 pt-28 pb-6 md:order-last md:h-[68svh] md:max-w-[34rem] md:p-0">
            <Art />
          </div>
          <div className="relative pb-28 md:pb-0">
            <h3 className="display -ms-[0.03em] text-[clamp(3.4rem,17.4vw,5.6rem)] md:text-[clamp(4.6rem,7.6vw,8.4rem)]">{title}</h3>
            <p className="mt-3 max-w-[34ch] text-lg leading-snug font-medium md:mt-6 md:text-xl">{body}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
