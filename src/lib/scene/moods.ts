import type { Palette } from "./palette"

export type Scene = {
  tone: keyof Palette
  day: number
  open: number
  lens: number
  shine: number
  zoom: number
  glint: number
}

export const scenes = {
  watched: { tone: "alarm", day: 1, open: 1, lens: 1, shine: 0, zoom: 0, glint: 0 },
  dark: { tone: "dark", day: 0.05, open: 1, lens: 0, shine: 1, zoom: 0, glint: 0 },
  lens: { tone: "dark", day: 0.16, open: 0, lens: 1, shine: 1, zoom: 1, glint: 1 },
  back: { tone: "calm", day: 1, open: 1, lens: 1, shine: 0, zoom: 0, glint: 0 },
} satisfies Record<string, Scene>

export type SceneName = keyof typeof scenes
