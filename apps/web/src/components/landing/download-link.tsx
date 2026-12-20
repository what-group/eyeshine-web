import { cn } from "@eyeshine/ui/lib/utils"
import { buttonVariants } from "@eyeshine/ui/components/button"
import { getRelease } from "@/lib/release"
import { BrandIcon } from "@eyeshine/ui/brand/brand-icon"

export async function DownloadLink({ className }: { className?: string }) {
  const { url } = await getRelease()
  return (
    <a href={url} className={cn(buttonVariants({ size: "xl" }), "no-underline", className)}>
      <BrandIcon name="android" />
      Download for Android
    </a>
  )
}
