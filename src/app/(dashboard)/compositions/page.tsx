import { currentDesign } from "@/designs/current"
import { GalleryIndex as GalleryIndex1 } from "@/designs/home1/gallery/gallery-index"
import { GalleryIndex as GalleryIndex2 } from "@/designs/home2/gallery/gallery-index"
import { GalleryIndex as GalleryIndex3 } from "@/designs/home3/gallery/gallery-index"

const PAGES = { home1: GalleryIndex1, home2: GalleryIndex2, home3: GalleryIndex3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design kind="compositions" />
}
