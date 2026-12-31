"use client"
import { Avatar, Badge, IconButton, type ColumnDef } from "@solonomous/solonomous-supr-ui"
import { ArrowUpRight, ClipboardList, Mail, Pencil, Phone, Plus, Trash2, Video } from "lucide-react"
import { useState } from "react"

import { AuroraCard } from "@/designs/home1/components/aurora-card"
import { DotBars } from "@/designs/home1/components/dot-bars"
import { DotFigure } from "@/designs/home1/components/dot-figure"
import { GlassButton } from "@/designs/home1/components/glass-button"
import { KeyedDataTable } from "@/designs/home1/components/keyed-data-table"
import { toast } from "@/designs/home1/components/message-toast"
import { useQuestionToast } from "@/designs/home1/components/question-toast"
import { PEOPLE, PROJECTS, STAGES, TICKETS } from "@/designs/home1/data/example-data"
import { daysOf, STAGE_MARKS, stateOf, STATES, sum } from "@/designs/home1/data/pages"

import { NewUserSheet, type NewUser } from "./new-user-sheet"
import { example, PageHead, Mark, PAGE_GRID, SectionHead, Silhouette, StatePill, usePanel } from "./workspace-parts"

type User = (typeof PEOPLE)[number]

/** The columns; the user whose details stand on the right has the filled arrow. */
const columnsFor = (openId: string | undefined, onOpen: (user: User) => void, onDelete: (user: User) => void): ColumnDef<User>[] => [
  {
    id: "user",
    header: "User",
    accessorFn: (u) => `${u.name} ${u.email}`,
    cell: ({ row: { original: u } }) => (
      <span className="flex items-center gap-3">
        <Avatar name={u.name} tone="neutral" decorative />
        <span className="flex min-w-0 flex-col">
          <span className="whitespace-nowrap">{u.name}</span>
          <span className="text-fg-muted text-[11px]">{u.email}</span>
        </span>
      </span>
    ),
  },
  { accessorKey: "role", header: "Role", className: "max-md:hidden" },
  {
    accessorKey: "status",
    header: "Status",
    className: "max-md:ps-0",
    cell: ({ row }) => {
      const state = stateOf(row.original.status)
      return (
        <span className="flex">
          <StatePill mark={state.mark}>{state.label}</StatePill>
        </span>
      )
    },
  },
  {
    id: "changes",
    header: "Last 14 days",
    accessorFn: (u) => sum(daysOf(u)),
    enableGlobalFilter: false,
    className: "max-md:hidden",
    cell: ({ row: { original: u } }) => {
      const days = daysOf(u)
      return (
        <span className="flex items-center gap-4">
          <span className="w-9">
            <DotFigure size="sm">{sum(days)}</DotFigure>
          </span>
          <span className="w-24 shrink-0">
            <DotBars values={days} label={`${sum(days)} changes in the last 14 days`} />
          </span>
        </span>
      )
    },
  },
  {
    id: "actions",
    header: <span className="sr-only">Actions</span>,
    className: "max-md:ps-0",
    cell: ({ row: { original: u } }) => (
      <span className="flex justify-end gap-1.5">
        <span className="max-md:hidden">
          <IconButton label={`Delete ${u.name}`} title="Delete" size="sm" shape="pill" variant="outline" onClick={() => onDelete(u)}>
            <Trash2 aria-hidden className="size-3.5" />
          </IconButton>
        </span>
        <IconButton label={`Show ${u.name}`} size="sm" shape="pill" variant={u.id === openId ? "cta" : "outline"} aria-pressed={u.id === openId} onClick={() => onOpen(u)}>
          <ArrowUpRight aria-hidden className="size-3.5" />
        </IconButton>
      </span>
    ),
  },
]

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
  const [status, setStatus] = useState("all")
  const [chosenId, setOpenId] = useState(PEOPLE[0]!.id)
  const [added, setAdded] = useState<User[]>([])
  const [adding, setAdding] = useState(false)
  const [deleted, setDeleted] = useState<string[]>([])
  const ask = useQuestionToast()
  const [panel, showPanel] = usePanel()
  const users = [...added, ...PEOPLE].filter((p) => !deleted.includes(p.id))
  // when the user on the right is deleted, the first one stands there
  const openUser = users.find((p) => p.id === chosenId) ?? users[0]
  const count = (state: string) => users.filter((p) => p.status === state).length
  const shown = users.filter((p) => status === "all" || p.status === status)
  const open = (user: User) => {
    setOpenId(user.id)
    showPanel()
  }
  const add = (user: NewUser) => {
    const id = `new-${added.length + 1}`
    setAdded((all) => [{ ...user, id, status: "pending" }, ...all])
    setStatus("all") // so that the new row is seen
    setOpenId(id)
    setAdding(false)
    toast.success(`${user.name} is added`)
  }
  /** Asks first; the message afterwards can bring the user back. */
  const remove = async (user: User) => {
    const yes = await ask({ title: `Delete ${user.name}?`, icon: <Trash2 />, confirmLabel: "Delete" })
    if (!yes) return
    setDeleted((ids) => [...ids, user.id])
    toast.success(`${user.name} is deleted`, {
      duration: 8000,
      action: { label: "Undo", onClick: () => setDeleted((ids) => ids.filter((id) => id !== user.id)) },
    })
  }
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHead
          title="Users"
          figures={[
            { value: count("active"), label: "Active", change: 1 },
            { value: count("pending"), label: "Invited" },
            { value: count("inactive"), label: "Inactive" },
          ]}
        >
          <GlassButton icon={<Plus aria-hidden />} aria-haspopup="dialog" onClick={() => setAdding(true)}>
            New user
          </GlassButton>
        </PageHead>
        <section aria-label="The team" className="flex flex-col gap-3">
          <SectionHead
            title="The team"
            count={`${shown.length} users`}
            marks={[STATES.active, STATES.pending, STATES.inactive]}
            value={status}
            onValueChange={setStatus}
          />
          <KeyedDataTable<User>
            columns={columnsFor(openUser?.id, open, remove)}
            data={shown}
            getRowId={(u) => u.id}
            caption="Users"
            searchable
            onRowClick={open}
            emptyMessage="Nobody found. Try another word or state."
          />
        </section>
      </div>
      <div ref={panel} className="min-w-0 scroll-mt-4">
        {openUser ? <UserPanel user={openUser} /> : null}
      </div>
      <NewUserSheet open={adding} onClose={() => setAdding(false)} taken={users.map((u) => u.email)} onAdd={add} />
    </div>
  )
}
