/** The design this visitor chose. Server only. */
import { cookies } from "next/headers"

import { DEFAULT_DESIGN, DESIGNS, DESIGN_COOKIE, type DesignId } from "./list"

export async function currentDesign(): Promise<DesignId> {
  const chosen = (await cookies()).get(DESIGN_COOKIE)?.value
  return DESIGNS.find((design) => design.id === chosen)?.id ?? DEFAULT_DESIGN
}
