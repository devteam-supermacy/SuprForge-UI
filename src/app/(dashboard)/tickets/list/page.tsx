import { currentDesign } from "@/designs/current"
import { TicketsListPage as TicketsListPage1 } from "@/designs/home1/modules/tickets-list-page"
import { TicketsListPage as TicketsListPage2 } from "@/designs/home2/modules/tickets-list-page"
import { TicketsListPage as TicketsListPage3 } from "@/designs/home3/modules/tickets-list-page"

const PAGES = { home1: TicketsListPage1, home2: TicketsListPage2, home3: TicketsListPage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
