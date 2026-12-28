"use client"
import {
  Avatar,
  Board,
  Button,
  Dialog,
  Input,
  PageHeader,
  ScrollRow,
  Select,
  Textarea,
  toast,
  type BoardMove,
} from "@solonomous/solonomous-supr-ui"
import { Bug, Plus } from "lucide-react"
import { useState } from "react"

import { AuroraCard, type AuroraTone } from "@/components/aurora-card"
import { STAGES, TICKETS, type Ticket, type TicketStage } from "@/data/example-data"
import { PRIORITIES } from "@/data/pages"

import { Figures, IconDisc, Mark, Person, SectionHead, StatePill } from "./workspace-parts"

const STAGE_TONE: Record<TicketStage, AuroraTone> = { pending: "rose", doing: "sky", review: "amber", completed: "meadow" }
const markOf = (t: Ticket) => PRIORITIES.find((p) => p.id === t.priority)!.mark

/** An urgent ticket: its glow says how far it is. */
function UrgentCard({ ticket: t, onStageChange }: { ticket: Ticket; onStageChange: (stage: TicketStage) => void }) {
  return (
    <AuroraCard label={t.title} tone={STAGE_TONE[t.stage]} className="flex min-h-[224px] w-[310px] flex-col p-3.5">
      <Person as="p" name={t.owner} about={t.project}>
        <StatePill mark={markOf(t)}>{t.priority}</StatePill>
      </Person>
      <div className="my-auto flex items-center gap-4 py-4 ps-2">
        <IconDisc icon={Bug} />
        <div className="min-w-0 pe-14">
          <h3 className="text-base leading-tight">{t.title}</h3>
          <p className="mt-1 text-xs">{t.id}</p>
        </div>
      </div>
      <p className="mb-1.5 text-[11px]">Stage</p>
      <Select
        aria-label={`Stage of ${t.title}`}
        value={t.stage}
        onValueChange={(v) => onStageChange(v as TicketStage)}
        options={STAGES.map((s) => ({ value: s.id, label: s.title }))}
      />
    </AuroraCard>
  )
}

export function TicketsBoardPage({ openNew }: { openNew: boolean }) {
  const [tickets, setTickets] = useState(TICKETS)
  const [open, setOpen] = useState(openNew)
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState("all")
  const shown = tickets.filter((t) => priority === "all" || t.priority === priority)
  const urgent = TICKETS.filter((t) => t.priority === "High").map((t) => tickets.find((x) => x.id === t.id)!)
  const inStage = (stage: TicketStage) => tickets.filter((t) => t.stage === stage).length
  const move = ({ itemId, toColumnId, toIndex }: BoardMove) =>
    setTickets((all) => {
      const ticket = all.find((t) => t.id === itemId)
      if (!ticket) return all
      const stage = toColumnId as TicketStage
      const rest = all.filter((t) => t.id !== itemId)
      const column = rest.filter((t) => t.stage === stage)
      // the place is counted among the cards that are shown
      const next = column.filter((t) => priority === "all" || t.priority === priority)[toIndex]
      column.splice(next ? column.indexOf(next) : column.length, 0, { ...ticket, stage })
      return [...rest.filter((t) => t.stage !== stage), ...column]
    })
  const add = () => {
    setTickets((all) => [
      { id: `T-${101 + all.length}`, title: title.trim(), project: "Storefront", priority: "Medium", owner: "Ananya Rao", stage: "pending" },
      ...all,
    ])
    setTitle("")
    setPriority("all") // so that the new card is seen
    setOpen(false)
    toast.success("Ticket added")
  }
  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        title="Tickets"
        actions={
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Figures
              items={[
                { value: inStage("pending"), label: "Pending" },
                { value: inStage("doing") + inStage("review"), label: "In work" },
                { value: inStage("completed"), label: "Completed" },
              ]}
            />
            <Button variant="outline" size="lg" onClick={() => setOpen(true)}>
              <Plus aria-hidden className="size-4" />
              New ticket
            </Button>
          </div>
        }
      />
      <section aria-label="Urgent" className="flex flex-col gap-3">
        <h2 className="flex items-baseline gap-3 text-xl">
          Urgent <span className="text-fg-muted text-xs">{urgent.length} tickets</span>
        </h2>
        <ScrollRow aria-label="Urgent tickets" controls={false} snap>
          {urgent.map((t) => (
            <UrgentCard key={t.id} ticket={t} onStageChange={(stage) => setTickets((all) => all.map((x) => (x.id === t.id ? { ...x, stage } : x)))} />
          ))}
        </ScrollRow>
      </section>
      <section aria-label="Board" className="flex flex-col gap-3">
        <SectionHead title="Board" count="Drag a card to another column" marks={PRIORITIES} value={priority} onValueChange={setPriority} />
        <Board
          aria-label="Tickets"
          columns={STAGES.map((stage) => ({ ...stage, items: shown.filter((t) => t.stage === stage.id) }))}
          getItemId={(t: Ticket) => t.id}
          getItemLabel={(t: Ticket) => t.title}
          renderCard={(t: Ticket) => (
            <div className="flex flex-col gap-3 text-sm">
              <span>{t.title}</span>
              <span className="text-fg-muted flex items-center gap-2 text-[11px]">
                <Avatar name={t.owner} size="sm" tone="neutral" />
                <span className="min-w-0 truncate">{t.id} · {t.project}</span>
                <span className="ms-auto flex items-center gap-1.5">
                  <Mark className={markOf(t)} />
                  {t.priority}
                </span>
              </span>
            </div>
          )}
          onMove={(to) => move(to)}
        />
      </section>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="New ticket"
        description="Say what is wrong or what you need."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button disabled={!title.trim()} onClick={add}>
              Add ticket
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea label="What happens" hint="The page, and what you expected" />
        </div>
      </Dialog>
    </div>
  )
}
