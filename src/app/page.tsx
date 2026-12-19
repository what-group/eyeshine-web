import { Checks } from "@/components/landing/checks"
import { Download } from "@/components/landing/download"
import { DownloadLink } from "@/components/landing/download-link"
import { Experience } from "@/components/landing/experience"
import { EyeScrollbar } from "@/components/landing/eye-scrollbar"
import { Hero } from "@/components/landing/hero"
import { Screens } from "@/components/landing/screens"
import { Found, Limits, PlacesSection, Privacy, SiteFooter } from "@/components/landing/sections"
import { SiteHeader } from "@/components/landing/site-header"
import { StickyDownload } from "@/components/landing/sticky-download"
import { Story } from "@/components/landing/story"

export default function Home() {
  return (
    <>
      <Experience />
      <SiteHeader />
      <main className="relative">
        <Hero />
        <Story />
        <Checks />
        <Screens />
        <PlacesSection />
        <Limits />
        <Privacy />
        <Found />
        <Download />
      </main>
      <SiteFooter />
      <EyeScrollbar />
      <StickyDownload>
        <DownloadLink className="w-full ring-3 ring-background" />
      </StickyDownload>
    </>
  )
}
