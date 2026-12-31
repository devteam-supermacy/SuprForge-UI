import { notFound } from "next/navigation"

import { kitUnit } from "@/gallery/data"
import { currentDesign } from "@/designs/current"
import { UnitDetail as UnitDetail1 } from "@/designs/home1/gallery/unit-detail"
import { UnitDetail as UnitDetail2 } from "@/designs/home2/gallery/unit-detail"
import { UnitDetail as UnitDetail3 } from "@/designs/home3/gallery/unit-detail"

const PAGES = { home1: UnitDetail1, home2: UnitDetail2, home3: UnitDetail3 }

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>
}) {
  const unit = kitUnit("compositions", (await params).name)
  if (!unit) notFound()
  const Design = PAGES[await currentDesign()]
  return <Design kind="compositions" unit={unit} />
}
