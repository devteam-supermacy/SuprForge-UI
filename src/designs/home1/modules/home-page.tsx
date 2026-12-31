"use client"
import {
  Badge,
  EmptyState,
  IconButton,
  Progress,
  ScrollRow,
} from "@solonomous/solonomous-supr-ui"
import {
  ArrowUpRight,
  Bell,
  Download,
  FileText,
  Mail,
  Maximize2,
  Mic,
  MicOff,
  Pencil,
  Phone,
  PhoneOff,
  Plus,
  Sparkles,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { AuroraCard } from "@/designs/home1/components/aurora-card"
import { DotBars } from "@/designs/home1/components/dot-bars"
import { DotFigure } from "@/designs/home1/components/dot-figure"
import { GlassButton } from "@/designs/home1/components/glass-button"
import { PersonSelect } from "@/designs/home1/components/person-select"
import { toast } from "@/designs/home1/components/message-toast"
import { SoftGlyph } from "@/designs/home1/components/soft-glyph"
import { Waveform } from "@/designs/home1/components/waveform"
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
} from "@/designs/home1/data/workspace"
import { sum } from "@/designs/home1/data/pages"

import { KIND_GLYPH, NewTaskSheet, STATE_TONE } from "./new-task-sheet"
import { Disc, example, PageHead, Mark, PAGE_GRID, Person, SectionHead, Silhouette, StatePill, Step } from "./workspace-parts"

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

function TaskCard({ task, state, onStateChange }: { task: Task; state: TaskState; onStateChange: (state: TaskState) => void }) {
  return (
    <AuroraCard label={`${task.title}, ${task.name}`} tone={STATE_TONE[state] ?? "plain"} className="flex min-h-[256px] flex-col p-4">
      <Person size="lg" name={task.name} about={task.role}>
        <IconButton label={`Remind me: ${task.title}, ${task.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
          <span className="relative">
            <Bell aria-hidden className="size-3.5" />
            {STATE_TONE[state] ? <span aria-hidden="true" className="absolute -end-0.5 -top-0.5 size-1.5 rounded-full bg-(--sf-chart-4)" /> : null}
          </span>
        </IconButton>
        <IconButton label={`Open: ${task.title}, ${task.name}`} size="sm" shape="pill" variant="outline" onClick={example}>
          <ArrowUpRight aria-hidden className="size-3.5" />
        </IconButton>
      </Person>
      <div className="my-auto flex items-center gap-4 py-3 ps-1">
        <Disc size="lg">
          <SoftGlyph name={KIND_GLYPH[task.kind]} />
        </Disc>
        <div className="min-w-0">
          <p className="text-[20px] leading-tight">{task.title}</p>
          <p className="mt-1 text-xs">{task.detail}</p>
        </div>
      </div>
      <p className="mb-1.5 text-[11px]">Status</p>
      <div className="flex items-center gap-1">
        <PersonSelect
          className="flex-1"
          label={`Status of ${task.title}, ${task.name}`}
          person={task.owner}
          value={state}
          onValueChange={(v) => onStateChange(v as TaskState)}
          options={TASK_STATES.map((s) => ({ value: s.id, label: s.label }))}
        />
        <IconButton label={`Write to ${task.name}`} size="lg" shape="pill" variant="outline" onClick={example}>
          <Mail aria-hidden className="size-4" />
        </IconButton>
        {task.kind === "proposal" ? null : (
          <IconButton label={`Call ${task.name}`} size="lg" shape="pill" variant="outline" onClick={example}>
            <Video aria-hidden className="size-4" />
          </IconButton>
        )}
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
  const [added, setAdded] = useState<Task[]>([])
  const [adding, setAdding] = useState(false)
  const day = useRef<HTMLElement>(null)
  const [states, setStates] = useState<Record<string, TaskState>>(() => Object.fromEntries(TASKS.map((t) => [t.id, t.state])))
  const leads = LEADS.filter((l) => heat === "all" || l.heat === heat)
  const tasks = [...added, ...TASKS].filter((t) => filter === "all" || states[t.id] === filter)
  const add = (task: Omit<Task, "id">) => {
    const id = `new-${added.length + 1}`
    setAdded((all) => [{ ...task, id }, ...all])
    setStates((all) => ({ ...all, [id]: task.state }))
    setFilter("all") // so that the new card is seen
    setAdding(false)
    toast.success(`${task.title} is added`)
    requestAnimationFrame(() => day.current?.scrollIntoView({ block: "nearest" }))
  }
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHead
          title="Workspace"
          figures={FIGURES}
        >
          <GlassButton icon={<Plus aria-hidden />} aria-haspopup="dialog" onClick={() => setAdding(true)}>
            New task
          </GlassButton>
        </PageHead>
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
      <NewTaskSheet open={adding} onClose={() => setAdding(false)} onAdd={add} />
    </div>
  )
}
