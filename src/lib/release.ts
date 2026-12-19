import { cacheLife } from "next/cache"

const REPO = "what-group/Eyeshine"

export const links = {
  source: `https://github.com/${REPO}`,
  latest: `https://github.com/${REPO}/releases/latest`,
  howItWorks: `https://github.com/${REPO}/blob/main/docs/app.md`,
  report: `https://github.com/${REPO}/issues/new/choose`,
  license: `https://github.com/${REPO}/blob/main/LICENSE`,
  team: "https://github.com/what-group",
}

export type Release = { url: string; details: string | null }

type Asset = { name: string; size: number; browser_download_url: string }

type Latest = { tag_name: string; assets: Asset[] }

const fallback: Release = { url: links.latest, details: null }

function toRelease({ tag_name, assets }: Latest): Release {
  const apk = assets.find((asset) => asset.name.endsWith(".apk"))
  if (!apk) return fallback
  return {
    url: apk.browser_download_url,
    details: `Version ${tag_name.replace(/^v/, "")}, ${Math.round(apk.size / 1_000_000)} MB`,
  }
}

export async function getRelease(): Promise<Release> {
  "use cache"
  cacheLife("hours")
  try {
    const response = await fetch(
      `https://api.github.com/repos/${REPO}/releases/latest`,
      { headers: { Accept: "application/vnd.github+json" } }
    )
    if (!response.ok) return fallback
    return toRelease((await response.json()) as Latest)
  } catch {
    return fallback
  }
}
