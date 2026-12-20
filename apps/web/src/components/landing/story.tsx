import { Headline } from "@eyeshine/ui/brand/headline"

const beats = [
  { scene: "dark", title: "Eyes shine back in the dark.", body: "Point a torch at any street cat tonight. You’ll see two." },
  { scene: "lens", title: "So do hidden cameras.", body: "That glow is called eyeshine. We named the app after it." },
]

export function Story() {
  return (
    <section data-stage aria-label="Why it’s called Eyeshine" className="relative text-background">
      {beats.map(({ scene, title, body }) => (
        <div key={scene} data-scene={scene} className="h-[180svh]">
          <div className="sticky top-0 flex h-svh items-end md:landscape:items-center">
            <div className="gutter w-full pb-28 md:landscape:pb-0">
              <Headline text={title} className="max-w-[10ch] text-[clamp(3rem,15vw,4.8rem)] md:text-[clamp(4rem,7vw,7.4rem)]" />
              <p className="mt-4 max-w-[30ch] text-lg leading-snug font-medium md:text-xl">{body}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
