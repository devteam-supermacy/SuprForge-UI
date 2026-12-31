"use client"
import { FormField, blurThenChange, normalizeRule, useSuprForm, useWatch } from "@solonomous/solonomous-supr-ui"
import { Bell, Building2, Calendar, Clock, Flag, Pencil, Phone, Send, UserRound, Video, type LucideIcon } from "lucide-react"
import { z } from "zod"

import { AuroraCard, type AuroraTone } from "@/designs/home1/components/aurora-card"
import { PersonSelect } from "@/designs/home1/components/person-select"
import { SoftGlyph, type SoftGlyphName } from "@/designs/home1/components/soft-glyph"
import { PEOPLE } from "@/designs/home1/data/example-data"
import { TASK_STATES, type Task, type TaskState } from "@/designs/home1/data/workspace"

import { FormSheet, SheetChoice, SheetField, SheetForm, type SheetBond } from "./form-sheet"
import { Disc, StatePill } from "./workspace-parts"

export const KIND_GLYPH: Record<Task["kind"], SoftGlyphName> = { video: "video", proposal: "plane", call: "phone" }
export const STATE_TONE: Partial<Record<TaskState, AuroraTone>> = { live: "sky", due: "amber" }

type NewTask = Omit<Task, "id">

const KINDS: { value: Task["kind"]; label: string; icon: LucideIcon }[] = [
  { value: "video", label: "Video call", icon: Video },
  { value: "call", label: "Phone call", icon: Phone },
  { value: "proposal", label: "Proposal", icon: Send },
]
const DAYS: { value: string; label: string; state: TaskState; icon: LucideIcon }[] = [
  { value: "Today", label: "Today", state: "due", icon: Bell },
  { value: "Tomorrow", label: "Tomorrow", state: "scheduled", icon: Calendar },
  { value: "Next week", label: "Next week", state: "scheduled", icon: Flag },
]
const START = { kind: "video", title: "", name: "", company: "", day: "Today", time: "", owner: PEOPLE[0]!.name }

const TIME = /^(1[0-2]|0?[1-9])(?:[:.]([0-5]\d))?\s*(am|pm)$/i
/** "2pm" becomes "2:00 pm". */
const timeOf = (text: string) => {
  const [, hour, minutes = "00", half] = TIME.exec(text.trim()) ?? []
  return hour && half ? `${Number(hour)}:${minutes} ${half.toLowerCase()}` : ""
}

const SCHEMA = z.object({
  title: z.string().trim().min(2, "Say what is to be done"),
  name: z.string().trim().min(2, "Enter at least 2 letters"),
  time: z.string().refine((t) => t.trim() === "" || TIME.test(t.trim()), "Enter a time such as 2:15 pm"),
})

/** The task as it will stand on the page. */
function taskOf(v: typeof START): NewTask {
  return {
    kind: v.kind as Task["kind"],
    title: normalizeRule("name", v.title),
    name: normalizeRule("name", v.name),
    role: normalizeRule("name", v.company) || "New contact",
    detail: [v.day, timeOf(v.time)].filter(Boolean).join(" · "),
    state: DAYS.find((d) => d.value === v.day)!.state,
    owner: v.owner,
  }
}

function Preview({ task }: { task: NewTask }) {
  const state = TASK_STATES.find((s) => s.id === task.state)!
  return (
    <AuroraCard label="Preview" tone={STATE_TONE[task.state] ?? "plain"} className="flex min-h-[180px] shrink-0 flex-col p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[15px]">{task.name || "Who it is with"}</p>
          <p className="text-fg-muted truncate text-[11px]">{task.role}</p>
        </div>
        <StatePill mark={state.mark}>{state.label}</StatePill>
      </div>
      <div className="mt-auto flex items-center gap-4 ps-1">
        <Disc size="lg">
          <SoftGlyph name={KIND_GLYPH[task.kind]} />
        </Disc>
        <div className="min-w-0">
          <p className="truncate text-[20px] leading-tight">{task.title || "What is to be done"}</p>
          <p className="mt-1 text-xs">{task.detail}</p>
        </div>
      </div>
    </AuroraCard>
  )
}

function NewTaskForm({ bond, onAdd }: { bond: SheetBond; onAdd: (task: NewTask) => void }) {
  const form = useSuprForm({
    defaultValues: START,
    ...blurThenChange(SCHEMA),
    onSubmit: ({ value }) => onAdd(taskOf(value)),
  })
  const typed = {
    kind: useWatch<string>({ form, name: "kind" }),
    title: useWatch<string>({ form, name: "title" }),
    name: useWatch<string>({ form, name: "name" }),
    company: useWatch<string>({ form, name: "company" }),
    day: useWatch<string>({ form, name: "day" }),
    time: useWatch<string>({ form, name: "time" }),
    owner: useWatch<string>({ form, name: "owner" }),
  }
  return (
    <SheetForm form={form} bond={bond} title="New task" action="Add task">
      <Preview task={taskOf(typed)} />
      <form.AppField name="kind">{(f) => <SheetChoice field={f} label="Kind" items={KINDS} />}</form.AppField>
      <form.AppField name="title">{(f) => <SheetField field={f} label="Title" icon={<Pencil />} placeholder="Send the proposal" maxLength={60} required />}</form.AppField>
      <div className="grid items-start gap-x-3 gap-y-6 sm:grid-cols-2">
        <form.AppField name="name">{(f) => <SheetField field={f} label="With" icon={<UserRound />} placeholder="Full name" maxLength={80} required />}</form.AppField>
        <form.AppField name="company">{(f) => <SheetField field={f} label="Company" icon={<Building2 />} maxLength={60} />}</form.AppField>
      </div>
      <form.AppField name="day">{(f) => <SheetChoice field={f} label="Day" items={DAYS} />}</form.AppField>
      <div className="grid items-start gap-x-3 gap-y-6 sm:grid-cols-2">
        <form.AppField name="time">{(f) => <SheetField field={f} label="Time" icon={<Clock />} placeholder="2:15 pm" maxLength={8} />}</form.AppField>
        <form.AppField name="owner">
          {(f) => (
            <FormField label="Who does it" group>
              {() => (
                <PersonSelect
                  label="Who does it"
                  person={f.state.value}
                  value={f.state.value}
                  onValueChange={f.handleChange}
                  options={PEOPLE.map((p) => ({ value: p.name, label: p.name }))}
                />
              )}
            </FormField>
          )}
        </form.AppField>
      </div>
    </SheetForm>
  )
}

export interface NewTaskSheetProps {
  open: boolean
  onClose: () => void
  onAdd: (task: NewTask) => void
}

export function NewTaskSheet({ open, onClose, onAdd }: NewTaskSheetProps) {
  return (
    <FormSheet open={open} onClose={onClose} title="New task">
      {(bond) => <NewTaskForm bond={bond} onAdd={onAdd} />}
    </FormSheet>
  )
}
