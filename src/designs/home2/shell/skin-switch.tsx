"use client"
import { Button, DropdownMenu, setAppearance } from "@solonomous/solonomous-supr-ui"
import { Palette } from "lucide-react"
import { useSyncExternalStore } from "react"

import { APPEARANCE } from "./appearance"
import { DEFAULT_SKIN, SKINS } from "./skins"

function subscribe(changed: () => void) {
  const observer = new MutationObserver(changed)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-brand"],
  })
  return () => observer.disconnect()
}

/** Changes the skin of the whole app: only `data-brand` on `<html>` changes, no component and no page. */
export function SkinSwitch() {
  const current = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.brand ?? DEFAULT_SKIN,
    () => DEFAULT_SKIN
  )
  const label = SKINS.find((skin) => skin.id === current)?.label ?? current
  return (
    <DropdownMenu
      align="end"
      trigger={
        <Button variant="outline" size="sm" aria-label={`Skin: ${label}`}>
          <Palette size={14} aria-hidden />
          <span className="hidden min-[1100px]:inline">{label}</span>
        </Button>
      }
      items={SKINS.map((skin) => ({
        label: skin.label,
        current: skin.id === current,
        onSelect: () => setAppearance({ brand: skin.id }, APPEARANCE),
      }))}
    />
  )
}
