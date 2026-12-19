import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { getRelease } from "@/lib/release"
import { BrandIcon } from "./brand-icon"

export async function DownloadLink({ className }: { className?: string }) {
  const { url } = await getRelease()
  return (
    <a href={url} className={cn(buttonVariants({ size: "xl" }), "no-underline", className)}>
      <BrandIcon name="android" />
      Download for Android
    </a>
  )
}
