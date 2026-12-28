"use client"
import { Badge, Button, EmptyState, IconButton, Input, PageHeader, Progress } from "@solonomous/solonomous-supr-ui"
import { ArrowUpRight, FolderKanban, Mail, Pencil, Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { AuroraCard, type AuroraTone } from "@/components/aurora-card"
import { DotBars } from "@/components/dot-bars"
import { DotFigure } from "@/components/dot-figure"
import { ACTIVITY, PROJECTS, STAGES, TICKETS } from "@/data/example-data"
import { daysOf, STAGE_MARKS, stateOf, STATES, sum } from "@/data/pages"

import { example, Figures, Mark, PAGE_GRID, Person, SectionHead, StatePill, Step, usePanel } from "./workspace-parts"

type Project = (typeof PROJECTS)[number]

/** Glows are for what needs a look: work that waits, and the active project with the most open tickets. */
const busiest = PROJECTS.filter((p) => p.status === "active").reduce((a, b) => (b.open > a.open ? b : a))
const toneOf = (p: Project): AuroraTone => (p.status === "pending" ? "amber" : p.id === busiest.id ? "sky" : "plain")

function ProjectCard({ project: p, open, onOpen }: { project: Project; open: boolean; onOpen: () => void }) {
  const state = stateOf(p.status)
  return (
    <AuroraCard label={p.name} tone={toneOf(p)} className="flex min-h-[250px] flex-col p-3.5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg leading-tight">{p.name}</h3>
          <p className="text-fg-muted truncate text-[11px]">{p.about}</p>
        </div>
        <StatePill mark={state.mark}>{state.label}</StatePill>
      </div>
      <div className="my-auto flex items-end justify-between gap-4 py-4">
        <p>
          <DotFigure size="lg">{p.done}%</DotFigure>
          <span className="text-fg-muted mt-1 block text-[11px]">{p.open} open tickets</span>
        </p>
        <DotBars values={daysOf(p)} label={`${sum(daysOf(p))} changes in the last 14 days`} className="max-w-28" />
      </div>
      <Progress value={p.done} aria-label={`${p.name}: ${p.done}% done`} />
      <div className="mt-3">
        <Person as="p" name={p.owner} about="Owner">
          <IconButton label={`Write to ${p.owner} about ${p.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
            <Mail aria-hidden className="size-3.5" />
          </IconButton>
          <IconButton label={`Show ${p.name}`} size="sm" shape="pill" variant={open ? "cta" : "outline"} aria-pressed={open} onClick={onOpen}>
            <ArrowUpRight aria-hidden className="size-3.5" />
          </IconButton>
        </Person>
      </div>
    </AuroraCard>
  )
}

function ProjectPanel({ project: p }: { project: Project }) {
  const tickets = TICKETS.filter((t) => t.project === p.name)
  const news = ACTIVITY.filter((a) => a.target === p.name || tickets.some((t) => t.title === a.target))
  return (
    <AuroraCard label={`About ${p.name}`} className="p-2">
      <AuroraCard label="Progress" tone="meadow" className="flex min-h-[210px] flex-col p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl">{p.name}</h2>
          <IconButton label={`Change ${p.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
            <Pencil aria-hidden className="size-3.5" />
          </IconButton>
        </div>
        <p className="text-xs">{p.about}</p>
        <p className="mt-auto flex items-end justify-between gap-4 pt-6">
          <DotFigure size="lg">{p.done}%</DotFigure>
          <span className="text-xs">{p.done === 100 ? "Everything is done" : `${100 - p.done}% to go`}</span>
        </p>
        <Progress className="mt-3" value={p.done} aria-label={`${p.done}% done`} />
      </AuroraCard>
      <div className="px-2 pt-4">
        <div className="flex items-center gap-3">
          <FolderKanban aria-hidden className="size-4" />
          <h2 className="text-xl">Tickets</h2>
          <Badge variant="cta">{tickets.length} latest</Badge>
          <IconButton label="Open the tickets" size="sm" shape="pill" className="ms-auto" render={<Link href="/tickets" />}>
            <ArrowUpRight aria-hidden className="size-4" />
          </IconButton>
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
          {tickets.length === 0 ? <li className="text-fg-muted text-xs">No ticket for this project.</li> : null}
        </ul>
        {news.length > 0 ? (
          <>
            <h2 className="mt-5 text-base">What happened</h2>
            <ol className="mt-3">
              {news.map((a, i) => (
                <Step key={a.id} at={`${a.time.slice(8, 10)}/${a.time.slice(5, 7)}`} now={i === 0}>
                  <p className="text-xs leading-snug">
                    {a.actor} {a.action} <strong className="font-semibold">{a.target}</strong>
                  </p>
                </Step>
              ))}
            </ol>
          </>
        ) : (
          <div className="pb-3" />
        )}
      </div>
    </AuroraCard>
  )
}

export function ProjectsPage() {
  const [text, setText] = useState("")
  const [status, setStatus] = useState("all")
  const [openId, setOpenId] = useState(busiest.id)
  const [panel, showPanel] = usePanel()
  const shown = PROJECTS.filter(
    (p) => p.name.toLowerCase().includes(text.trim().toLowerCase()) && (status === "all" || p.status === status)
  )
  const clear = () => {
    setText("")
    setStatus("all")
  }
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHeader
          title="Projects"
          actions={
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Figures
                items={[
                  { value: PROJECTS.filter((p) => p.status === "active").length, label: "Active", change: 1 },
                  { value: PROJECTS.filter((p) => p.done === 100).length, label: "Done" },
                  { value: sum(PROJECTS.map((p) => p.open)), label: "Open tickets" },
                ]}
              />
              <Button variant="outline" size="lg" onClick={example}>
                <Plus aria-hidden className="size-4" />
                New project
              </Button>
            </div>
          }
        />
        <section aria-label="All projects" className="flex flex-col gap-3">
          <SectionHead
            title="All projects"
            count={`${shown.length} projects`}
            marks={[STATES.active, STATES.pending, STATES.completed, STATES.archived]}
            value={status}
            onValueChange={setStatus}
          />
          <Input type="search" aria-label="Search projects" placeholder="Search projects" value={text} onChange={(e) => setText(e.target.value)} />
          {shown.length > 0 ? (
            <div className="grid gap-2 md:grid-cols-2 2xl:grid-cols-3">
              {shown.map((p) => (
                <ProjectCard key={p.id} project={p} open={p.id === openId} onOpen={() => { setOpenId(p.id); showPanel() }} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No project found"
              description="Try another word or status."
              action={<Button variant="outline" onClick={clear}>Clear</Button>}
            />
          )}
        </section>
      </div>
      <div ref={panel} className="min-w-0 scroll-mt-4">
        <ProjectPanel project={PROJECTS.find((p) => p.id === openId)!} />
      </div>
    </div>
  )
}
