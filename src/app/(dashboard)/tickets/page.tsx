import { currentDesign } from "@/designs/current"
import { TicketsBoardPage as TicketsBoardPage1 } from "@/designs/home1/modules/tickets-board-page"
import { TicketsBoardPage as TicketsBoardPage2 } from "@/designs/home2/modules/tickets-board-page"
import { TicketsBoardPage as TicketsBoardPage3 } from "@/designs/home3/modules/tickets-board-page"

const PAGES = { home1: TicketsBoardPage1, home2: TicketsBoardPage2, home3: TicketsBoardPage3 }

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>
}) {
  const Design = PAGES[await currentDesign()]
  return <Design openNew={(await searchParams).new === "1"} />
}
