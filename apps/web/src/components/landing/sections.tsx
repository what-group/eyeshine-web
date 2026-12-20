import { CameraIcon, CheckIcon, DoorOpenIcon, HandIcon, PhoneIcon, XIcon, type LucideIcon } from "lucide-react"
import { links } from "@eyeshine/ui/lib/links"
import { cn } from "@eyeshine/ui/lib/utils"
import { Headline } from "@eyeshine/ui/brand/headline"
import { Places } from "./places"

const findable = [
  "Cheap Wi-Fi cameras that make their own hotspot",
  "Cameras on the Wi-Fi you joined",
  "Cameras with night-vision lights",
  "Lenses you can see that shine back at a light",
  "Gadgets that hide a battery, magnet or power use",
  "Bluetooth trackers such as AirTags, SmartTags and Tiles",
  "Wireless microphones and smart speakers that send a signal",
  "High-pitched beacons your phone’s microphone can hear",
]

const missable = [
  "Wired cameras with no lights, if you can’t see the lens",
  "Cameras on a Wi-Fi you haven’t joined",
  "“No-glow” night vision, which phone cameras barely see",
  "Bugs that use a SIM card, and recorders that only store sound",
  "GPS trackers that report over the mobile network",
]

const habits = ["Results stay on your phone", "The AI runs there too", "The sound check doesn’t record", "You choose what to share"]

const outgoing = [
  { who: "Google", what: "Only if you turn on Gemini Nano, the AI built into some phones. Google then gets usage data, such as your phone model, app version and errors. It says it doesn’t get what the AI reads or writes." },
  { who: "GitHub", what: "The app asks it for a new version once a day. You can turn that off." },
  { who: "Hugging Face", what: "Only if you download the extra AI model, which is offered on phones with 6 GB of memory. After that, it works without the internet." },
  { who: "Your phone’s own services", what: "Finding your location and reading aloud can use the internet, depending on your phone." },
  { who: "The room’s Wi-Fi", what: "A scan asks the devices on it to say hello. Whoever runs the Wi-Fi could notice." },
]

const steps: { text: string; icon: LucideIcon }[] = [
  { text: "Don’t touch, move or unplug it. It’s evidence.", icon: HandIcon },
  { text: "Take a photo of it and where it is.", icon: CameraIcon },
  { text: "If you feel unsafe, leave and tell someone you trust.", icon: DoorOpenIcon },
]

const helplines = [
  { number: "112", name: "Emergency" },
  { number: "181", name: "Women Helpline" },
  { number: "1930", name: "Cyber Crime" },
]

export function PlacesSection() {
  return (
    <section id="places" className="relative z-10 bg-background">
      <div className="rounded-t-[2.5rem] bg-tone-light py-24 md:py-40">
        <div className="gutter">
          <Headline text="Good places to look" iris="fill-tone-alarm" className="max-w-[8ch] text-[clamp(3.6rem,18.4vw,6rem)] md:max-w-none md:text-[clamp(5rem,9.4vw,10rem)]" />
          <p className="mt-5 max-w-[34ch] text-lg leading-snug font-medium md:text-xl">
            Everything in this room is looking at you. Tap each one to shut its eye.
          </p>
          <div data-has-download className="mt-8 max-md:-mx-2 md:mt-14">
            <Places />
          </div>
        </div>
      </div>
    </section>
  )
}

function Signs({ title, items, icon: Icon, className }: { title: string; items: string[]; icon: LucideIcon; className: string }) {
  return (
    <div data-rise className={cn("rounded-[2.5rem] p-6 pt-7 md:p-12", className)}>
      <h3 className="display text-[2.2rem] md:text-5xl">{title}</h3>
      <ul className="mt-5 flex flex-col gap-4 md:mt-8">
        {items.map((item) => (
          <li key={item} className="flex gap-3.5 text-lg leading-snug font-medium md:text-xl">
            <Icon aria-hidden="true" strokeWidth={3.5} className="mt-0.5 size-6 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Limits() {
  return (
    <section id="limits" className="relative z-10 bg-tone-light">
      <div className="rounded-t-[2.5rem] bg-tone-signal pt-24 pb-28 md:pt-40 md:pb-44">
        <div className="gutter">
          <Headline text="It isn’t foolproof" iris="fill-tone-light" className="max-w-[9ch] text-[clamp(3rem,15.4vw,5.6rem)] md:max-w-none md:text-[clamp(5rem,9.8vw,10.4rem)]" />
          <p data-rise className="mt-5 max-w-[38ch] text-lg leading-snug font-medium md:text-2xl">
            Nothing is. So Eyeshine will never tell you a room is safe. It tells you where to look, and then you look too.
          </p>
          <div className="mt-10 grid gap-3 max-md:-mx-2 md:mt-20 md:grid-cols-[1.2fr_1fr] md:gap-5">
            <Signs title="It can find" items={findable} icon={CheckIcon} className="bg-background" />
            <Signs title="It can miss" items={missable} icon={XIcon} className="bg-tone-dark text-background" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Habits({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {habits.map((habit) => (
        <li key={habit} className="display px-6 text-[2.6rem] whitespace-nowrap md:px-10 md:text-7xl">
          {habit}
        </li>
      ))}
    </ul>
  )
}

export function Privacy() {
  return (
    <section className="relative z-10 bg-tone-signal">
      <div className="overflow-hidden rounded-t-[2.5rem] bg-iris-leaf pt-24 pb-28 md:pt-40 md:pb-44">
        <div className="gutter">
          <Headline text="Who else gets a look?" iris="fill-tone-light" className="max-w-[9ch] text-[clamp(3.1rem,15.6vw,5.4rem)] md:max-w-none md:text-[clamp(4.6rem,8.2vw,9rem)]" />
          <p data-rise className="mt-5 max-w-[42ch] text-lg leading-snug font-medium md:text-2xl">
            Your photos and results stay on your phone until you share them. But a few other things do go out, and you should know before you install it.
          </p>
          <dl className="mt-10 grid gap-3 max-md:-mx-2 md:mt-16 md:grid-cols-6 md:gap-5">
            {outgoing.map(({ who, what }) => (
              <div key={who} data-rise className="rounded-[2rem] bg-background p-6 md:col-span-2 md:p-8 md:first:col-span-4">
                <dt className="display text-3xl md:text-4xl">{who}</dt>
                <dd className="mt-2 text-lg leading-snug font-medium">{what}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-loop className="mt-12 flex w-max -rotate-2 bg-tone-dark py-5 text-background md:mt-20 md:py-8">
          <div className="ticker flex">
            <Habits />
            <Habits hidden />
            <Habits hidden />
            <Habits hidden />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Found() {
  return (
    <section data-scene="back" id="found" className="relative z-10 bg-linear-to-b from-iris-leaf from-50% to-transparent to-50%">
      <div className="rounded-[2.5rem] bg-tone-alarm pt-24 pb-28 md:pt-40 md:pb-40">
        <div className="gutter">
          <Headline text="Found one? Look, don’t touch." iris="fill-tone-light" className="max-w-[9ch] text-[clamp(3.2rem,16vw,5.4rem)] md:max-w-[13ch] md:text-[clamp(5rem,8.8vw,9.4rem)]" />
          <ul className="mt-8 grid gap-2 text-lg leading-snug font-bold max-md:-mx-2 md:mt-14 md:grid-cols-3 md:gap-5 md:text-2xl">
            {steps.map(({ text, icon: Icon }) => (
              <li key={text} data-rise className="flex items-center gap-4 rounded-[1.75rem] bg-background p-5 md:flex-col md:items-start md:gap-8 md:p-8">
                <Icon aria-hidden="true" strokeWidth={2.5} className="size-8 shrink-0 md:size-12" />
                {text}
              </li>
            ))}
          </ul>
          <h3 className="mt-9 text-lg font-bold md:mt-16">Call for help in India</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 max-md:-mx-2 md:grid-cols-3 md:gap-5">
            {helplines.map(({ number, name }) => (
              <li key={number} data-main={number === "112" || undefined} className="group/line max-md:data-main:col-span-2">
                <a
                  href={`tel:${number}`}
                  className="flex h-full items-center justify-between gap-2 rounded-[1.75rem] bg-tone-dark px-6 py-5 text-background no-underline transition-[scale] duration-150 ease-out active:scale-[0.96] md:py-8"
                >
                  <span>
                    <span className="display block text-[2.6rem] max-md:group-data-main/line:text-7xl md:text-8xl">{number}</span>
                    <span className="mt-2 block font-semibold">{name}</span>
                  </span>
                  <PhoneIcon aria-hidden="true" fill="currentColor" className="size-8 max-md:not-group-data-main/line:hidden" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const footerLinks = [
  { href: links.source, label: "Source code" },
  { href: links.howItWorks, label: "How it works" },
  { href: links.report, label: "Report a problem" },
  { href: links.license, label: "Apache 2.0 license" },
]

export function SiteFooter() {
  return (
    <footer data-footer className="relative z-10 rounded-t-[2.5rem] bg-tone-dark pb-[env(safe-area-inset-bottom)] text-background">
      <div className="gutter flex flex-col gap-5 py-12 font-medium md:flex-row md:items-center md:justify-between">
        <p>
          Made by{" "}
          <a href={links.team} className="text-background">
            Boss Bandits
          </a>
        </p>
        <ul className="grid grid-cols-2 gap-x-7 sm:flex sm:flex-wrap">
          {footerLinks.map(({ href, label }) => (
            <li key={label}>
              <a href={href} className="inline-flex min-h-11 items-center text-background no-underline hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
