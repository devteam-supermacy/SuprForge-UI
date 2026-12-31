import { currentDesign } from "@/designs/current"
import { AccountingPage as AccountingPage1 } from "@/designs/home1/modules/accounting-page"
import { AccountingPage as AccountingPage2 } from "@/designs/home2/modules/accounting-page"
import { AccountingPage as AccountingPage3 } from "@/designs/home3/modules/accounting-page"

const PAGES = { home1: AccountingPage1, home2: AccountingPage2, home3: AccountingPage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
