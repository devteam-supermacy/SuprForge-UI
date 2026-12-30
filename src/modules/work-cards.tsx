"use client"

/* One project and one ticket as a card, for the Home and Projects pages. */
import { Badge, IconButton, Select, StatusBadge, toast } from "@solonomous/solonomous-supr-ui"
import { ArrowUpRight, Bell, Bug, Lightbulb, MessageSquare, Wrench } from "lucide-react"
import Link from "next/link"

import { FaceKey } from "@/components/face-key"
import { LevelDots } from "@/components/level-dots"
import { NotchCard } from "@/components/notch-card"
import { SelectKey } from "@/components/select-key"
import { STAGES, type PROJECTS, type Ticket, type TicketStage } from "@/data/example-data"

const OPEN = (label: string, href: string) => (
  <IconButton label={label} size="lg" variant="outline" render={<Link href={href} />}>
    <ArrowUpRight aria-hidden />
  </IconButton>
)

export const STATUS_CHIPS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
]

export function ProjectCard({ project: p }: { project: (typeof PROJECTS)[number] }) {
  return (
    <NotchCard
      as="article"
      label={p.name}
      className="h-full"
      header={<FaceKey name={p.owner} size="lg" decorative />}
      actions={OPEN(`Tickets of ${p.name}`, "/tickets/list")}
    >
      <h3 className="font-display mt-4 text-xl leading-tight">{p.name}</h3>
      <p className="text-fg-muted text-sm">{p.about}</p>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
        <div>
          <p className="text-fg-muted mb-1.5 text-xs">Owner</p>
          <span className="flex flex-wrap gap-1">
            <Badge>{p.owner}</Badge>
            <StatusBadge status={p.status} />
          </span>
        </div>
        <div>
          <p className="mb-1.5 text-xs">{p.done}% done</p>
          <LevelDots value={Math.round(p.done / 20)} label={`${p.done}% done`} />
        </div>
      </div>
    </NotchCard>
  )
}

const KIND = { High: Bug, Medium: Wrench, Low: Lightbulb } as const
const TONE = { High: "danger", Medium: "warning", Low: "neutral" } as const
const STAGE_OPTIONS = STAGES.map(({ id, title }) => ({ value: id, label: title }))

/** `next` marks the ticket to do next. */
export function TicketCard({
  ticket: t,
  next = false,
  onStage,
}: {
  ticket: Ticket
  next?: boolean
  onStage: (stage: TicketStage) => void
}) {
  const Kind = KIND[t.priority]
  return (
    <NotchCard
      as="article"
      label={t.title}
      tone={next ? "accent" : "raised"}
      className="h-full"
      header={
        <div className="flex items-center gap-3">
          <FaceKey name={t.owner} size="lg" decorative />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm">{t.owner}</p>
            <p className="text-fg-muted truncate text-xs">{t.project}</p>
          </div>
        </div>
      }
      actions={
        <>
          <IconButton label={`Remind me of ${t.id}`} size="lg" variant="outline" onClick={() => toast("This is example data")}>
            <Bell aria-hidden />
          </IconButton>
          {OPEN(`Open ${t.id}`, "/tickets")}
        </>
      }
    >
      <div className="mt-5 flex gap-3">
        <span aria-hidden="true" className="border-border grid size-10 shrink-0 place-items-center rounded-full border">
          <Kind className="size-4" />
        </span>
        <div className="min-w-0">
          <h3 className="font-display min-h-[2.4em] text-xl leading-[1.2]">{t.title}</h3>
          <p className="mt-2 flex items-center gap-2 text-xs">
            {t.id}
            <Badge tone={TONE[t.priority]}>{t.priority}</Badge>
          </p>
        </div>
      </div>
      <div className="mt-auto pt-5">
        <p aria-hidden="true" className="text-fg-muted mb-1.5 text-xs">
          Stage
        </p>
        <div className="flex items-center gap-1.5">
          <SelectKey className="min-w-0 flex-1">
            <Select
              aria-label={`Stage of ${t.id}`}
              value={t.stage}
              options={STAGE_OPTIONS}
              onValueChange={(v) => onStage(v as TicketStage)}
            />
          </SelectKey>
          <IconButton label={`Write to ${t.owner}`} size="lg" variant="inverse" onClick={() => toast("This is example data")}>
            <MessageSquare aria-hidden />
          </IconButton>
        </div>
      </div>
    </NotchCard>
  )
}
