import { siAndroid, siGithub } from "simple-icons"

const icons = { android: siAndroid, github: siGithub }

export function BrandIcon({ name, className }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d={icons[name].path} fill="currentColor" />
    </svg>
  )
}
