import { currentDesign } from "@/designs/current"
import { DeploymentsPage as DeploymentsPage1 } from "@/designs/home1/modules/deployments-page"
import { DeploymentsPage as DeploymentsPage2 } from "@/designs/home2/modules/deployments-page"
import { DeploymentsPage as DeploymentsPage3 } from "@/designs/home3/modules/deployments-page"

const PAGES = { home1: DeploymentsPage1, home2: DeploymentsPage2, home3: DeploymentsPage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
