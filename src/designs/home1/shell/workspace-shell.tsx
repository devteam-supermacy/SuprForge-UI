"use client"

/*
 * The frame of every page: the day on top, the menu as a column of round buttons at the side. It is made of kit parts and
 * takes its look from the skin. `top-bar-shell.tsx` and `dashboard-shell.tsx` are the frames before it: the layout in
 * `src/app/(dashboard)` decides which one is used.
 */
import { toast } from "@/designs/home1/components/message-toast"
import { Avatar, Button, DropdownMenu, IconButton, Tabs, setAppearance } from "@solonomous/solonomous-supr-ui"
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Blocks,
  CalendarDays,
  ClipboardCheck,
  Folder,
  LayoutGrid,
  List,
  Orbit,
  Palette,
  Rocket,
  Search,
  Settings,
  SquareKanban,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState, type ReactNode } from "react"

import { GlassBar } from "@/designs/home1/components/glass-bar"
import { GlassButton } from "@/designs/home1/components/glass-button"
import { ScheduleBar } from "@/designs/home1/components/schedule-bar"
import { PEOPLE } from "@/designs/home1/data/example-data"
import { DAY, EVENTS } from "@/designs/home1/data/workspace"

import { designItems } from "@/designs/switch"

import { APPEARANCE } from "./appearance"
import { CommandMenu } from "./command-menu"
import { NAV, resolveActive } from "./nav"
import { SKINS } from "./skins"

/** The round buttons. `group` is an entry of `NAV`; `item` is one page of it that has a button of its own. */
const BUTTONS: { label: string; href: string; icon: LucideIcon; group: string; item?: string }[] = [
  { label: "Home", href: "/", icon: LayoutGrid, group: "home", item: "overview" },
  { label: "Accounting", href: "/accounting", icon: Wallet, group: "home", item: "accounting" },
  { label: "People", href: "/people", icon: Users, group: "people" },
  { label: "Tickets", href: "/tickets", icon: ClipboardCheck, group: "tickets" },
  { label: "Projects", href: "/projects", icon: Folder, group: "projects" },
  { label: "Deployments", href: "/deployments", icon: Rocket, group: "deployments" },
  { label: "Settings", href: "/settings", icon: Settings, group: "settings" },
]
/** The icons of the tabs over a page, by the id of the page in `NAV`. */
const PAGE_ICONS: Record<string, LucideIcon> = { board: SquareKanban, list: List, components: LayoutGrid, compositions: Blocks }

/** The buttons of the menu are clear panes of glass: here the kit's outlined button reads the tokens of the menu. */
const RAIL =
  "[--sf-outline-bg:var(--sf-rail-pane-bg,var(--wa-control-bg))] [--sf-outline-shadow:var(--sf-rail-pane-shadow,none)] " +
  "[--sf-border:var(--sf-rail-pane-line,transparent)] [--sf-surface-2:var(--sf-rail-pane-hover,var(--sf-surface-3))]"

/** The round buttons at the end of the top bar, and the user's initials: clear panes of glass, as the bar beside them. */
const TOP =
  "[--sf-outline-bg:var(--sf-top-pane-bg,var(--wa-control-bg))] [--sf-outline-shadow:var(--sf-top-pane-shadow,none)] " +
  "[--sf-surface-2:var(--sf-top-pane-hover,var(--sf-surface-3))]"

const example = () => toast("This is example data")

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/"
  const router = useRouter()
  const [searching, setSearching] = useState(false)
  const { groupId, itemId } = resolveActive(pathname)
  const group = NAV.find((g) => g.id === groupId)
  // the pages of a group whose pages have no button of their own
  const pages =
    group && group.items.length > 1 && !BUTTONS.some((b) => b.group === group.id && b.item) ? group.items : []
  const me = PEOPLE[0]!
  const looks = [...designItems("home1"), { separator: true as const }, 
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
    <div className="bg-bg text-fg relative isolate min-h-dvh overflow-x-clip font-sans">
      <div aria-hidden="true" className="fixed inset-0 -z-10 [background:var(--sf-page-ground,none)]" />
      <div
        className="mx-auto grid max-w-[1680px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 px-6 pt-5 max-sm:gap-x-2 max-sm:px-4 lg:grid-cols-[44px_minmax(0,1fr)_auto] pb-8 print:pb-0"
      >
        <Link
          href="/"
          aria-label="SuprForge UI home"
          className="focus-visible:ring-ring grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2"
        >
          <Orbit aria-hidden className="size-7" />
        </Link>
        <ScheduleBar
          className="max-lg:order-last max-lg:col-span-full"
          title="Your Schedule"
          events={EVENTS}
          from={DAY.from}
          to={DAY.to}
          now={DAY.now}
          onEventClick={example}
          day={
            <GlassButton size="lg" icon={<CalendarDays aria-hidden />} onClick={example} className="max-sm:hidden">
              {DAY.label}
            </GlassButton>
          }
          actions={
            <IconButton label="Open the schedule" size="lg" shape="pill" variant="outline" className="max-sm:hidden" onClick={example}>
              <ArrowUpRight aria-hidden className="size-4" />
            </IconButton>
          }
        />
        <div className={`flex items-center gap-1.5 max-lg:col-start-3 ${TOP}`}>
          <IconButton label="Search" size="lg" shape="pill" variant="outline" onClick={() => setSearching(true)}>
            <Search aria-hidden className="size-4" />
          </IconButton>
          <IconButton label="Notifications, 1 new" size="lg" shape="pill" variant="outline" onClick={example}>
            <span className="relative">
              <Bell aria-hidden className="size-4" />
              <span aria-hidden="true" className="bg-danger absolute -end-0.5 -top-0.5 size-1.5 rounded-full" />
            </span>
          </IconButton>
          <DropdownMenu
            align="end"
            trigger={
              <Button
                variant="unstyled"
                aria-label={`${me.name}, open user menu`}
                className="cursor-pointer rounded-full outline-none [box-shadow:var(--sf-top-pane-shadow,none)] focus-visible:[box-shadow:0_0_0_2px_var(--sf-ring)]"
              >
                <Avatar name={me.name} size="xl" tone="neutral" decorative />
              </Button>
            }
            items={[
              ...designItems("home1"), { separator: true as const }, { label: "Settings", onSelect: () => router.push("/settings") },
              { separator: true },
              { label: "Sign out", danger: true, onSelect: example },
            ]}
          />
        </div>
        <div className="flex gap-3 self-start max-lg:order-last max-lg:col-span-full lg:sticky lg:top-5 lg:flex-col lg:gap-8 lg:pt-3">
          <div className="max-lg:hidden">
            <IconButton label="Back" size="lg" shape="pill" variant="outline" onClick={() => router.back()}>
              <ArrowLeft aria-hidden className="size-4" />
            </IconButton>
          </div>
          <div className={`flex flex-wrap gap-0.5 lg:flex-col ${RAIL}`}>
            <nav aria-label="Main">
              <ul className="flex flex-wrap gap-0.5 lg:flex-col">
                {BUTTONS.map(({ label, href, icon: Icon, group: of, item }) => {
                  const here = of === groupId && (item === undefined || item === itemId)
                  return (
                  <li key={href} className={href === "/settings" ? "max-sm:hidden" : undefined}>
                    <IconButton
                      label={label}
                      title={label}
                      size="lg"
                      shape="pill"
                      variant={here ? "rail" : "outline"}
                      aria-current={here ? "page" : undefined}
                      render={<Link href={href} />}
                    >
                      <Icon aria-hidden className="size-4" />
                    </IconButton>
                  </li>
                  )
                })}
              </ul>
            </nav>
            <DropdownMenu
              align="start"
              trigger={
                <IconButton label="Look" title="Light, dark and skins" size="lg" shape="pill" variant="outline">
                  <Palette aria-hidden className="size-4" />
                </IconButton>
              }
              items={looks}
            />
          </div>
        </div>
        <main id="main" aria-label="Page" className="min-w-0 self-start pt-3 max-lg:order-last max-lg:col-span-full lg:col-span-2">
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
      <CommandMenu open={searching} onOpenChange={setSearching} />
    </div>
  )
}
