"use client"
import {
  Badge,
  Button,
  EmptyState,
  IconButton,
  PageHeader,
  Progress,
  ScrollRow,
  Select,
} from "@solonomous/solonomous-supr-ui"
import {
  ArrowUpRight,
  Bell,
  Download,
  FileText,
  Headphones,
  Mail,
  Maximize2,
  Mic,
  MicOff,
  Pencil,
  Phone,
  PhoneOff,
  Plus,
  Send,
  Sparkles,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { AuroraCard, type AuroraTone } from "@/components/aurora-card"
import { DotBars } from "@/components/dot-bars"
import { DotFigure } from "@/components/dot-figure"
import { Waveform } from "@/components/waveform"
import {
  CALL,
  FIGURES,
  HEATS,
  LEADS,
  TASKS,
  TASK_STATES,
  type Lead,
  type Task,
  type TaskState,
} from "@/data/workspace"
import { sum } from "@/data/pages"

import { example, Figures, IconDisc, Mark, PAGE_GRID, Person, SectionHead, Silhouette, StatePill, Step } from "./workspace-parts"

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`

function LeadCard({ lead }: { lead: Lead }) {
  const heat = HEATS.find((h) => h.id === lead.heat)!
  return (
    <AuroraCard
      label={lead.name}
      tone={lead.heat === "hot" ? "rose" : "plain"}
      className="flex min-h-[236px] w-[222px] flex-col p-3"
    >
      <Person name={lead.name} about={lead.source}>
        <StatePill mark={heat.mark}>{heat.label}</StatePill>
      </Person>
      <p className="mt-5 text-center">
        <DotFigure size="lg">{lead.score}</DotFigure>
        <span className="text-fg-muted text-[11px]"> /100</span>
      </p>
      <p className="mx-auto mt-1.5 max-w-36 text-center text-[11px] leading-tight">{lead.role}</p>
      <DotBars values={lead.days} label={`${sum(lead.days)} interactions in the last 14 days`} className="mx-auto mt-4 max-w-32" />
      <p className="text-fg-muted mt-auto flex justify-between pt-3 text-[11px]">
        <span>{sum(lead.days)} interactions</span>
        <span>last 14 days</span>
      </p>
    </AuroraCard>
  )
}

const KIND_ICON: Record<Task["kind"], LucideIcon> = { video: Video, proposal: Send, call: Headphones }
const STATE_TONE: Partial<Record<TaskState, AuroraTone>> = { live: "sky", due: "amber" }

function TaskCard({ task, state, onStateChange }: { task: Task; state: TaskState; onStateChange: (state: TaskState) => void }) {
  return (
    <AuroraCard label={`${task.title}, ${task.name}`} tone={STATE_TONE[state] ?? "plain"} className="flex min-h-[224px] flex-col p-3.5">
      <Person name={task.name} about={task.role}>
        <IconButton label={`Remind me: ${task.title}, ${task.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
          <Bell aria-hidden className="size-3.5" />
        </IconButton>
        <IconButton label={`Open: ${task.title}, ${task.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
          <ArrowUpRight aria-hidden className="size-3.5" />
        </IconButton>
      </Person>
      <div className="my-auto flex items-center gap-4 py-4 ps-2">
        <IconDisc icon={KIND_ICON[task.kind]} />
        <div className="min-w-0">
          <p className="text-lg leading-tight">{task.title}</p>
          <p className="mt-1 text-xs">{task.detail}</p>
        </div>
      </div>
      <p className="mb-1.5 text-[11px]">Status</p>
      <div className="flex items-center gap-1.5">
        <Select
          className="min-w-0 flex-1"
          aria-label={`Status of ${task.title}, ${task.name}`}
          value={state}
          onValueChange={(v) => onStateChange(v as TaskState)}
          options={TASK_STATES.map((s) => ({ value: s.id, label: s.label }))}
        />
        <IconButton label={`Write to ${task.name}`} shape="pill" variant="outline" onClick={example}>
          <Mail aria-hidden className="size-4" />
        </IconButton>
        <IconButton label={`Call ${task.name}`} shape="pill" variant="outline" onClick={example}>
          <Video aria-hidden className="size-4" />
        </IconButton>
      </div>
    </AuroraCard>
  )
}

function CallCard() {
  const [seconds, setSeconds] = useState(CALL.seconds)
  const [on, setOn] = useState(true)
  const [off, setOff] = useState({ camera: false, mic: false, sound: false })
  useEffect(() => {
    if (!on) return
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [on])
  const controls = [
    { key: "camera", label: "Camera off", icon: off.camera ? VideoOff : Video },
    { key: "mic", label: "Microphone off", icon: off.mic ? MicOff : Mic },
    { key: "sound", label: "Sound off", icon: off.sound ? VolumeX : Volume2 },
  ] as const
  return (
    <AuroraCard label={`Call with ${CALL.name}`} tone="mist" className="flex min-h-[250px] flex-col p-3.5">
      <Silhouette />
      <div className="flex items-center gap-2 text-xs">
        <Mark className={on ? "bg-(--sf-chart-2)" : "bg-(--sf-chart-3)"} />
        {on ? "Live" : "Call ended"}
        <span className="tabular-nums">{clock(seconds)}</span>
        <IconButton label="Make the picture larger" size="sm" shape="pill" variant="outline" className="ms-auto" onClick={example}>
          <Maximize2 aria-hidden className="size-3.5" />
        </IconButton>
      </div>
      <div className="mt-auto flex items-center justify-center gap-2">
        {controls.map(({ key, label, icon: Icon }) => (
          <IconButton
            key={key}
            label={label}
            shape="pill"
            variant="outline"
            aria-pressed={off[key]}
            onClick={() => setOff((o) => ({ ...o, [key]: !o[key] }))}
          >
            <Icon aria-hidden className="size-4" />
          </IconButton>
        ))}
        <IconButton label={on ? "End the call" : "Call again"} size="lg" shape="pill" variant={on ? "danger" : "cta"} onClick={() => setOn((v) => !v)}>
          {on ? <PhoneOff aria-hidden className="size-4" /> : <Phone aria-hidden className="size-4" />}
        </IconButton>
      </div>
    </AuroraCard>
  )
}

function CallPanel() {
  const { goal } = CALL
  return (
    <AuroraCard label="The call" className="p-2">
      <CallCard />
      <div className="px-2 pt-4">
        <div className="flex items-center gap-3">
          <Sparkles aria-hidden className="size-4" />
          <h2 className="text-xl">Summary</h2>
          <Badge variant="cta">AI notes</Badge>
          <IconButton label="Open the summary" size="sm" shape="pill" className="ms-auto" onClick={example}>
            <ArrowUpRight aria-hidden className="size-4" />
          </IconButton>
        </div>
        <ol className="mt-4">
          <Step at="00:49">
            <AuroraCard label="Goal" tone="meadow" className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm">Goal</h3>
                <IconButton label="Change the goal" size="sm" shape="pill" variant="outline" onClick={example}>
                  <Pencil aria-hidden className="size-3.5" />
                </IconButton>
              </div>
              <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <p>
                  <DotFigure>{goal.figure}%</DotFigure>
                  <span className="mt-1 block text-[11px]">{goal.note}</span>
                </p>
                <p className="text-xs leading-snug">
                  Cut security incidents <strong className="font-semibold">by {goal.target}%</strong> this quarter: a clear target with
                  direct effect on client risk.
                </p>
              </div>
              <p className="mt-5 mb-1.5 text-[11px]">Target {goal.target}%</p>
              <Progress value={goal.figure} max={goal.target} aria-label={`${goal.figure}% of the ${goal.target}% target`} />
            </AuroraCard>
          </Step>
          <Step at="02:00">
            <div className="flex items-center justify-between">
              <h3 className="text-base">Documents</h3>
              <IconButton label="Download the documents" size="sm" shape="pill" onClick={example}>
                <Download aria-hidden className="size-4" />
              </IconButton>
            </div>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {CALL.documents.map((d) => (
                <li key={d.id} className="rounded-control bg-surface border-border-subtle flex min-h-24 border flex-col p-3">
                  <FileText aria-hidden className="text-fg-muted size-5" strokeWidth={1.25} />
                  <span className="mt-auto text-xs">{d.name}</span>
                  <span className="text-fg-muted text-[11px]">{d.count}</span>
                </li>
              ))}
            </ul>
          </Step>
          <Step at="03:15" now>
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-fg-muted text-[11px]">{CALL.name.split(" ")[0]} is speaking</p>
                <p className="mt-1 text-xs leading-snug">“{CALL.quote}”</p>
              </div>
              <Waveform values={CALL.voice} className="shrink-0" />
            </div>
          </Step>
        </ol>
      </div>
    </AuroraCard>
  )
}

export function HomePage() {
  const [heat, setHeat] = useState("all")
  const [filter, setFilter] = useState("all")
  const day = useRef<HTMLElement>(null)
  const [states, setStates] = useState<Record<string, TaskState>>(() => Object.fromEntries(TASKS.map((t) => [t.id, t.state])))
  const leads = LEADS.filter((l) => heat === "all" || l.heat === heat)
  const tasks = TASKS.filter((t) => filter === "all" || states[t.id] === filter)
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHeader
          title="Workspace"
          actions={
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Figures items={FIGURES} />
              <Button variant="outline" size="lg" render={<Link href="/tickets?new=1" />}>
                <Plus aria-hidden className="size-4" />
                New task
              </Button>
            </div>
          }
        />
        <section aria-label="New leads" className="flex flex-col gap-3">
          <SectionHead title="New leads" count={`${leads.length} leads`} marks={HEATS} value={heat} onValueChange={setHeat} />
          <ScrollRow aria-label="Leads" controls={false} snap>
            {leads.map((lead) => (
              <LeadCard key={lead.id} lead={lead} />
            ))}
          </ScrollRow>
        </section>
        <section ref={day} tabIndex={-1} aria-label="Your day's tasks" className="flex outline-none flex-col gap-3">
          <SectionHead title="Your day's tasks" count={`${tasks.length} tasks`} marks={TASK_STATES} value={filter} onValueChange={setFilter} />
          {tasks.length > 0 ? (
            <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  state={states[task.id]!}
                  onStateChange={(state) => {
                    setStates((all) => ({ ...all, [task.id]: state }))
                    // the filter takes the card away: the keyboard stays in the section
                    if (filter !== "all" && state !== filter) requestAnimationFrame(() => day.current?.focus())
                  }}
                />
              ))}
            </div>
          ) : (
            <EmptyState title="Nothing here" description="No task has this status today." />
          )}
        </section>
      </div>
      <CallPanel />
    </div>
  )
}
