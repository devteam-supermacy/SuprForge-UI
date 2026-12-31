import type { ComponentType } from "react"

/**
 * One unit's live example. Written as a client module (`'use client'`) that exports these two components.
 * `Preview` is the small card preview; `Variants` the full-size detail section (sizes, tones, disabled, loading, open
 * overlays behind a button). Without `Variants` the detail page shows `Preview` at full size.
 */
export type GalleryExample = {
  Preview: ComponentType
  Variants?: ComponentType
}

export type ExampleMap = Record<string, GalleryExample>
