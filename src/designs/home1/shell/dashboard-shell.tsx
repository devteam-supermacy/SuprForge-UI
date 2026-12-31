'use client'

/*
 * The dashboard's frame, the same as SuprForge's: top bar, icon rail, section column, page area, and the drawers on a
 * tablet or phone. Its colours come from the skin (`--sf-*` and `--wa-*`), so a new design never changes this file.
 */
import { toast } from "@/designs/home1/components/message-toast"
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react'
import { Boxes, CircleHelp, FolderKanban, House, LayoutGrid, LogOut, Rocket, Settings, SquareKanban, Users } from 'lucide-react'
import {
  Avatar, Button, DropdownMenu, IconButton, NavItem, ThemeToggle, Tooltip,
} from '@solonomous/solonomous-supr-ui'

import { APPEARANCE } from './appearance'
import { CommandMenu } from './command-menu'
import { MarkIcon } from './mark-icon'
import { useMenuScroll } from './menu-scroll'
import { NAV, resolveActive, type ActiveNav, type NavGlyphName } from './nav'
import { categoryOfPage, menuByCategory, type CategoryMenu, type NavPart } from './nav-categories'
import { SkinSwitch } from './skin-switch'

/* ---- Class strings (every class is a literal; a string is joined from literal parts, never built from a value) ---- */

/** The grid: collapsed `64px 1fr`, expanded `160px 280px 1fr`; tablet 184px; phone one column; horizontal layout one column. */
const SHELL_CLASS = [
  'group/shell grid h-dvh min-h-0 text-fg font-(family-name:--wa-font-shell)',
  '[--shell-topbar-h:60px] [background:linear-gradient(var(--wa-panel),var(--wa-panel)),var(--sf-bg)]',
  "grid-cols-[64px_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] [grid-template-areas:'topbar_topbar'_'micro_main']",
  'transition-[grid-template-columns] duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
  "data-[micro-expanded=true]:grid-cols-[160px_280px_minmax(0,1fr)] data-[micro-expanded=true]:[grid-template-areas:'topbar_topbar_topbar'_'micro_panel_main']",
  "[@media(min-width:641px)_and_(max-width:1024px)]:grid-cols-[64px_minmax(0,1fr)] [@media(min-width:641px)_and_(max-width:1024px)]:[grid-template-areas:'topbar_topbar'_'micro_main']",
  "[@media(min-width:641px)_and_(max-width:1024px)]:data-[micro-expanded=true]:grid-cols-[184px_minmax(0,1fr)] [@media(min-width:641px)_and_(max-width:1024px)]:data-[micro-expanded=true]:[grid-template-areas:'topbar_topbar'_'micro_main']",
  "[@media(max-width:640px)]:grid-cols-[minmax(0,1fr)] [@media(max-width:640px)]:[grid-template-areas:'topbar'_'main']",
  "[@media(max-width:640px)]:data-[micro-expanded=true]:grid-cols-[minmax(0,1fr)] [@media(max-width:640px)]:data-[micro-expanded=true]:[grid-template-areas:'topbar'_'main']",
  "min-[641px]:[html[data-shell-layout=horizontal]_&]:grid-cols-[minmax(0,1fr)] min-[641px]:[html[data-shell-layout=horizontal]_&]:[grid-template-areas:'topbar'_'main']",
].join(' ')

/** The top bar region: transparent over the gutter tone; the drawer tint (tablet) or an opaque bar (phone) while a drawer is open. */
const TOPBAR_REGION_CLASS = [
  '[grid-area:topbar] sticky top-0 z-50 overflow-x-clip bg-transparent',
  '[@media(min-width:641px)_and_(max-width:1024px)]:group-data-[drawer-open=true]/shell:bg-(--wa-drawer-bg)',
  '[@media(max-width:640px)]:group-data-[drawer-open=true]/shell:bg-(--wa-panel)',
].join(' ')

const TOPBAR_CLASS =
  'flex items-center gap-[12px] h-(--shell-topbar-h) px-[16px] [@media(max-width:767px)]:gap-[8px] [@media(max-width:767px)]:px-[12px]'

/** The brand block gives way when the bar is full: its name ellipsizes instead of pushing the user menu off screen. */
const BRAND_CLASS = [
  'relative flex flex-[0_1_auto] items-center gap-[8px] pe-[12px] min-w-0',
  'after:absolute after:end-0 after:inset-y-[4px] after:w-px after:bg-(--wa-line)',
  '[@media(max-width:640px)]:gap-[6px] [@media(max-width:640px)]:pe-[8px] [@media(max-width:640px)]:after:hidden',
].join(' ')

/** Tablet with the drawer open: the bar's bare controls (brand switch, theme toggle) take the drawer's text tokens. The bell does not . */
const BAR_DRAWER_TOKENS = [
  '[@media(min-width:641px)_and_(max-width:1024px)]:group-data-[drawer-open=true]/shell:[--sf-fg:var(--wa-drawer-fg)]',
  '[@media(min-width:641px)_and_(max-width:1024px)]:group-data-[drawer-open=true]/shell:[--sf-fg-muted:var(--wa-drawer-fg-muted)]',
  '[@media(min-width:641px)_and_(max-width:1024px)]:group-data-[drawer-open=true]/shell:[--sf-ring:var(--wa-drawer-ring)]',
].join(' ')

/** Chip tokens of the two bar pills (workspace name, user): the glass control fill, line and text. */
const PILL_TOKENS =
  '[--sf-chip-fill:var(--wa-control-bg)] [--sf-chip-fg:var(--sf-fg)] [--sf-chip-border:var(--wa-line)] [--sf-chip-hover:var(--wa-control-bg)]'

const WORKSPACE_PILL_CLASS = [
  PILL_TOKENS,
  '[--sf-control-leading:1.5] min-h-[29.5px] py-[4px] px-[10px] text-[13px] font-(family-name:--wa-font-shell) min-w-0',
  'hover:border-(--sf-border-strong) [@media(max-width:767px)]:max-w-[96px] [@media(max-width:640px)]:px-[8px]',
].join(' ')

const USER_PILL_CLASS = [
  PILL_TOKENS,
  '[--sf-control-leading:normal] gap-[8px] py-[4px] ps-[4px] pe-[10px] font-(family-name:--wa-font-shell) [@media(max-width:1024px)]:p-[2px]',
].join(' ')

const CHEVRON_CLASS = 'text-[10px] font-medium leading-[15px] text-fg-muted [@media(max-width:767px)]:hidden'

const SEARCH_CLASS = [
  'relative flex flex-auto items-center gap-[8px] min-w-0 max-w-[640px] h-[40px] px-[14px] rounded-full',
  'border border-(--wa-line) bg-(--wa-control-bg) transition-[border-color] duration-150 hover:border-(--sf-border-strong)',
  'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--sf-ring)',
  '[@media(max-width:640px)]:flex-[0_0_40px] [@media(max-width:640px)]:p-0 [@media(max-width:640px)]:justify-center',
].join(' ')

const SEARCH_TRIGGER_CLASS = [
  'flex-1 min-w-0 cursor-text text-start text-[14px] leading-[21px] font-normal font-(family-name:--wa-font-shell) text-fg-muted outline-none',
  '[@media(max-width:640px)]:absolute [@media(max-width:640px)]:inset-0 [@media(max-width:640px)]:rounded-full',
].join(' ')

/** The rail's toggle: a ghost pill icon button that reads muted, shows no hover fill and takes the brand fill while a menu surface is open. */
const TOGGLE_CLASS = [
  '[--sf-control-h-md:36px] [--sf-fg:var(--sf-fg-muted)] [--sf-surface-2:transparent] [--spacing:4px] ms-[4px] me-[12px] [@media(max-width:767px)]:mx-0',
  'min-[641px]:[html[data-shell-layout=horizontal]_&]:hidden',
].join(' ')

const THEME_TOGGLE_CLASS = [
  'relative [--sf-control-h-md:36px] [--sf-surface-2:color-mix(in_oklab,var(--sf-fg)_6%,transparent)]',
  BAR_DRAWER_TOKENS,
].join(' ')

/** The rail region: a sticky 64 px (or labelled) column; on phones a left drawer 160 px wide. */
const RAIL_REGION_CLASS = [
  '[grid-area:micro] sticky top-(--shell-topbar-h) h-[calc(100dvh_-_var(--shell-topbar-h))] z-5 bg-transparent',
  'min-[641px]:[html[data-shell-layout=horizontal]_&]:hidden min-[641px]:[html[data-shell-layout=both]_&]:h-auto',
  '[@media(max-width:640px)]:fixed [@media(max-width:640px)]:start-0 [@media(max-width:640px)]:w-[160px] [@media(max-width:640px)]:z-47',
  '[@media(max-width:640px)]:flex [@media(max-width:640px)]:flex-col [@media(max-width:640px)]:invisible [@media(max-width:640px)]:[transform:translateX(-100%)]',
  '[@media(max-width:640px)]:[transition:transform_200ms_cubic-bezier(0.2,0.7,0.2,1),visibility_0s_linear_200ms]',
  '[@media(max-width:640px)]:[background:var(--wa-drawer-bg)] [@media(max-width:640px)]:[box-shadow:var(--sf-shadow-3)]',
  '[@media(max-width:640px)]:[--sf-fg:var(--wa-drawer-fg)] [@media(max-width:640px)]:[--sf-fg-muted:var(--wa-drawer-fg-muted)] [@media(max-width:640px)]:[--sf-ring:var(--wa-drawer-ring)]',
  '[@media(max-width:640px)]:group-data-[micro-open=true]/shell:visible [@media(max-width:640px)]:group-data-[micro-open=true]/shell:[transform:none]',
  '[@media(max-width:640px)]:group-data-[micro-open=true]/shell:[transition:transform_200ms_cubic-bezier(0.2,0.7,0.2,1),visibility_0s]',
  /* The two drawers read as one surface: while both are open the rail's shadow would fall across the panel's lit item. */
  '[@media(max-width:640px)]:group-data-[micro-open=true]/shell:group-data-[component-panel-open=true]/shell:[box-shadow:none]',
  '[@media(max-width:640px)]:motion-reduce:[transition:none] [@media(max-width:640px)]:group-data-[micro-open=true]/shell:motion-reduce:[transition:none]',
  /* Tablet, while the section drawer is open beside it: the rail stays above the scrim on the
     drawer's surface and tokens, as the top bar does there, so the open column and the category that opened it read as
     one menu and the rail's focused link stays in sight. */
  '[@media(min-width:641px)_and_(max-width:1024px)]:group-data-[component-panel-open=true]/shell:z-47 [@media(min-width:641px)_and_(max-width:1024px)]:group-data-[component-panel-open=true]/shell:[background:var(--wa-drawer-bg)]',
  '[@media(min-width:641px)_and_(max-width:1024px)]:group-data-[component-panel-open=true]/shell:[--sf-fg:var(--wa-drawer-fg)] [@media(min-width:641px)_and_(max-width:1024px)]:group-data-[component-panel-open=true]/shell:[--sf-fg-muted:var(--wa-drawer-fg-muted)] [@media(min-width:641px)_and_(max-width:1024px)]:group-data-[component-panel-open=true]/shell:[--sf-ring:var(--wa-drawer-ring)]',
].join(' ')

const RAIL_NAV_CLASS = [
  'flex flex-col items-center h-full py-[12px] px-[4px]',
  '[@media(max-width:640px)]:items-stretch [@media(max-width:640px)]:px-[8px] [@media(max-width:640px)]:h-auto',
  '[@media(max-width:640px)]:flex-[1_1_auto] [@media(max-width:640px)]:min-h-0 [@media(max-width:640px)]:overflow-y-auto',
].join(' ')

/** The Teal/Orange holder in the phone rail drawer; hidden everywhere else. */
const DRAWER_BRAND_CLASS = [
  'hidden [@media(max-width:640px)]:flex [@media(max-width:640px)]:flex-none',
  '[@media(max-width:640px)]:pt-[12px] [@media(max-width:640px)]:px-[8px] [@media(max-width:640px)]:pb-[calc(12px_+_env(safe-area-inset-bottom,0px))]',
].join(' ')

/** The section column: the third grid column on desktop; a left drawer on tablets (280 px) and phones (beside the rail). */
const PANEL_REGION_CLASS = [
  '[grid-area:panel] sticky top-(--shell-topbar-h) h-[calc(100dvh_-_var(--shell-topbar-h))] hidden bg-transparent group-data-[micro-expanded=true]/shell:block',
  'after:absolute after:start-0 after:inset-y-[10px] after:w-px after:rounded-full after:bg-(--wa-line) after:pointer-events-none',
  'min-[1025px]:[html[data-shell-layout=both]_&]:h-auto min-[641px]:[html[data-shell-layout=horizontal]_&]:hidden',
  '[@media(max-width:1024px)]:block [@media(max-width:1024px)]:fixed [@media(max-width:640px)]:start-0 [@media(max-width:1024px)]:z-46',
  /* Tablet: the drawer starts past the rail (64 px, or 184 px labelled), as the phone's starts past its rail drawer; it
     covered the rail, and with it the focused link that opened it. */
  '[@media(min-width:641px)_and_(max-width:1024px)]:start-[64px] [@media(min-width:641px)_and_(max-width:1024px)]:group-data-[micro-expanded=true]/shell:start-[184px]',
  '[@media(max-width:1024px)]:invisible [@media(max-width:1024px)]:[transform:translateX(-100%)]',
  '[@media(max-width:1024px)]:[transition:transform_200ms_cubic-bezier(0.2,0.7,0.2,1),visibility_0s_linear_200ms]',
  '[@media(max-width:1024px)]:[background:var(--wa-drawer-bg)] [@media(max-width:1024px)]:[box-shadow:var(--sf-shadow-3)] [@media(max-width:1024px)]:overflow-x-hidden',
  '[@media(max-width:1024px)]:[--sf-fg:var(--wa-drawer-fg)] [@media(max-width:1024px)]:[--sf-fg-muted:var(--wa-drawer-fg-muted)] [@media(max-width:1024px)]:[--sf-ring:var(--wa-drawer-ring)]',
  '[@media(min-width:641px)_and_(max-width:1024px)]:w-[280px] [@media(max-width:640px)]:w-[calc(100vw_-_160px)]',
  '[@media(max-width:1024px)]:group-data-[component-panel-open=true]/shell:visible [@media(max-width:1024px)]:group-data-[component-panel-open=true]/shell:[transform:none]',
  '[@media(max-width:1024px)]:group-data-[component-panel-open=true]/shell:[transition:transform_200ms_cubic-bezier(0.2,0.7,0.2,1),visibility_0s]',
  '[@media(max-width:640px)]:group-data-[micro-open=true]/shell:start-[160px]',
  '[@media(max-width:1024px)]:motion-reduce:[transition:none] [@media(max-width:1024px)]:group-data-[component-panel-open=true]/shell:motion-reduce:[transition:none]',
].join(' ')

/** A decorative brand-fill disc (the section icon): no library counterpart. */
const BRAND_DISC_CLASS =
  'grid place-items-center size-[44px] flex-none rounded-full [background:var(--wa-gg-bg)] [box-shadow:var(--wa-gg-shadow)] text-(color:--wa-gg-fg) [backdrop-filter:var(--sf-mat-backdrop-control,none)]'

/** A part's heading in the section column: the original's all-sections group heading, as it was. */
const PART_HEADING_CLASS = 'mb-[6px] ms-[8px] font-semibold text-[11px] leading-[1.4] tracking-[0.06em] uppercase text-fg-muted'
/** A category's heading in the all-sections list: the level above the parts, so it takes the full text colour. */
const CATEGORY_HEADING_CLASS = 'mb-[8px] ms-[8px] font-semibold text-[14px] leading-[1.4] text-fg'

/** A two-word category name in the labelled rail (MC-6, "Project Management"): two lines inside the 36 px row, where one
 *  line would run past the 160 px rail; a one-word name keeps the original's single line. */
const RAIL_TWO_LINES_CLASS = '[&>span:nth-child(2)]:whitespace-normal [&>span:nth-child(2)]:leading-[16px]'

/** In the rail below 1025 px, the category the open menu shows when it is not the page's: the rail's own hover tint, kept. */
const RAIL_SHOWN_CLASS = 'aria-expanded:bg-[color-mix(in_oklab,var(--sf-fg)_6%,transparent)] aria-expanded:text-fg'

/** The rounded dotted well the page renders in. */
const CANVAS_CLASS = [
  'relative [grid-area:main] overflow-auto min-w-0 min-h-0 m-[10px] rounded-[calc(var(--sf-radius-overlay)_+_2px)] border border-(--wa-line)',
  'bg-(--sf-bg) bg-[radial-gradient(900px_circle_at_12%_0%,var(--wa-well-highlight),transparent_60%),radial-gradient(circle,var(--wa-dot)_1px,transparent_1px)] bg-size-[auto,24px_24px]',
  '*:rounded-[calc(var(--sf-radius-overlay)_+_1px)] [@media(max-width:1024px)]:group-data-[drawer-open=true]/shell:overflow-hidden',
].join(' ')

/** The drawer scrim: the ink fill with its 2 px blur (both tokens); only below 1025 px and only while a drawer is open. */
const BACKDROP_CLASS = [
  'fixed inset-0 z-45 [background:var(--wa-scrim)] [backdrop-filter:var(--wa-scrim-backdrop)] cursor-pointer',
  'opacity-0 pointer-events-none transition-opacity duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none',
  'group-data-[drawer-open=true]/shell:opacity-100 group-data-[drawer-open=true]/shell:pointer-events-auto min-[1025px]:hidden',
].join(' ')

const GLYPH: Record<NavGlyphName, ReactNode> = {
  home: <House size={20} strokeWidth={1.7} />,
  projects: <FolderKanban size={20} strokeWidth={1.7} />,
  tickets: <SquareKanban size={20} strokeWidth={1.7} />,
  deployments: <Rocket size={20} strokeWidth={1.7} />,
  people: <Users size={20} strokeWidth={1.7} />,
  components: <Boxes size={20} strokeWidth={1.7} />,
  settings: <Settings size={20} strokeWidth={1.7} />,
}

/** The column fills when a menu is open. */
function SidebarPanelIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg className="size-[18px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <line x1="9" y1="4" x2="9" y2="20" />
      {expanded ? <rect x="3" y="4" width="6" height="16" rx="2.5" fill="currentColor" opacity="0.18" stroke="none" /> : null}
    </svg>
  )
}
function PlusGlyph() {
  return <svg className="size-[14px]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
}
function SearchGlyph() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
}

type ToggleSurface = 'rail-expand' | 'component-panel' | 'micro-drawer'
function resolveToggleSurface(): ToggleSurface {
  if (window.matchMedia('(max-width: 640px)').matches) return 'micro-drawer'
  if (window.matchMedia('(max-width: 1024px)').matches) return 'component-panel'
  return 'rail-expand'
}
/** The surface the toggle drives at the current width, as state, so its name and `aria-expanded` follow the breakpoint
 *  (the original reports the desktop rail's state on phones and tablets: "Collapse sidebar", expanded, drawer closed). */
function subscribeSurface(cb: () => void) {
  const queries = [window.matchMedia('(max-width: 640px)'), window.matchMedia('(max-width: 1024px)')]
  for (const q of queries) q.addEventListener('change', cb)
  return () => { for (const q of queries) q.removeEventListener('change', cb) }
}
const serverSurface = (): ToggleSurface => 'rail-expand'

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/'
  const router = useRouter()
  const [microExpanded, setMicroExpanded] = useState(true)
  const [componentPanelOpen, setComponentPanelOpen] = useState(false)
  const [microDrawerOpen, setMicroDrawerOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const active = useMemo(() => resolveActive(pathname), [pathname])
  // the menu this session may see
  const menu = menuByCategory(NAV)
  const hereId = categoryOfPage(active)?.id
  const here = menu.find((m) => m.category.id === hereId)
  // Below 1025 px (the menu is drawers): the category picked on the rail, shown instead of the page's until a page is opened
  const surface = useSyncExternalStore(subscribeSurface, resolveToggleSurface, serverSurface)
  const drawers = surface !== 'rail-expand'
  const [pickedId, setPickedId] = useState<string | null>(null)
  const shown = (drawers && menu.find((m) => m.category.id === pickedId)) || here
  // On a page no category holds, the section panel lists every category with its pages.
  const showAll = !shown

  // A link in the phone/tablet menu changes the page behind it, so the menu closes with it (shell.tsx l.198). Reset
  // while rendering when the path changes (React's "adjusting state when a prop changes"), not in an effect after commit.
  const [shownPath, setShownPath] = useState(pathname)
  if (shownPath !== pathname) {
    setShownPath(pathname)
    setPickedId(null)
    setComponentPanelOpen(false)
    setMicroDrawerOpen(false)
  }
  // Growing past a breakpoint closes drawers that no longer apply (shell.tsx l.207).
  useEffect(() => {
    const tablet = window.matchMedia('(max-width: 1024px)')
    const mobile = window.matchMedia('(max-width: 640px)')
    const onTablet = () => { if (!tablet.matches) setComponentPanelOpen(false) }
    const onMobile = () => { if (!mobile.matches) setMicroDrawerOpen(false) }
    tablet.addEventListener('change', onTablet)
    mobile.addEventListener('change', onMobile)
    return () => { tablet.removeEventListener('change', onTablet); mobile.removeEventListener('change', onMobile) }
  }, [])
  // Below 1025 px: the rail link that opened the column (its focus comes back there on Escape), and the sidebar toggle
  // (where it comes back on a phone, whose rail closes too, and after the toggle opened the menu)
  const openedFrom = useRef<HTMLElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen((o) => !o) }
      if (e.key === 'Escape') {
        const at = resolveToggleSurface()
        // the focus is in a drawer that closes now: the column, and on a phone the rail as well
        const inDrawer = at !== 'rail-expand' && !!document.activeElement?.closest(at === 'micro-drawer' ? '#wa-section-nav, #wa-primary-nav' : '#wa-section-nav')
        setComponentPanelOpen(false)
        setMicroDrawerOpen(false)
        if (inDrawer) {
          const from = openedFrom.current
          const back = at === 'component-panel' && from?.isConnected ? from : toggleRef.current
          back?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const drawerOpen = componentPanelOpen || microDrawerOpen
  const onToggle = useCallback(() => {
    const surface = resolveToggleSurface()
    // the menu opens on the page's own category, not on the one picked the last time it was open
    if (!drawerOpen) setPickedId(null)
    openedFrom.current = null
    if (surface === 'micro-drawer') {
      setMicroDrawerOpen((prev) => { setComponentPanelOpen(!prev); return !prev })
    } else if (surface === 'component-panel') {
      setComponentPanelOpen((p) => !p)
    } else {
      setMicroExpanded((p) => !p)
    }
  }, [drawerOpen])
  const closeDrawers = useCallback(() => { setComponentPanelOpen(false); setMicroDrawerOpen(false) }, [])
  /** A click on a rail category: its first page opens, and a collapsed rail expands. In the drawers, a category with
   *  several pages shows them there and opens none; one with one page opens it, and the menu closes. */
  const onCategory = (event: MouseEvent, category: CategoryMenu) => {
    if (!drawers) { setMicroExpanded(true); return }
    // a click for a new tab or window is the browser's
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!hasPages(category)) { closeDrawers(); return }
    event.preventDefault()
    setPickedId(category.category.id)
    setComponentPanelOpen(true)
    openedFrom.current = event.currentTarget as HTMLElement
    setFocusRequest((n) => n + 1)
  }
  const panel = useMenuScroll<HTMLDivElement>({
    category: shown?.category.id,
    page: pathname,
    open: drawers ? componentPanelOpen : microExpanded,
  })
  // A category opened from the rail below 1025 px takes the focus into its column: the page you are on, else its first
  // page. The scroll is left to useMenuScroll, so the page never moves.
  const [focusRequest, setFocusRequest] = useState(0)
  useEffect(() => {
    if (focusRequest === 0) return
    const nav = panel.current?.querySelector('nav')
    const target = nav?.querySelector<HTMLElement>('[aria-current="page"]') ?? nav?.querySelector<HTMLElement>('a[href]')
    target?.focus({ preventScroll: true })
  }, [focusRequest, panel])
  const toggleExpanded = surface === 'micro-drawer' ? microDrawerOpen : surface === 'component-panel' ? componentPanelOpen : microExpanded
  const toggleLabel =
    surface === 'micro-drawer' ? (microDrawerOpen ? 'Close sidebar' : 'Open sidebar')
    : surface === 'component-panel' ? (componentPanelOpen ? 'Close components panel' : 'Open components panel')
    : microExpanded ? 'Collapse sidebar' : 'Expand sidebar'
  // The rail's items are the labelled rows when the rail is expanded and in the phone drawer (which always labels them).
  const railCollapsed = !microExpanded && surface !== 'micro-drawer'

  return (
    <div
      className={SHELL_CLASS}
      data-testid="wa-shell"
      data-layout="vertical"
      data-micro-expanded={microExpanded ? 'true' : 'false'}
      data-component-panel-open={componentPanelOpen ? 'true' : 'false'}
      data-micro-open={microDrawerOpen ? 'true' : 'false'}
      data-drawer-open={drawerOpen ? 'true' : 'false'}
    >
      <header className={TOPBAR_REGION_CLASS} data-testid="shell-header">
        <div className={TOPBAR_CLASS}>
          <div className={BRAND_CLASS}>
            <Link href="/" className="flex items-center flex-none text-fg" aria-label="SuprForge UI home">
              <span className="flex items-center gap-[6px] [@media(max-width:767px)]:hidden" aria-hidden="true">
                <MarkIcon size={20} />
                <span className="text-[19px] font-semibold leading-[20px] tracking-[-0.02em]">SuprForge UI</span>
              </span>
              <MarkIcon className="hidden [@media(max-width:767px)]:block" size={17} />
            </Link>
            <WorkspaceMenu />
          </div>

          <Button
            variant="cta"
            size="compact"
            className="ms-[8px] [@media(max-width:1279px)]:w-[32px] [@media(max-width:1279px)]:[--sf-button-px:0px]"
            aria-label="New ticket"
            title="New ticket"
            onClick={() => router.push('/tickets?new=1')}
          >
            <PlusGlyph />
            <span className="[@media(max-width:1279px)]:hidden">New</span>
          </Button>
          <IconButton
            variant="ghost"
            shape="pill"
            selected="cta"
            label={toggleLabel}
            className={TOGGLE_CLASS}
            data-testid="shell-sidebar-toggle"
            ref={toggleRef}
            onClick={onToggle}
            title={toggleLabel}
            aria-expanded={toggleExpanded}
            aria-controls={surface === 'component-panel' ? 'wa-section-nav' : 'wa-primary-nav wa-section-nav'}
            data-active={microExpanded || drawerOpen ? 'true' : 'false'}
          >
            <SidebarPanelIcon expanded={microExpanded || drawerOpen} />
          </IconButton>
          <div className={SEARCH_CLASS}>
            <span className="flex text-fg-muted [@media(max-width:640px)]:me-[22px]" aria-hidden="true"><SearchGlyph /></span>
            <Button variant="unstyled" className={SEARCH_TRIGGER_CLASS} aria-label="Search" aria-haspopup="dialog" onClick={() => setPaletteOpen(true)} data-testid="topbar-search">
              <span className="[@media(max-width:1024px)]:hidden">Search</span>
            </Button>
          </div>
          <div className="flex items-center gap-[8px] ms-auto flex-none [@media(max-width:640px)]:gap-[2px]">
            <span className={`contents [@media(max-width:640px)]:hidden ${BAR_DRAWER_TOKENS}`}>
              <SkinSwitch />
            </span>
            <ThemeToggle shape="pill" options={APPEARANCE} className={THEME_TOGGLE_CLASS} />
            <UserMenu />
          </div>
        </div>
      </header>

      <aside className={RAIL_REGION_CLASS} id="wa-primary-nav" aria-label="Primary navigation" data-testid="shell-rail">
        <nav className={RAIL_NAV_CLASS} aria-label="Primary navigation" data-expanded={microExpanded ? 'true' : 'false'}>
          <ul className="flex flex-col gap-[8px] w-full items-center">
            {menu.map((m) => {
              const { category, href } = m
              const link = (
                <NavItem
                  render={
                    <Link
                      href={href}
                      aria-label={category.label}
                      data-testid={`rail-${category.id}`}
                      className={`[--spacing:4px] ${category.id === hereId ? '' : RAIL_SHOWN_CLASS} ${category.label.includes(' ') ? RAIL_TWO_LINES_CLASS : ''}`}
                      onClick={(e) => onCategory(e, m)}
                      {...(drawers && hasPages(m) ? { 'aria-controls': 'wa-section-nav', 'aria-expanded': componentPanelOpen && shown === m } : {})}
                    />
                  }
                  size="rail"
                  selected="cta"
                  hover="tint"
                  focus="outline"
                  icon={GLYPH[category.icon]}
                  label={category.label}
                  active={category.id === hereId}
                  collapsed={railCollapsed}
                />
              )
              return (
                <li key={category.id} className="w-full flex justify-center">
                  {microExpanded ? link : <Tooltip content={category.label} side="right"><span className="flex [@media(max-width:640px)]:w-full">{link}</span></Tooltip>}
                </li>
              )
            })}
          </ul>
        </nav>
        <div className={DRAWER_BRAND_CLASS}><SkinSwitch /></div>
      </aside>

      <aside className={PANEL_REGION_CLASS} id="wa-section-nav" aria-label="Section navigation" data-testid="shell-sidebar">
        <div ref={panel} className="relative flex flex-col h-full overflow-y-auto py-[24px] px-[20px] animate-sf-slide-in-start motion-reduce:animate-none" key={shown?.category.id ?? 'menu'} data-submenu-mode={shown ? 'group' : 'menu'}>
          <header className="flex items-center gap-[12px] pb-[16px] mb-[20px] border-b border-(--wa-line)">
            <span className={BRAND_DISC_CLASS} aria-hidden="true">{shown ? GLYPH[shown.category.icon] : <LayoutGrid size={22} strokeWidth={1.7} />}</span>
            <div>
              <h2 className="font-semibold text-[20px] leading-[24px] tracking-[-0.4px] text-fg">{shown ? shown.category.label : 'Menu'}</h2>
              <p className="mt-[4px] font-normal text-[14px] leading-[1.4] text-fg-muted">{shown ? shown.category.tagline : 'Everything you can open'}</p>
            </div>
          </header>
          <nav className="flex flex-col gap-[20px]" aria-label={showAll ? 'All sections' : `${shown.category.label} sections`}>
            {showAll
              ? menu.map(({ category, parts }) => (
                  <section key={category.id}>
                    <h3 className={CATEGORY_HEADING_CLASS}>{category.label}</h3>
                    <div className="flex flex-col gap-[12px]">
                      {parts.map((p) => <MenuPart key={p.id} part={p} heading="h4" active={active} onFollow={closeDrawers} />)}
                    </div>
                  </section>
                ))
              : shown.parts.map((p) => <MenuPart key={p.id} part={p} heading="h3" active={active} onFollow={closeDrawers} />)}
          </nav>
        </div>
      </aside>

      <main className={CANVAS_CLASS} id="main" aria-label="Dashboard content">
        {children}
      </main>

      <Button
        variant="unstyled"
        className={BACKDROP_CLASS}
        aria-label="Close menus"
        aria-hidden={drawerOpen ? undefined : true}
        tabIndex={drawerOpen ? 0 : -1}
        onClick={closeDrawers}
        data-testid="shell-backdrop"
      />

      <CommandMenu open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  )
}

/** Whether a category has more than one page to choose from. */
const hasPages = (m: CategoryMenu) => m.parts.length > 1 || m.parts.some((p) => p.items.length > 1)

/* ---- One part of a category in the section column (nav-categories.ts MC-3, MC-4): its heading, when it has one, then its
 * pages. Following one closes the drawers, also the page you are on, which changes no address. ---- */
function MenuPart({ part, heading: Heading, active, onFollow }: { part: NavPart; heading: 'h3' | 'h4'; active: ActiveNav; onFollow: () => void }) {
  const headingId = useId()
  return (
    <section>
      {part.heading ? <Heading id={headingId} className={PART_HEADING_CLASS}>{part.heading}</Heading> : null}
      <ul className="flex flex-col gap-[2px]" aria-labelledby={part.heading ? headingId : undefined}>
        {part.items.map((i) => (
          <li key={i.id}>
            <NavItem render={<Link href={i.href} />} size="submenu" selected="cta" hover="tint" focus="outline" label={i.label} active={part.groupId === active.groupId && i.id === active.itemId} onClick={onFollow} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The workspace menu: example data. */
function WorkspaceMenu() {
  return (
    <DropdownMenu
      material="glass"
      trigger={
        <Button variant="chip" size="none" className={`${WORKSPACE_PILL_CLASS} gap-1.5`}>
          <span className="truncate">Acme Studio</span>
          <span className={CHEVRON_CLASS} aria-hidden="true">▾</span>
        </Button>
      }
      items={[
        { label: 'Acme Studio', current: true, onSelect: () => toast('This is example data') },
        { label: 'Northwind Labs', onSelect: () => toast('This is example data') },
      ]}
    />
  )
}

/** The user menu: example data. */
function UserMenu() {
  const router = useRouter()
  const name = 'Ananya Rao'
  const role = 'Admin'
  return (
    <DropdownMenu
      align="end"
      material="glass"
      trigger={
        <Button variant="chip" shape="pill" size="none" className={USER_PILL_CLASS} aria-label={`${name}, ${role}, open user menu`}>
          <Avatar name={name} initials="A" tone="cta" size="pill" decorative />{' '}
          <span className="flex flex-col items-start min-w-0 text-start [@media(max-width:1024px)]:hidden">
            <span className="font-semibold text-[13px] leading-[1.15] text-fg">{name}</span>{' '}
            <span className="mt-[3px] font-medium text-[11px] leading-[1.15] text-fg-muted">{role}</span>
          </span>
          <span className={CHEVRON_CLASS} aria-hidden="true">▾</span>
        </Button>
      }
      items={[
        { label: 'Settings', icon: <Settings size={16} />, onSelect: () => router.push('/settings') },
        { label: 'All components', icon: <CircleHelp size={16} />, onSelect: () => router.push('/components') },
        { separator: true },
        { label: 'Sign out', icon: <LogOut size={16} />, danger: true, onSelect: () => toast('This is example data') },
      ]}
    />
  )
}
