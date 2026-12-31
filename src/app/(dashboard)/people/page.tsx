import { currentDesign } from "@/designs/current"
import { PeoplePage as PeoplePage1 } from "@/designs/home1/modules/people-page"
import { PeoplePage as PeoplePage2 } from "@/designs/home2/modules/people-page"
import { PeoplePage as PeoplePage3 } from "@/designs/home3/modules/people-page"

const PAGES = { home1: PeoplePage1, home2: PeoplePage2, home3: PeoplePage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
