/**
 * LIME SIDE MENU: Lime workspace with a tall menu at the side in place of the row of round keys.
 *
 * - Everything but the menu is Lime workspace, and its rules hold here too (`lime-workspace.ts`). A value changed there changes here.
 * - The menu is a black bar, black as the schedule on top. The open page is a notch in it: the page shows through, and the round
 *   mark in it is the glossy key. Narrow it shows icons; wide it has names, the picture of the user on top, and lime icons.
 * - Dark: the bar is charcoal, not white as the schedule: so tall a white one would outshine the page.
 * - Never: a lime bar. Lime stays for what comes next.
 *
 * It needs `lime-workspace.ts` beside it, and the font Urbanist as `--font-urbanist` (next/font, src/app/layout.tsx).
 */
import type { Value } from "../material.ts"
import { defineSkin } from "../skin.ts"
import { limeWorkspace } from "./lime-workspace.ts"

const menu: Record<string, Value> = {
  "sf-side-nav-display": "block",
  "sf-rail-display": "none",
  "sf-rail-columns": "minmax(0, 1fr)",
  "sf-side-nav-space": "84px", // its width and the gap before it
  "sf-side-nav-space-open": "260px",
  "sf-side-nav-bg": "#0A0A0A",
  "sf-side-nav-head": "rgba(255, 255, 255, 0.07)", // behind the picture
  "sf-side-nav-fg": "#FFFFFF",
  "sf-side-nav-icon": "#B4FC5F",
}

export default defineSkin({
  ...limeWorkspace,
  id: "lime-side-menu", // the same as this file's name
  label: "Lime side menu",
  light: { ...limeWorkspace.light, props: { ...limeWorkspace.light.props, ...menu } },
  dark: { ...limeWorkspace.dark, props: { ...limeWorkspace.dark.props, ...menu, "sf-side-nav-bg": "#262626" } },
})
