import { BatteryFullIcon, CameraIcon, RadarIcon, WifiIcon } from "lucide-react"
import { cn } from "../lib/utils"

export function Phone({ label, tone, children }: { label: string; tone: string; children: React.ReactNode }) {
  return (
    <div role="img" aria-label={label} className="relative aspect-[380/830] w-full text-tone-dark">
      <svg viewBox="0 0 380 830" aria-hidden="true" className="absolute inset-0 size-full">
        <path
          d="M376 153h2a2 2 0 0 1 2 2v94a2 2 0 0 1-2 2h-2zM376 301h2a2 2 0 0 1 2 2v48a2 2 0 0 1-2 2h-2z"
          fill="currentColor"
        />
        <rect width="378" height="830" rx="44" fill="currentColor" />
      </svg>
      <div
        aria-hidden="true"
        className="@container absolute start-[2.43%] top-[1.12%] h-[97.76%] w-[94.6%] overflow-hidden rounded-[9.6%/4.25%] outline-1 outline-background/15"
      >
        <div className={cn("phone-screen flex size-full flex-col overflow-hidden font-medium select-none", tone)}>
          <StatusBar />
          {children}
        </div>
        <span className="absolute start-1/2 top-[1.15%] aspect-square w-[5%] -translate-x-1/2 rounded-full bg-tone-dark rtl:translate-x-1/2" />
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div className="relative z-10 flex h-11 shrink-0 items-center justify-between px-6 text-sm font-bold">
      9:41
      <span className="flex items-center gap-1.5">
        <WifiIcon strokeWidth={3} className="size-4" />
        <BatteryFullIcon strokeWidth={2.5} className="size-5" />
      </span>
    </div>
  )
}

export function PhoneButton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex h-15 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-tone-dark text-lg font-bold text-background",
        className
      )}
      {...props}
    />
  )
}

const tabs = [
  { label: "Check", icon: RadarIcon },
  { label: "Camera", icon: CameraIcon },
]

export function TabBar({ current, className }: { current: string; className?: string }) {
  return (
    <div className={cn("mx-5 mt-auto mb-5 flex shrink-0 gap-1 rounded-full bg-tone-dark p-1.5 text-background", className)}>
      {tabs.map(({ label, icon: Icon }) => (
        <div
          key={label}
          className={cn(
            "flex h-13 flex-1 items-center justify-center gap-2 rounded-full font-bold",
            label === current && "bg-background text-tone-dark"
          )}
        >
          <Icon strokeWidth={2.5} className="size-5" />
          {label}
        </div>
      ))}
    </div>
  )
}
