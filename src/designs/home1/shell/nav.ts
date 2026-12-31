/** The menu: one group per entry of the rail, and the pages in the column beside it. */
export type NavGlyphName =
  | "home"
  | "projects"
  | "tickets"
  | "deployments"
  | "people"
  | "components"
  | "settings"

export interface NavItem {
  id: string
  label: string
  href: string
}
export interface NavGroup {
  id: string
  label: string
  tagline: string
  icon: NavGlyphName
  items: NavItem[]
}

export const NAV: NavGroup[] = [
  {
    id: "home",
    label: "Home",
    tagline: "Your work at a glance",
    icon: "home",
    items: [
      { id: "overview", label: "Overview", href: "/" },
      { id: "accounting", label: "Accounting", href: "/accounting" },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    tagline: "Every project and its state",
    icon: "projects",
    items: [{ id: "projects", label: "Projects", href: "/projects" }],
  },
  {
    id: "tickets",
    label: "Tickets",
    tagline: "Bugs, tasks and ideas",
    icon: "tickets",
    items: [
      { id: "board", label: "Board", href: "/tickets" },
      { id: "list", label: "List", href: "/tickets/list" },
    ],
  },
  {
    id: "deployments",
    label: "Deployments",
    tagline: "What is live, and since when",
    icon: "deployments",
    items: [{ id: "sites", label: "Sites", href: "/deployments" }],
  },
  {
    id: "people",
    label: "People",
    tagline: "Users and roles",
    icon: "people",
    items: [{ id: "users", label: "Users", href: "/people" }],
  },
  {
    id: "components",
    label: "Components",
    tagline: "Every part of the shared kit",
    icon: "components",
    items: [
      { id: "components", label: "Components", href: "/components" },
      { id: "compositions", label: "Compositions", href: "/compositions" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    tagline: "A page of form fields",
    icon: "settings",
    items: [{ id: "settings", label: "Settings", href: "/settings" }],
  },
]

export interface ActiveNav {
  groupId: string | null
  itemId: string | null
}

/** What an address lights in the menu: the longest matching entry. */
export function resolveActive(pathname: string): ActiveNav {
  let best: ActiveNav = { groupId: null, itemId: null }
  let length = -1
  for (const group of NAV)
    for (const item of group.items) {
      const hit =
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(`${item.href}/`))
      if (hit && item.href.length > length) {
        best = { groupId: group.id, itemId: item.id }
        length = item.href.length
      }
    }
  return best
}
