"use client"

/*
 * The frame of every page: the day in one dark bar on top, and a rail of buttons in one bar at the side (on a phone and a
 * tablet a row under the bar). It is made of kit parts and takes its look from the skin. The two frames before it,
 * `top-bar-shell.tsx` and SuprForge's own `dashboard-shell.tsx`, are kept: the layout in `src/app/(dashboard)` decides
 * which one is used.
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
  ArrowLeft,
  ArrowUpRight,
  Asterisk,
  Bell,
  Blocks,
  CalendarDays,
  ClipboardCheck,
  Folder,
  Landmark,
  LayoutGrid,
  List,
  LogOut,
  Palette,
  Search,
  Settings,
  SquareKanban,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState, type ReactNode } from "react"

import { FaceKey } from "@/designs/home3/components/face-key"
import { GlassBar } from "@/designs/home3/components/glass-bar"
import { ScheduleBar } from "@/designs/home3/components/schedule-bar"
import { SideNav, type SideNavItem } from "@/designs/home3/components/side-nav"
import { PEOPLE } from "@/designs/home3/data/example-data"
import {
  SCHEDULE,
  SCHEDULE_DAY,
  SCHEDULE_FROM,
  SCHEDULE_NOW,
  SCHEDULE_TICKS,
  SCHEDULE_TO,
  clock,
} from "@/designs/home3/data/schedule"

import { designItems } from "@/designs/switch"

import { APPEARANCE } from "./appearance"
import { AskDock } from "./ask-dock"
import { CommandMenu } from "./command-menu"
import { NAV, resolveActive } from "./nav"
import { setSideNav, useSideNav } from "./side-nav-state"
import { SKINS } from "./skins"

/** The rail. `group` is an entry of `NAV`; `item` is one page of it that has a button of its own. */
const RAIL: { label: string; href: string; icon: LucideIcon; group: string; item?: string }[] = [
  { label: "Home", href: "/", icon: LayoutGrid, group: "home", item: "overview" },
  { label: "Accounting", href: "/accounting", icon: Landmark, group: "home", item: "accounting" },
  { label: "Projects", href: "/projects", icon: Folder, group: "projects" },
  { label: "Tickets", href: "/tickets", icon: ClipboardCheck, group: "tickets" },
  { label: "Deployments", href: "/deployments", icon: Zap, group: "deployments" },
  { label: "People", href: "/people", icon: Users, group: "people" },
  { label: "Components", href: "/components", icon: Blocks, group: "components" },
]

/** A button of the rail. The chosen one has `aria-current`; `GlassBar` slides its key there. */
const RAIL_BUTTON = { variant: "segment", size: "lg", shape: "pill", className: "max-sm:size-9 max-sm:px-0" } as const

/** The icons of the chips over a page, by the id of the page in `NAV`. */
const PAGE_ICONS: Record<string, LucideIcon> = {
  board: SquareKanban,
  list: List,
  components: LayoutGrid,
  compositions: Blocks,
}

/** The same pages in the side menu, which some skins have in place of the rail. */
const SIDE_ITEMS: SideNavItem[] = [
  ...RAIL.map(({ label, href, icon: Icon }) => ({
    id: href,
    label,
    href,
    icon: <Icon aria-hidden />,
    render: <Link href={href} />,
  })),
  { id: "/settings", label: "Settings", href: "/settings", icon: <Settings aria-hidden />, render: <Link href="/settings" /> },
]

/*
 * Which menu a wide window has is the skin's choice: `--sf-side-nav-display: block` shows the side menu, `--sf-rail-display: none`
 * takes away the rail and what the side menu holds as well (mark, user). `--sf-frame-start` is the room the side menu needs;
 * what is fixed at the bottom of the window reads it too.
 */
const SIDE_NAV_ROOM =
  "lg:[--sf-frame-start:var(--sf-side-nav-space,0px)] lg:in-data-[side-nav=open]:[--sf-frame-start:var(--sf-side-nav-space-open,0px)]"

const example = () => toast("This is example data")

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/"
  const router = useRouter()
  const [searching, setSearching] = useState(false)
  const { groupId, itemId } = resolveActive(pathname)
  const group = NAV.find((g) => g.id === groupId)
  // the pages of a group whose pages have no button of their own
  const pages =
    group && group.items.length > 1 && !RAIL.some((b) => b.group === group.id && b.item) ? group.items : []
  const me = PEOPLE[0]!
  const team = PEOPLE.slice(1, 4)
  const sideOpen = useSideNav()
  const here = RAIL.find((b) => b.group === groupId && (b.item === undefined || b.item === itemId))
  const looks = [...designItems("home3"), { separator: true as const }, 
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
    <div className={`text-fg relative min-h-dvh overflow-x-clip bg-bg font-sans [background:var(--sf-page-ground,var(--sf-bg))] ${SIDE_NAV_ROOM} transition-[padding] duration-[var(--sf-duration-slow)] ease-[var(--sf-ease)] motion-reduce:transition-none lg:ps-[var(--sf-frame-start)] print:ps-0`}>
      <SideNav
        className="fixed inset-y-3 start-3 z-30 hidden lg:[display:var(--sf-side-nav-display,none)]"
        items={SIDE_ITEMS}
        value={groupId === "settings" ? "/settings" : (here?.href ?? null)}
        open={sideOpen}
        onOpenChange={setSideNav}
        brand={
          <Link href="/" aria-label="SuprForge UI home" className="text-fg focus-visible:ring-ring rounded-full outline-none focus-visible:ring-2">
            <Asterisk aria-hidden className="size-8" />
          </Link>
        }
        picture={<Avatar name={me.name} size="4xl" decorative />}
        name={me.name}
        detail={me.email}
        extra={
          <>
            <p className="mb-2 text-xs">Your team</p>
            <Link
              href="/people"
              aria-label={`Your team, ${PEOPLE.length - 1} people`}
              className="focus-visible:ring-ring rounded-pill flex w-fit items-center -space-x-2 outline-none focus-visible:ring-2"
            >
              {team.map((person) => (
                <span key={person.id} className="rounded-full bg-[var(--sf-side-nav-bg,var(--sf-surface))] p-0.5">
                  <Avatar name={person.name} size="lg" decorative />
                </span>
              ))}
              <span className="bg-fill text-on-fill grid size-10 place-items-center rounded-full text-xs">
                +{PEOPLE.length - 1 - team.length}
              </span>
            </Link>
          </>
        }
        actions={
          <>
            <IconButton label="Search" title="Search, Ctrl K" variant="ghost" shape="pill" onClick={() => setSearching(true)}>
              <Search aria-hidden />
            </IconButton>
            <DropdownMenu
              align="start"
              trigger={
                <IconButton label="Look" title="Light, dark and skins" variant="ghost" shape="pill">
                  <Palette aria-hidden />
                </IconButton>
              }
              items={looks}
            />
            <IconButton label="Sign out" title="Sign out" variant="ghost" shape="pill" onClick={() => router.push("/login")}>
              <LogOut aria-hidden />
            </IconButton>
          </>
        }
      />
      <div className="mx-auto max-w-[1680px] px-7 pt-5 pb-40 max-sm:px-4 max-sm:pb-48 print:pb-0">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:flex-nowrap lg:gap-x-9">
          <Link
            href="/"
            aria-label="SuprForge UI home"
            className="focus-visible:ring-ring grid size-11 shrink-0 place-items-center rounded-full outline-none focus-visible:ring-2 lg:[display:var(--sf-rail-display,grid)]"
          >
            <Asterisk aria-hidden className="size-9" />
          </Link>
          <div className="hidden lg:[display:var(--sf-side-nav-display,none)]">
            <IconButton label="Back" size="lg" variant="outline" onClick={() => router.back()}>
              <ArrowLeft aria-hidden />
            </IconButton>
          </div>
          <ScheduleBar
            className="flex-1 max-lg:order-last max-lg:basis-full"
            title="Your schedule"
            day={
              <Button variant="outline" size="lg" onClick={example}>
                <CalendarDays aria-hidden />
                {SCHEDULE_DAY}
              </Button>
            }
            action={
              <IconButton label="Open the calendar" variant="outline" size="lg" onClick={example}>
                <ArrowUpRight aria-hidden />
              </IconButton>
            }
            items={SCHEDULE.map(({ people, ...item }) => ({
              ...item,
              icon: (
                <span className="flex shrink-0 -space-x-2">
                  {people.map((name) => (
                    <FaceKey key={name} name={name} size="md" decorative />
                  ))}
                </span>
              ),
            }))}
            from={SCHEDULE_FROM}
            to={SCHEDULE_TO}
            now={SCHEDULE_NOW}
            ticks={SCHEDULE_TICKS}
            formatTime={clock}
            onSelect={example}
          />
          <div className="ms-auto flex shrink-0 items-center gap-1.5">
            <IconButton label="Notifications, 1 new" size="lg" variant="outline" onClick={example}>
              <span className="relative">
                <Bell aria-hidden />
                <span aria-hidden="true" className="bg-danger absolute -end-0.5 -top-0.5 size-1.5 rounded-full" />
              </span>
            </IconButton>
            <DropdownMenu
              align="end"
              trigger={
                <Button
                  variant="unstyled"
                  aria-label={`${me.name}, open user menu`}
                  className="focus-visible:ring-ring cursor-pointer rounded-full outline-none focus-visible:ring-2"
                >
                  <Avatar name={me.name} size="xl" decorative />
                </Button>
              }
              items={[
                ...designItems("home3"), { separator: true as const }, { label: "Settings", onSelect: () => router.push("/settings") },
                { label: "All components", onSelect: () => router.push("/components") },
                { separator: true },
                { label: "Sign out", danger: true, onSelect: () => router.push("/login") },
              ]}
            />
          </div>
        </header>
        <div className="mt-9 lg:grid lg:grid-cols-[var(--sf-rail-columns,44px_minmax(0,1fr))] lg:gap-x-9 max-sm:mt-5">
          <div className="top-5 flex flex-wrap items-center gap-1.5 self-start max-lg:mb-7 lg:[display:var(--sf-rail-display,flex)] lg:flex-col lg:pt-1 [@media(min-height:640px)]:lg:sticky">
            <div className="max-lg:hidden lg:mb-10">
              <IconButton label="Back" size="lg" variant="outline" onClick={() => router.back()}>
                <ArrowLeft aria-hidden />
              </IconButton>
            </div>
            <GlassBar variant="raised" className="lg:max-w-none">
              <div className="flex flex-wrap items-center p-1 sm:gap-0.5 lg:flex-col lg:gap-1.5">
                <nav aria-label="Main">
                  <ul className="flex flex-wrap sm:gap-0.5 lg:flex-col lg:gap-1.5">
                    {RAIL.map(({ label, href, icon: Icon, group: of, item }) => {
                      const here = of === groupId && (item === undefined || item === itemId)
                      return (
                        // on a phone the row has room for nine; the parts are in the user menu as well
                        <li key={href} className={href === "/components" ? "max-sm:hidden" : undefined}>
                          <IconButton
                            label={label}
                            title={label}
                            {...RAIL_BUTTON}
                            aria-current={here ? "page" : undefined}
                            render={<Link href={href} />}
                          >
                            <Icon aria-hidden />
                          </IconButton>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
                <IconButton label="Search" title="Search, Ctrl K" {...RAIL_BUTTON} onClick={() => setSearching(true)}>
                  <Search aria-hidden />
                </IconButton>
                <DropdownMenu
                  align="start"
                  trigger={
                    <IconButton label="Look" title="Light, dark and skins" {...RAIL_BUTTON}>
                      <Palette aria-hidden />
                    </IconButton>
                  }
                  items={looks}
                />
                <IconButton
                  label="Settings"
                  title="Settings"
                  {...RAIL_BUTTON}
                  aria-current={groupId === "settings" ? "page" : undefined}
                  render={<Link href="/settings" />}
                >
                  <Settings aria-hidden />
                </IconButton>
              </div>
            </GlassBar>
          </div>
          <main id="main" aria-label="Page" className="min-w-0">
            {pages.length > 0 ? (
              <GlassBar variant="raised" className="mb-6">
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
                        <span className="flex items-center gap-1.5 sm:px-1.5">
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
      </div>
      {/* the actions of chosen rows take its place */}
      <div className="[body:has([data-slot=selection-bar])_&]:hidden">
        <AskDock />
      </div>
      <CommandMenu open={searching} onOpenChange={setSearching} />
    </div>
  )
}
