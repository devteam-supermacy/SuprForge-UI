import { currentDesign } from "@/designs/current"
import { HomePage as HomePage1 } from "@/designs/home1/modules/home-page"
import { HomePage as HomePage2 } from "@/designs/home2/modules/home-page"
import { HomePage as HomePage3 } from "@/designs/home3/modules/home-page"

const PAGES = { home1: HomePage1, home2: HomePage2, home3: HomePage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
