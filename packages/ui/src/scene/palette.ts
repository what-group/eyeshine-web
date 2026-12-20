import { Color, SRGBColorSpace } from "three"

const tokens = {
  alarm: "--tone-alarm",
  dark: "--tone-dark",
  signal: "--tone-signal",
  light: "--tone-light",
  calm: "--tone-calm",
  leaf: "--iris-leaf",
  white: "--background",
} as const

export type Palette = Record<keyof typeof tokens, Color>

export function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const context = canvas.getContext("2d", { willReadFrequently: true })
  const read = (token: string) => {
    const color = new Color()
    if (!context) return color
    context.fillStyle = styles.getPropertyValue(token)
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return color.setRGB(r / 255, g / 255, b / 255, SRGBColorSpace)
  }
  return Object.fromEntries(
    Object.entries(tokens).map(([name, token]) => [name, read(token)])
  ) as Palette
}
