"use client"

import { Sheet, type SheetProps } from "@solonomous/solonomous-supr-ui"

export type SideSheetProps = Omit<SheetProps, "side" | "panelClassName">

/** The kit's `Sheet` from the right with the two corners towards the page rounded, as a skin says. On a phone it fills the screen and has none. */
export function SideSheet(sheet: SideSheetProps) {
  return <Sheet {...sheet} side="right" panelClassName="sm:rounded-l-[var(--sf-sheet-radius,var(--sf-radius-overlay))]" />
}
