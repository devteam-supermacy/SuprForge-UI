/** The skins the switch offers. A new one: its id here, its CSS in src/app/globals.css. */
export const SKINS = [
  { id: "lime-workspace", label: "Lime workspace" },
  { id: "lime-side-menu", label: "Lime side menu" },
  { id: "lime-glass", label: "Lime glass" },
  { id: "fresh-green", label: "Fresh green" },
  { id: "webally-ai", label: "SuprForge glass" },
  { id: "glass-green", label: "SuprForge glass, teal" },
] as const

export const DEFAULT_SKIN = "lime-workspace"
