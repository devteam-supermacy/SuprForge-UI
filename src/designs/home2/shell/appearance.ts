/** The skin and light or dark, kept in this browser. The root layout applies them before the first paint. */
import type { AppearanceOptions } from "@solonomous/solonomous-supr-ui"

import { DEFAULT_SKIN, SKINS } from "./skins"

export const APPEARANCE = {
  brands: SKINS.map((skin) => skin.id),
  defaultBrand: DEFAULT_SKIN,
  defaultTheme: "light",
  followSystem: false,
  autoReduceTransparency: false,
  storageKeys: { theme: "suprforge-ui.theme", brand: "suprforge-ui.home2.skin" },
} satisfies AppearanceOptions
