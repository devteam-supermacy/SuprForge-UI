import { currentDesign } from "@/designs/current"
import { ProjectsPage as ProjectsPage1 } from "@/designs/home1/modules/projects-page"
import { ProjectsPage as ProjectsPage2 } from "@/designs/home2/modules/projects-page"
import { ProjectsPage as ProjectsPage3 } from "@/designs/home3/modules/projects-page"

const PAGES = { home1: ProjectsPage1, home2: ProjectsPage2, home3: ProjectsPage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
