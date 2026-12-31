import { DESIGNS, DESIGN_COOKIE, type DesignId } from "./list"

/** The entries of the user menu that change the design. The frame, the pages and the skin change together, so the page loads again. */
export const designItems = (current: DesignId) =>
  DESIGNS.map(({ id, label }) => ({
    label: id === current ? `${label} ✓` : label,
    onSelect: () => {
      if (id === current) return
      document.cookie = `${DESIGN_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`
      window.location.reload()
    },
  }))
