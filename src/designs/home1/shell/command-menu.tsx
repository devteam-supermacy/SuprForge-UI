"use client"
import {
  CommandPalette,
  setAppearance,
  type Command,
} from "@solonomous/solonomous-supr-ui"
import { useRouter } from "next/navigation"

import { APPEARANCE } from "./appearance"
import { NAV } from "./nav"
import { SKINS } from "./skins"

/** Search, also with Ctrl K: every page of the menu, and the skins. */
export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const commands: Command[] = [
    ...NAV.flatMap((group) =>
      group.items.map((item) => ({
        id: `${group.id}-${item.id}`,
        label: item.label,
        description: group.label,
        group: "Pages",
        onRun: () => router.push(item.href),
      }))
    ),
    ...SKINS.map((skin) => ({
      id: `skin-${skin.id}`,
      label: skin.label,
      group: "Skin",
      onRun: () => setAppearance({ brand: skin.id }, APPEARANCE),
    })),
  ]
  return (
    <CommandPalette open={open} onOpenChange={onOpenChange} commands={commands} />
  )
}
