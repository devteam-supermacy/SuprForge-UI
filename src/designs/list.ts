/** The designs the switch offers. Each is a folder here, copied from the branch of the same name (`pnpm sync:designs`). */
export const DESIGNS = [
  { id: "home1", label: "Design 1" },
  { id: "home2", label: "Design 2" },
  { id: "home3", label: "Design 3" },
] as const

export type DesignId = (typeof DESIGNS)[number]["id"]
export const DEFAULT_DESIGN: DesignId = "home1"
export const DESIGN_COOKIE = "suprforge-ui.design"
