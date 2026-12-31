/**
 * The menu as the shell draws it: the rail has one entry per group of `NAV` , and the panel beside
 * it lists that group's pages. 
 */
import type { NavGlyphName, NavGroup, NavItem } from "./nav"
import { NAV } from "./nav"

export interface NavCategory {
  id: string
  label: string
  tagline: string
  icon: NavGlyphName
}

export interface NavPart {
  id: string
  /** Null when the category has one part: the panel's title already names it. */
  heading: string | null
  groupId: string
  items: NavItem[]
}

export interface CategoryMenu {
  category: NavCategory
  parts: NavPart[]
  /** The first visible page: where the rail entry goes. */
  href: string
}

const categoryOf = ({ id, label, tagline, icon }: NavGroup): NavCategory => ({
  id,
  label,
  tagline,
  icon,
})

/** The category that holds a page, for the rail highlight. Pass `resolveActive(pathname)`; null for a page in none. */
export function categoryOfPage(active: {
  groupId: string | null | undefined
}): NavCategory | null {
  const group = NAV.find((g) => g.id === active.groupId)
  return group ? categoryOf(group) : null
}

/** The menu from its groups; a group with no page is dropped. */
export function menuByCategory(visible: readonly NavGroup[]): CategoryMenu[] {
  return visible.flatMap((g) => {
    const first = g.items[0]
    if (!first) return []
    return [
      {
        category: categoryOf(g),
        parts: [
          { id: g.id, heading: null, groupId: g.id, items: [...g.items] },
        ],
        href: first.href,
      },
    ]
  })
}
