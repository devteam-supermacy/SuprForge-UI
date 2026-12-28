"use client"
import { Badge, Button, EmptyState, IconButton, Input, PageHeader } from "@solonomous/solonomous-supr-ui"
import { ArrowUpRight, ClipboardList, Mail, Pencil, Phone, Plus, Video } from "lucide-react"
import { useState } from "react"

import { AuroraCard, type AuroraTone } from "@/components/aurora-card"
import { DotBars } from "@/components/dot-bars"
import { DotFigure } from "@/components/dot-figure"
import { PEOPLE, PROJECTS, STAGES, TICKETS } from "@/data/example-data"
import { daysOf, STAGE_MARKS, stateOf, STATES, sum } from "@/data/pages"

import { example, Figures, Mark, PAGE_GRID, Person, SectionHead, Silhouette, StatePill, usePanel } from "./workspace-parts"

type User = (typeof PEOPLE)[number]
const TONES: Partial<Record<string, AuroraTone>> = { pending: "amber" }
const count = (status: string) => PEOPLE.filter((p) => p.status === status).length

function UserCard({ user, open, onOpen }: { user: User; open: boolean; onOpen: () => void }) {
  const state = stateOf(user.status)
  const days = daysOf(user)
  return (
    <AuroraCard label={user.name} tone={TONES[user.status] ?? "plain"} className="flex min-h-[250px] flex-col p-3.5">
      <Person name={user.name} about={user.role}>
        <StatePill mark={state.mark}>{state.label}</StatePill>
      </Person>
      <p className="mt-5 text-center">
        <DotFigure size="lg">{sum(days)}</DotFigure>
        <span className="text-fg-muted mt-1 block text-[11px]">changes in the last 14 days</span>
      </p>
      <DotBars values={days} label={`${sum(days)} changes in the last 14 days`} className="mx-auto mt-4 max-w-32" />
      <div className="mt-auto flex items-center gap-1.5 pt-4">
        <span className="text-fg-muted min-w-0 flex-1 truncate text-[11px]">{user.email}</span>
        <IconButton label={`Write to ${user.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
          <Mail aria-hidden className="size-3.5" />
        </IconButton>
        <IconButton label={`Show ${user.name}`} size="sm" shape="pill" variant={open ? "cta" : "outline"} aria-pressed={open} onClick={onOpen}>
          <ArrowUpRight aria-hidden className="size-3.5" />
        </IconButton>
      </div>
    </AuroraCard>
  )
}

function UserPanel({ user }: { user: User }) {
  const state = stateOf(user.status)
  const tickets = TICKETS.filter((t) => t.owner === user.name)
  const projects = PROJECTS.filter((p) => p.owner === user.name)
  return (
    <AuroraCard label={`About ${user.name}`} className="p-2">
      <AuroraCard label="Contact" tone="mist" className="flex min-h-[250px] flex-col p-3.5">
        <Silhouette />
        <div className="flex items-center justify-between">
          <StatePill mark={state.mark}>{state.label}</StatePill>
          <IconButton label={`Change ${user.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
            <Pencil aria-hidden className="size-3.5" />
          </IconButton>
        </div>
        <div className="mt-auto flex items-center justify-center gap-2">
          <IconButton label={`Call ${user.name}`} shape="pill" variant="outline" onClick={example}>
            <Phone aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={`Video call with ${user.name}`} shape="pill" variant="outline" onClick={example}>
            <Video aria-hidden className="size-4" />
          </IconButton>
          <IconButton label={`Write an email to ${user.name}`} shape="pill" variant="outline" onClick={example}>
            <Mail aria-hidden className="size-4" />
          </IconButton>
        </div>
      </AuroraCard>
      <div className="px-2 pt-4 pb-2">
        <h2 className="text-xl">{user.name}</h2>
        <p className="text-fg-muted text-xs">
          {user.role} · {user.email}
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {projects.map((p) => (
            <li key={p.id} className="rounded-control bg-surface border-border-subtle border flex min-h-24 flex-col p-3">
              <DotFigure>{p.done}%</DotFigure>
              <span className="mt-auto pt-2 text-xs">{p.name}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center gap-3">
          <ClipboardList aria-hidden className="size-4" />
          <h2 className="text-base">Tickets</h2>
          <Badge variant="cta">{tickets.length}</Badge>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {tickets.map((t) => (
            <li key={t.id} className="rounded-control bg-surface border-border-subtle border flex flex-col gap-1.5 p-3">
              <span className="text-xs">{t.title}</span>
              <span className="text-fg-muted flex items-center gap-1.5 text-[11px]">
                <Mark className={STAGE_MARKS[t.stage]} />
                {t.id} · {STAGES.find((s) => s.id === t.stage)?.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </AuroraCard>
  )
}

export function PeoplePage() {
  const [text, setText] = useState("")
  const [status, setStatus] = useState("all")
  const [openId, setOpenId] = useState(PEOPLE[0]!.id)
  const [panel, showPanel] = usePanel()
  const shown = PEOPLE.filter(
    (p) =>
      `${p.name} ${p.email} ${p.role}`.toLowerCase().includes(text.trim().toLowerCase()) &&
      (status === "all" || p.status === status)
  )
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHeader
          title="Users"
          actions={
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Figures
                items={[
                  { value: count("active"), label: "Active", change: 1 },
                  { value: count("pending"), label: "Invited" },
                  { value: count("inactive"), label: "Inactive" },
                ]}
              />
              <Button variant="outline" size="lg" onClick={example}>
                <Plus aria-hidden className="size-4" />
                New user
              </Button>
            </div>
          }
        />
        <section aria-label="The team" className="flex flex-col gap-3">
          <SectionHead
            title="The team"
            count={`${shown.length} users`}
            marks={[STATES.active, STATES.pending, STATES.inactive]}
            value={status}
            onValueChange={setStatus}
          />
          <Input type="search" aria-label="Search users" placeholder="Search by name, email or role" value={text} onChange={(e) => setText(e.target.value)} />
          {shown.length > 0 ? (
            <div className="grid gap-2 md:grid-cols-2 2xl:grid-cols-3">
              {shown.map((u) => (
                <UserCard key={u.id} user={u} open={u.id === openId} onOpen={() => { setOpenId(u.id); showPanel() }} />
              ))}
            </div>
          ) : (
            <EmptyState title="Nobody found" description="Try another word or state." />
          )}
        </section>
      </div>
      <div ref={panel} className="min-w-0 scroll-mt-4">
        <UserPanel user={PEOPLE.find((p) => p.id === openId)!} />
      </div>
    </div>
  )
}
