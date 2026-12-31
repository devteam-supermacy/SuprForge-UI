import { currentDesign } from "@/designs/current"
import { SettingsPage as SettingsPage1 } from "@/designs/home1/modules/settings-page"
import { SettingsPage as SettingsPage2 } from "@/designs/home2/modules/settings-page"
import { SettingsPage as SettingsPage3 } from "@/designs/home3/modules/settings-page"

const PAGES = { home1: SettingsPage1, home2: SettingsPage2, home3: SettingsPage3 }

export default async function Page() {
  const Design = PAGES[await currentDesign()]
  return <Design />
}
