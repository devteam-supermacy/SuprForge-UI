"use client"

/* The head of a page and of a section, the same on every page. */
import { Badge, Button, Input, PageHeader, ToggleGroup, cn, type ButtonProps } from "@solonomous/solonomous-supr-ui"
import { ArrowDown, ArrowUp, Plus, Search, type LucideIcon } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { GlassBar } from "@/components/glass-bar"
import type { Figure } from "@/data/figures"

/** The main button of a page: its icon stands in a circle. */
export function MainButton({ icon: Icon = Plus, children, ...button }: ButtonProps & { icon?: LucideIcon }) {
  return (
    <Button shape="pill" size="lg" className="gap-3 ps-1.5 pe-5" {...button}>
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-current/25">
        <Icon className="size-4" />
      </span>
      {children}
    </Button>
  )
}

function FigureView({ value, label, change, up = true, href }: Figure) {
  const good = change !== undefined && change > 0 === up
  const Arrow = change !== undefined && change < 0 ? ArrowDown : ArrowUp
  const body = (
    <>
      <span className="font-display text-[40px] leading-none">{value}</span>
      <span className="relative ps-2">
        <span className="text-fg-muted text-base">{label}</span>
        {change === undefined ? null : (
          <Badge {...(good ? { variant: "cta" } : { tone: "danger" })} className="absolute bottom-full left-2 gap-0.5">
            <Arrow aria-hidden className="size-3" />
            {Math.abs(change)}
            <span className="sr-only">{change < 0 ? "fewer" : "more"} than last week</span>
          </Badge>
        )}
      </span>
    </>
  )
  const layout = "flex items-baseline whitespace-nowrap"
  return href ? (
    <Link href={href} className={cn(layout, "focus-visible:ring-ring rounded-control outline-none hover:underline focus-visible:ring-2")}>
      {body}
    </Link>
  ) : (
    <div className={layout}>{body}</div>
  )
}

/** The title in capitals with the main button beside it, and the figures of the page. */
export function PageTop({
  title,
  description,
  action,
  figures = [],
}: {
  title: string
  description?: string
  action?: ReactNode
  figures?: Figure[]
}) {
  return (
    <PageHeader
      title={<span className="pe-4 uppercase">{title}</span>}
      description={description}
      status={action}
      actions={
        figures.length > 0 ? (
          <div className="flex flex-wrap items-baseline gap-x-14 gap-y-7 max-sm:gap-x-8 max-sm:pt-4 lg:pe-6">
            {figures.map((figure) => (
              <FigureView key={figure.label} {...figure} />
            ))}
          </div>
        ) : undefined
      }
    />
  )
}

/** A section's title, how many things it holds, and its search and chips. */
export function SectionTop<T extends string>({
  title,
  count,
  unit,
  search,
  chips,
}: {
  title: string
  count: number
  unit: string
  search?: { value: string; onChange: (text: string) => void; label: string }
  chips?: { label: string; value: T; onChange: (value: T) => void; items: { value: T; label: string }[] }
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
      <h2 className="font-display text-[27px] leading-tight">{title}</h2>
      <p className="border-fg border-b text-xs">
        <span className="text-lg">{count}</span> {unit}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {search ? (
          <span className="relative">
            <Search aria-hidden className="text-fg-muted pointer-events-none absolute start-3.5 top-1/2 z-10 size-3.5 -translate-y-1/2" />
            <Input
              aria-label={search.label}
              placeholder={search.label}
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              className="w-52 ps-9"
            />
          </span>
        ) : null}
        {chips ? (
          <GlassBar variant="raised">
            <ToggleGroup
              className="max-w-full flex-wrap"
              label={chips.label}
              value={chips.value}
              onValueChange={(v) => chips.onChange(v as T)}
              items={chips.items.map(({ value, label }) => ({ value, label: <span className="sm:px-2.5">{label}</span> }))}
            />
          </GlassBar>
        ) : null}
      </div>
    </div>
  )
}
