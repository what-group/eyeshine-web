import * as React from "react"
import {
  ArrowLeftIcon,
  AudioLinesIcon,
  CameraIcon,
  CylinderIcon,
  DoorOpenIcon,
  HandIcon,
  ListChecksIcon,
  MagnetIcon,
  MoonIcon,
  PhoneIcon,
  PlugIcon,
  RadarIcon,
  SettingsIcon,
  SparkleIcon,
  Volume2Icon,
  type LucideIcon,
} from "lucide-react"
import { cn } from "../lib/utils"
import { Eye } from "./eye"
import { Headline } from "./headline"
import { Phone, PhoneButton, TabBar } from "./phone"
import { ROOM, RoomPicture, things } from "./room-things"

const title = "text-5xl leading-[0.95]"

const checks: { label: string; icon: LucideIcon; tone: string }[] = [
  { label: "Find a lens", icon: SparkleIcon, tone: "bg-tone-light" },
  { label: "Lights off", icon: MoonIcon, tone: "bg-tone-dark text-background" },
  { label: "Power cut", icon: PlugIcon, tone: "bg-tone-calm" },
  { label: "What’s inside?", icon: MagnetIcon, tone: "bg-iris-leaf" },
  { label: "Look around", icon: ListChecksIcon, tone: "bg-tone-alarm" },
  { label: "Paper tube", icon: CylinderIcon, tone: "bg-tone-signal" },
]

function RoundButton({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn("grid size-11 place-items-center rounded-full bg-background text-tone-dark", className)}>
      <Icon strokeWidth={2.5} className="size-5" />
    </span>
  )
}

function Ripples({ className }: { className?: string }) {
  return (
    <svg data-loop viewBox="0 0 400 400" className={cn("absolute inset-0 size-full overflow-visible", className)}>
      {[0, 1, 2].map((index) => (
        <circle
          key={index}
          cx="200"
          cy="200"
          r="290"
          fill="none"
          stroke="currentColor"
          strokeWidth="16"
          className="ripple"
          style={{ "--ripple-delay": `${-index}s`, scale: 0.5 + index * 0.2 } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}

export function ScanScreen() {
  return (
    <Phone label="Eyeshine’s home screen: one big Scan button, with seven more checks below" tone="bg-tone-signal">
      <div className="flex items-center justify-between px-5 pt-1">
        <span className="display text-2xl">Eyeshine</span>
        <RoundButton icon={SettingsIcon} />
      </div>
      <div className="px-5 pt-4">
        <Headline as="p" text="Scan this room" iris="fill-tone-alarm" className={title} />
        <p className="mt-1 text-base">Stand in the middle and tap Scan.</p>
        <PhoneButton className="mt-6 h-20 text-2xl">
          <RadarIcon strokeWidth={2.75} className="size-6" />
          Scan
        </PhoneButton>
      </div>
      <div className="relative mt-6 flex min-h-0 flex-1 flex-col rounded-t-[calc(32*var(--u))] bg-background pt-6">
        <p className="display px-5 text-2xl">More checks</p>
        <div className="mt-3 grid grid-cols-3 gap-2 px-5">
          {checks.map(({ label, icon: Icon, tone }) => (
            <div key={label} className={cn("flex h-26 flex-col justify-between rounded-xl p-3 text-xs leading-none font-bold whitespace-nowrap", tone)}>
              <Icon strokeWidth={2.75} className="size-7" />
              {label}
            </div>
          ))}
          <div className="col-span-3 flex h-13 items-center gap-3 rounded-xl bg-tone-signal px-3 text-xs leading-none font-bold">
            <AudioLinesIcon strokeWidth={2.75} className="size-7" />
            Hidden tones
          </div>
        </div>
        <TabBar current="Check" />
      </div>
    </Phone>
  )
}

const heard = [
  { label: "Bluetooth", count: 2 },
  { label: "Same Wi-Fi", count: 1 },
]

export function ListenScreen() {
  return (
    <Phone label="Eyeshine listening for devices, with 21 seconds left" tone="bg-tone-signal">
      <div className="px-5 pt-5 text-center">
        <p className={cn("display", title)}>Listening</p>
        <p className="mt-1 text-base">Let’s see who else is here.</p>
      </div>
      <div className="relative mx-auto my-12 size-60 shrink-0">
        <Ripples />
        <Eye className="absolute inset-[14%] size-[72%]" iris="fill-tone-alarm" delay={2.4} />
      </div>
      <div className="relative flex flex-1 flex-col rounded-t-[calc(32*var(--u))] bg-background px-5 pt-6 text-center">
        <p className="display text-6xl leading-none">21</p>
        <p className="text-lg font-bold">seconds left</p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          {heard.map(({ label, count }) => (
            <div key={label} className="rounded-xl bg-muted py-4">
              <p className="display text-3xl leading-none">{count}</p>
              <p className="text-xs font-bold">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  )
}

const LENS = { x: 214, y: 126 }

function Torchlight() {
  const hole = React.useId()
  return (
    <svg viewBox={`0 0 ${ROOM.width} ${ROOM.height}`} className="absolute inset-0 size-full">
      <mask id={hole}>
        <rect width={ROOM.width} height={ROOM.height} fill="white" />
        <circle cx={LENS.x} cy={LENS.y} r="94" fill="black" fillOpacity="0.4" />
        <circle cx={LENS.x} cy={LENS.y} r="70" fill="black" />
      </mask>
      <rect width={ROOM.width} height={ROOM.height} mask={`url(#${hole})`} className="fill-tone-dark/85" />
      <g transform={`translate(${LENS.x} ${LENS.y})`}>
        <circle r="19" className="fill-tone-dark" />
        <circle r="12" className="fill-tone-signal" />
        <circle r="6" className="fill-tone-dark" />
        <circle r="42" fill="none" strokeWidth="8" className="stroke-tone-alarm" />
        <path
          d="M0-24q3 21 24 24q-21 3-24 24q-3-21-24-24q21-3 24-24z"
          transform="translate(28 -28)"
          strokeWidth="6"
          strokeLinejoin="round"
          className="fill-tone-light stroke-tone-dark"
        />
      </g>
    </svg>
  )
}

const asleep = things.map(({ id }) => id)

const pictureButton = "absolute bottom-3 grid size-12 place-items-center rounded-full border-[1.5px] border-background/60 bg-tone-dark/70 text-background"

export function CameraScreen() {
  return (
    <Phone
      label="The camera check. A torch lights up a picture frame, and the lens hidden in it has a ring around it. PRO opens the camera controls, and a speaker button turns reading aloud on or off"
      tone="bg-tone-light"
    >
      <div className="px-5 pt-3">
        <Headline as="p" text="Look there" iris="fill-tone-alarm" className={title} />
        <p className="text-base">The hotel art just sparkled back.</p>
      </div>
      <div className="relative mx-5 mt-4 flex-1 overflow-hidden rounded-[calc(32*var(--u))] bg-tone-dark">
        <div className="absolute top-[-10%] start-[-57%] w-[215%]">
          <RoomPicture looked={asleep} />
          <Torchlight />
        </div>
        <span className={cn(pictureButton, "start-3 text-xs font-bold")}>PRO</span>
        <span className={cn(pictureButton, "end-3")}>
          <Volume2Icon strokeWidth={2.5} className="size-5.5" />
        </span>
      </div>
      <div className="flex flex-col gap-2 px-5 pt-4 pb-5">
        <PhoneButton>Look closer</PhoneButton>
        <div className="flex h-13 items-center justify-center gap-2 font-bold">
          <MoonIcon strokeWidth={2.75} className="size-5" />
          Try with the lights off
        </div>
      </div>
    </Phone>
  )
}

function ClockArt() {
  return (
    <svg viewBox="0 0 300 280" className="mx-auto h-64 overflow-visible">
      <path d="M150 248c10 50 130 10 190 30" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
      <path d="m88 226-26 34M212 226l26 34" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
      <circle cx="74" cy="52" r="36" className="fill-tone-light" stroke="currentColor" strokeWidth="12" />
      <circle cx="226" cy="52" r="36" className="fill-tone-light" stroke="currentColor" strokeWidth="12" />
      <circle cx="150" cy="142" r="112" className="fill-tone-alarm" stroke="currentColor" strokeWidth="12" />
      <Eye x="76" y="68" width="148" height="148" iris="fill-tone-light" delay={3.1} />
    </svg>
  )
}

export function UnplugScreen() {
  return (
    <Phone label="The power cut check, asking you to switch the clock off at the wall" tone="bg-tone-calm">
      <div className="flex items-center gap-3 px-5 pt-1">
        <RoundButton icon={ArrowLeftIcon} className="[&_svg]:rtl:-scale-x-100" />
        <div className="flex flex-1 gap-1.5">
          {[true, true, false, false].map((done, index) => (
            <span key={index} className={cn("h-2.5 flex-1 rounded-full", done ? "bg-tone-dark" : "bg-tone-dark/20")} />
          ))}
        </div>
      </div>
      <div className="px-5 pt-5">
        <p className={cn("display", title)}>Switch off the clock</p>
        <p className="mt-1 text-base">At the wall. Then we see who goes quiet.</p>
      </div>
      <div className="my-auto py-4">
        <ClockArt />
      </div>
      <div className="flex flex-col gap-2 px-5 pb-6">
        <PhoneButton>
          <PlugIcon strokeWidth={2.75} className="size-5" />
          I switched it off
        </PhoneButton>
        <PhoneButton className="bg-background text-tone-dark">Test something else</PhoneButton>
      </div>
    </Phone>
  )
}

const looked = ["smoke", "frame", "clock"]

export function PlacesScreen() {
  return (
    <Phone label="A drawn room where everything has an eye. Tapping a thing shuts its eye" tone="bg-tone-light">
      <div className="px-5 pt-3 pb-4">
        <Headline as="p" text="Look around" iris="fill-tone-alarm" className={title} />
      </div>
      <RoomPicture looked={looked} />
      <div className="flex flex-1 flex-col bg-background px-5 pt-4 pb-5">
        <p className="text-sm font-bold">3 of 14 looked at</p>
        <p className="display text-3xl">Mirrors</p>
        <p className="text-base leading-snug">Check how it’s fixed, and what’s in the gap behind it.</p>
        <PhoneButton className="mt-auto">Looked. Next!</PhoneButton>
      </div>
    </Phone>
  )
}

const actions: { text: string; icon: LucideIcon }[] = [
  { text: "Don’t touch, move or unplug it. It’s evidence.", icon: HandIcon },
  { text: "Take a photo of it and where it is.", icon: CameraIcon },
  { text: "If you feel unsafe, leave and tell someone.", icon: DoorOpenIcon },
]

export function FoundScreen() {
  return (
    <Phone label="What to do if you find a camera, with a large 112 call button" tone="bg-tone-alarm">
      <div className="px-5 pt-5">
        <p className={cn("display", title)}>Found one? Do this.</p>
      </div>
      <div className="mt-5 flex flex-col gap-2 px-5">
        {actions.map(({ text, icon: Icon }) => (
          <div key={text} className="flex items-center gap-3.5 rounded-xl bg-background p-3.5 text-base leading-tight font-bold">
            <Icon strokeWidth={2.5} className="size-7 shrink-0" />
            {text}
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 px-5">
        <div className="col-span-2 flex items-center justify-between rounded-[calc(32*var(--u))] bg-tone-dark px-6 py-5 text-background">
          <div>
            <p className="display text-6xl leading-none">112</p>
            <p className="text-base font-bold">Emergency</p>
          </div>
          <PhoneIcon fill="currentColor" className="size-10" />
        </div>
        {[
          ["181", "Women Helpline"],
          ["1930", "Cyber Crime"],
        ].map(([number, name]) => (
          <div key={number} className="rounded-[calc(24*var(--u))] bg-tone-dark px-5 py-4 text-background">
            <p className="display text-3xl leading-none">{number}</p>
            <p className="text-sm font-bold">{name}</p>
          </div>
        ))}
      </div>
      <p className="mt-auto px-5 pb-7 text-center text-sm font-bold">You can also report it at cybercrime.gov.in.</p>
    </Phone>
  )
}
