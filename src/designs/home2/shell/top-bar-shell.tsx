"use client"

/*
 * The frame of every page: one row of round buttons on top and no side menu. It is made of kit parts and takes its look
 * from the skin. `dashboard-shell.tsx`, SuprForge's own frame with the side menu, is kept beside it: the layout in
 * `src/app/(dashboard)` decides which of the two is used.
 */
import {
  Avatar,
  Button,
  DropdownMenu,
  IconButton,
  Tabs,
  setAppearance,
  toast,
} from "@solonomous/solonomous-supr-ui"
import {
  Asterisk,
  Bell,
  Blocks,
  ChartLine,
  ClipboardCheck,
  FileText,
  Folder,
  House,
  Landmark,
  LayoutGrid,
  List,
  Palette,
  Search,
  Settings,
  SquareKanban,
  Zap,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState, type ReactNode } from "react"

import { GlassBar } from "@/designs/home2/components/glass-bar"
import { PEOPLE } from "@/designs/home2/data/example-data"

import { designItems } from "@/designs/switch"

import { APPEARANCE } from "./appearance"
import { AskDock } from "./ask-dock"
import { CommandMenu } from "./command-menu"
import { NAV, resolveActive } from "./nav"
import { SKINS } from "./skins"

/** The round buttons. `group` is an entry of `NAV`; `item` is one page of it that has a button of its own. */
const BUTTONS: {
  label: string
  href: string
  icon: LucideIcon
  solid?: boolean
  group: string
  item?: string
}[] = [
  { label: "Home", href: "/", icon: House, solid: true, group: "home", item: "overview" },
  { label: "Accounting", href: "/accounting", icon: Folder, solid: true, group: "home", item: "accounting" },
  { label: "Deployments", href: "/deployments", icon: Zap, solid: true, group: "deployments" },
  { label: "Tickets", href: "/tickets", icon: ClipboardCheck, group: "tickets" },
  { label: "Projects", href: "/projects", icon: FileText, group: "projects" },
  { label: "People", href: "/people", icon: Landmark, group: "people" },
  { label: "Components", href: "/components", icon: ChartLine, group: "components" },
]

/** The icons of the tabs under the top bar, by the id of the page in `NAV`. */
const PAGE_ICONS: Record<string, LucideIcon> = {
  board: SquareKanban,
  list: List,
  components: LayoutGrid,
  compositions: Blocks,
}

export function TopBarShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/"
  const router = useRouter()
  const [searching, setSearching] = useState(false)
  const { groupId, itemId } = resolveActive(pathname)
  const group = NAV.find((g) => g.id === groupId)
  // the pages of a group whose pages have no button of their own
  const pages =
    group && group.items.length > 1 && !BUTTONS.some((b) => b.group === group.id && b.item)
      ? group.items
      : []
  const me = PEOPLE[0]!
  const looks = [...designItems("home2"), { separator: true as const }, 
    { label: "Light", onSelect: () => setAppearance({ theme: "light" }, APPEARANCE) },
    { label: "Dark", onSelect: () => setAppearance({ theme: "dark" }, APPEARANCE) },
    { separator: true as const },
    ...SKINS.map((skin) => ({
      label: skin.label,
      onSelect: () => setAppearance({ brand: skin.id }, APPEARANCE),
    })),
  ]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearching((open) => !open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="bg-bg text-fg relative min-h-dvh overflow-x-clip font-sans">
      <div className="mx-auto max-w-[1680px] px-6 pt-6 pb-36 max-sm:px-4 max-sm:pb-44 print:pb-0">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:grid lg:grid-cols-[24.2%_38%_1fr_auto] lg:gap-x-0">
          <Link
            href="/"
            aria-label="SuprForge UI home"
            className="focus-visible:ring-ring grid size-11 place-items-center rounded-full [background:var(--sf-cta-bg)] text-(color:--sf-cta-fg) outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <Asterisk aria-hidden className="size-6" />
          </Link>
          <nav aria-label="Main" className="max-lg:order-last max-lg:w-full max-lg:py-1">
            <ul className="flex flex-wrap gap-1 max-[380px]:gap-0.5">
              {BUTTONS.map(({ label, href, icon: Icon, solid, group: of, item }) => {
                const here = of === groupId && (item === undefined || item === itemId)
                return (
                  <li key={href}>
                    <IconButton
                      label={label}
                      title={label}
                      size="lg"
                      shape="pill"
                      variant={here ? "primary" : "outline"}
                      aria-current={here ? "page" : undefined}
                      render={<Link href={href} />}
                    >
                      <Icon aria-hidden className={solid ? "fill-current" : undefined} />
                    </IconButton>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-1 max-lg:ms-auto">
            <div className="xl:hidden">
              <IconButton label="Search" size="lg" shape="pill" variant="outline" onClick={() => setSearching(true)}>
                <Search aria-hidden />
              </IconButton>
            </div>
            <IconButton
              label="Notifications, 1 new"
              size="lg"
              shape="pill"
              variant="outline"
              onClick={() => toast("This is example data")}
            >
              <span className="relative">
                <Bell aria-hidden className="fill-current" />
                <span aria-hidden="true" className="bg-danger absolute -end-0.5 -top-0.5 size-1.5 rounded-full" />
              </span>
            </IconButton>
            <DropdownMenu
              align="end"
              trigger={
                <IconButton label="Look" title="Light, dark and skins" size="lg" shape="pill" variant="outline">
                  <Palette aria-hidden />
                </IconButton>
              }
              items={looks}
            />
            <IconButton
              label="Settings"
              title="Settings"
              size="lg"
              shape="pill"
              variant={groupId === "settings" ? "primary" : "outline"}
              aria-current={groupId === "settings" ? "page" : undefined}
              render={<Link href="/settings" />}
            >
              <Settings aria-hidden />
            </IconButton>
            <DropdownMenu
              align="end"
              trigger={
                <Button
                  variant="unstyled"
                  aria-label={`${me.name}, Manager, open user menu`}
                  className="focus-visible:ring-ring flex cursor-pointer items-center gap-2.5 rounded-full text-start outline-none focus-visible:ring-2"
                >
                  <Avatar name={me.name} size="xl" tone="neutral" decorative />
                  <span className="pe-3 leading-tight max-sm:hidden">
                    <span className="block text-sm font-medium">{me.name}</span>
                    <span className="text-fg-muted block text-xs">Manager</span>
                  </span>
                </Button>
              }
              items={[
                ...designItems("home2"), { separator: true as const }, { label: "Settings", onSelect: () => router.push("/settings") },
                { label: "All components", onSelect: () => router.push("/components") },
                { separator: true },
                { label: "Sign out", danger: true, onSelect: () => toast("This is example data") },
              ]}
            />
          </div>
          <div className="flex items-center gap-3 max-xl:hidden">
            <IconButton label="Search" size="lg" shape="pill" variant="outline" onClick={() => setSearching(true)}>
              <Search aria-hidden />
            </IconButton>
            {/* the words beside the button open the same search; the keyboard has the button and Ctrl K */}
            <Button
              variant="unstyled"
              tabIndex={-1}
              aria-hidden="true"
              className="text-fg-subtle w-36 cursor-text text-start text-xs"
              onClick={() => setSearching(true)}
            >
              Type Client Name or ID…
            </Button>
          </div>
        </header>
        <main id="main" aria-label="Page" className="mt-10">
          {pages.length > 0 ? (
            <GlassBar className="mb-5">
              <Tabs
                variant="pill"
                aria-label={`${group!.label} pages`}
                value={itemId ?? ""}
                items={pages.map((page) => {
                  const Icon = PAGE_ICONS[page.id]
                  return {
                    value: page.id,
                    href: page.href,
                    render: <Link href={page.href} />,
                    label: (
                      <span className="flex items-center gap-1.5">
                        {Icon ? <Icon aria-hidden className="size-3.5" /> : null}
                        {page.label}
                      </span>
                    ),
                  }
                })}
              />
            </GlassBar>
          ) : null}
          {children}
        </main>
      </div>
      <AskDock />
      <CommandMenu open={searching} onOpenChange={setSearching} />
    </div>
  )
}
