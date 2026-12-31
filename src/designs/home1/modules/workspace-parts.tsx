"use client"

/* What the pages of the Workspace are put together from, so that they all read alike. */
import { Avatar, Badge, IconButton, PageHeader } from "@solonomous/solonomous-supr-ui"
import {
  Bell,
  Bookmark,
  Calendar,
  Droplet,
  Flag,
  Flame,
  Folder,
  Hourglass,
  LayoutGrid,
  MessageCircle,
  Moon,
  Phone,
  Play,
  SlidersHorizontal,
  Star,
  TriangleAlert,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { useRef, type ReactNode } from "react"

import { toast } from "@/designs/home1/components/message-toast"
import { DotFigure } from "@/designs/home1/components/dot-figure"
import { FilterChips } from "@/designs/home1/components/filter-chips"

/** The page on the left, one thing in detail on the right. */
export const PAGE_GRID = "grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_380px]"

/** On a narrow screen the panel stands below the cards: choosing a card then goes to it. */
export function usePanel() {
  const panel = useRef<HTMLDivElement>(null)
  const show = () => {
    const box = panel.current?.getBoundingClientRect()
    if (box && (box.top > window.innerHeight * 0.7 || box.bottom < 80)) panel.current?.scrollIntoView({ block: "start" })
  }
  return [panel, show] as const
}

export const example = () => toast("This is example data")
export const Mark = ({ className }: { className: string }) => (
  <span aria-hidden="true" className={`size-1.5 rounded-full ${className}`} />
)

/** The few figures in the head of a page, far apart where there is room. A rise glows, a fall is a quiet pill. */
export const Figures = ({ items }: { items: { value: number | string; label: string; change?: number }[] }) => (
  <ul className="flex flex-wrap gap-x-7 gap-y-3 @[57rem]:gap-x-[4.5rem] @[76rem]:gap-x-24 [--sf-danger-soft:var(--sf-figure-fall-bg,var(--sf-surface-2))]">
    {items.map((f) => (
      <li key={f.label} className="flex items-end gap-3">
        <DotFigure>{f.value}</DotFigure>
        <span className="text-fg-muted flex flex-col items-start gap-1 text-xs whitespace-nowrap">
          {f.change ? (
            <Badge variant={f.change > 0 ? "cta" : "soft"} tone={f.change > 0 ? "neutral" : "danger"}>
              {f.change > 0 ? `↑ ${f.change}` : `↓ ${-f.change}`}
            </Badge>
          ) : null}
          {f.label}
        </span>
      </li>
    ))}
  </ul>
)

/** The head of a page: its title, its figures and what can be done, spread over the width of the column. */
export const PageHead = ({ title, figures, children }: { title: string; figures: Parameters<typeof Figures>[0]["items"]; children: ReactNode }) => (
  <PageHeader
    className="@container"
    title={title}
    actions={
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 @[57rem]:gap-x-14 @[76rem]:gap-x-20">
        <Figures items={figures} />
        {children}
      </div>
    }
  />
)

/** A state as a white pill with its mark; it can be read on every glow. */
export const StatePill = ({ mark, children }: { mark: string; children: ReactNode }) => (
  <span className="rounded-pill flex shrink-0 items-center gap-1.5 [background:var(--sf-selected-bg,var(--sf-surface-2))] px-2 py-1 text-[10px] text-(color:--sf-selected-fg)">
    <Mark className={`[box-shadow:0_0_0_1px_var(--sf-mark-ring,currentColor)] ${mark}`} />
    {children}
  </span>
)

/** A round pane of glass, beside what a card is about: `lg` for a drawing, `md` for an icon. */
export const Disc = ({ size = "md", children }: { size?: "md" | "lg"; children: ReactNode }) => (
  <span
    className={`grid ${size === "lg" ? "size-[4.5rem]" : "size-14"} shrink-0 place-items-center rounded-full border [border-color:var(--sf-disc-border,var(--sf-border))] [background:var(--sf-disc-bg,var(--sf-outline-bg,transparent))] [box-shadow:var(--sf-disc-shadow,none)]`}
  >
    {children}
  </span>
)
export const IconDisc = ({ icon: Icon }: { icon: LucideIcon }) => (
  <Disc>
    <Icon aria-hidden className="size-6" />
  </Disc>
)

/** The icon of a state in the chips: shapes that can be told apart when they are solid. */
const CHIP_ICON: Record<string, LucideIcon> = {
  hot: Flame, high: Zap, medium: Star, low: Droplet, none: Moon,
  live: Phone, due: Bell, overdue: Hourglass, scheduled: Calendar, completed: Flag,
  active: Play, pending: Hourglass, archived: Folder, inactive: Moon, failed: TriangleAlert,
  doing: Wrench, review: MessageCircle,
}

/** A title with its count, and the chips that filter what is below. */
export function SectionHead({
  title,
  count,
  marks,
  value,
  onValueChange,
  children,
}: {
  title: string
  count: string
  marks: { id: string; label: string; mark: string }[]
  value: string
  onValueChange: (value: string) => void
  /** What stands after the chips. Without it, the button for more filters. */
  children?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <h2 className="flex items-baseline gap-3 text-xl">
        {title} <span className="text-fg-muted text-xs">{count}</span>
      </h2>
      <div className="flex items-start gap-1.5">
        <FilterChips
          label={`Filter: ${title}`}
          value={value}
          onValueChange={onValueChange}
          items={[
            { value: "all", label: "All", icon: <LayoutGrid /> },
            ...marks.map((m) => {
              const Icon = CHIP_ICON[m.id.toLowerCase()] ?? Bookmark
              return { value: m.id, label: m.label, mark: m.mark, icon: <Icon /> }
            }),
          ]}
        />
        {children ?? (
          <IconButton label={`More filters: ${title}`} shape="pill" variant="outline" onClick={example}>
            <SlidersHorizontal aria-hidden className="size-4" />
          </IconButton>
        )}
      </div>
    </div>
  )
}

/** A face with a name and a line about it. `as="p"` where the card has a heading of its own. */
export const Person = ({
  name,
  about,
  as: Name = "h3",
  size = "md",
  children,
}: {
  name: string
  about: string
  as?: "h3" | "p"
  size?: "md" | "lg"
  children?: ReactNode
}) => (
  <div className="flex items-center gap-2">
    <Avatar name={name} size={size} tone="neutral" decorative />
    <div className="min-w-0 flex-1">
      <Name className={`truncate ${size === "lg" ? "text-[15px]" : "text-sm"}`}>{name}</Name>
      <p className="text-fg-muted truncate text-[11px]">{about}</p>
    </div>
    {children}
  </div>
)

/** A stand-in for the picture of the camera: no real person is shown. */
export const Silhouette = () => (
  <svg aria-hidden="true" viewBox="0 0 200 130" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 -z-10 size-full">
    <g className="fill-current" opacity="0.16">
      <circle cx="100" cy="58" r="25" />
      <path d="M42 134c2-30 24-43 58-43s56 13 58 43z" />
    </g>
    <g className="fill-current" opacity="0.1">
      <circle cx="100" cy="58" r="33" />
      <path d="M30 134c2-37 29-52 70-52s68 15 70 52z" />
    </g>
  </svg>
)

/** One step: when on the left, what it was about on the right. */
export const Step = ({ at, now = false, children }: { at: string; now?: boolean; children: ReactNode }) => (
  <li className="grid grid-cols-[34px_minmax(0,1fr)] gap-3">
    <div className="text-fg-muted flex flex-col items-center gap-1.5 text-[11px] tabular-nums">
      {at}
      <Mark className={now ? "bg-(--sf-chart-2)" : "bg-(--sf-chart-3)"} />
      <span aria-hidden="true" className="border-border-strong flex-1 border-s border-dotted" />
    </div>
    <div className="min-w-0 pb-4">{children}</div>
  </li>
)
