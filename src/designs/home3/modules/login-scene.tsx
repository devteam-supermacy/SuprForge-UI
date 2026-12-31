"use client"

/* What lies behind the login card on a wide screen: the dashboard itself, in a few of its cards. Only to look at. */
import { Badge, ProgressRing, cn } from "@solonomous/solonomous-supr-ui"
import { ChartPie, Check, FolderKanban, Rocket, TicketCheck, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { FaceKey } from "@/designs/home3/components/face-key"
import { NotchCard } from "@/designs/home3/components/notch-card"
import { PEOPLE, PROJECTS, TICKETS } from "@/designs/home3/data/example-data"

export const KEY = "grid shrink-0 place-items-center rounded-card [box-shadow:var(--sf-outline-shadow,var(--sf-shadow-2))]"
export const LIME = "[background:var(--sf-cta-bg)] text-(color:--sf-cta-fg)"
const PLAIN = "bg-[var(--sf-outline-bg,var(--sf-surface))]"

/** Lifts a card of the page, so that it floats. */
const FLOAT = "shadow-3 rounded-card"

const TICKET = TICKETS[1]!
const PROJECT = PROJECTS[0]!
const OPEN = PROJECTS.reduce((sum, project) => sum + project.open, 0)
const MOST = Math.max(...PROJECTS.map((project) => project.open))

function Key({ icon: Icon, lime, className }: { icon: LucideIcon; lime?: boolean; className: string }) {
  return (
    <span className={cn(KEY, lime ? LIME : PLAIN, className)}>
      <Icon className="size-[38%]" strokeWidth={1.5} />
    </span>
  )
}

function OpenTickets() {
  return (
    <NotchCard tone="accent" className={FLOAT}>
      <p className="text-sm">Open tickets</p>
      <div className="mt-2 flex items-end justify-between gap-5">
        <span className="font-display text-6xl leading-none">{OPEN}</span>
        <span className="flex h-20 flex-1 items-end justify-end gap-1.5">
          {PROJECTS.map((project) => (
            <span
              key={project.id}
              className={cn("w-full max-w-5 rounded-full", project.open === MOST ? "bg-fg" : "bg-fg/25")}
              style={{ height: `${Math.max(16, (project.open / MOST) * 100)}%` }}
            />
          ))}
        </span>
      </div>
    </NotchCard>
  )
}

function Ticket() {
  return (
    <NotchCard className={FLOAT}>
      <div className="flex items-center gap-3">
        <FaceKey name={TICKET.owner} size="lg" decorative />
        <span className="min-w-0 flex-1 text-sm">
          <span className="block truncate">{TICKET.owner}</span>
          <span className="text-fg-muted block text-xs">{TICKET.id}</span>
        </span>
        <Badge tone="warning">{TICKET.priority}</Badge>
      </div>
      <p className="font-display mt-4 text-xl leading-tight">{TICKET.title}</p>
    </NotchCard>
  )
}

function Project() {
  return (
    <NotchCard className={FLOAT}>
      <div className="flex items-center gap-5 max-xl:flex-col max-xl:gap-3 max-xl:text-center">
        <ProgressRing fraction={PROJECT.done / 100} value={`${PROJECT.done}%`} caption="done" label={`${PROJECT.done}% done`} />
        <span className="min-w-0">
          <span className="font-display block text-2xl leading-tight">{PROJECT.name}</span>
          <span className="text-fg-muted mt-1 block text-sm">{PROJECT.about}</span>
        </span>
      </div>
    </NotchCard>
  )
}

function Team() {
  return (
    <NotchCard tone="inverse" className={FLOAT}>
      <div className="flex items-center justify-between gap-4 max-xl:flex-col max-xl:items-start">
        <span>
          <span className="font-display block text-3xl leading-none">{PEOPLE.length}</span>
          <span className="text-fg-muted mt-1 block text-xs">in the team</span>
        </span>
        <span className="flex -space-x-2.5">
          {PEOPLE.slice(0, 4).map((person) => (
            <FaceKey key={person.id} name={person.name} size="lg" decorative />
          ))}
        </span>
      </div>
    </NotchCard>
  )
}

function Live() {
  return (
    <div className={cn("bg-surface flex items-center gap-3 py-2.5 ps-2.5 pe-6", "shadow-3 rounded-pill")}>
      <span className={cn("grid size-9 place-items-center rounded-full", LIME)}>
        <Check className="size-4" />
      </span>
      <span className="text-sm">{PROJECT.name} is live</span>
    </div>
  )
}

/** One side of the card. It takes all the room there is, so the cards spread on a larger screen. */
function Side({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={cn("absolute inset-y-0 flex w-[calc(50%-15.5rem)] flex-col justify-evenly px-[clamp(0.5rem,3vw,5rem)] 2xl:px-24 py-[4vh]", className)}>{children}</div>
  )
}

export function LoginScene() {
  return (
    <div aria-hidden="true" inert className="pointer-events-none absolute inset-0 hidden overflow-hidden select-none lg:block">
      {["size-[44rem]", "size-[68rem]", "size-[94rem]", "size-[122rem]"].map((size) => (
        <span key={size} className={cn("border-border-strong absolute top-1/2 left-1/2 -translate-1/2 rounded-full border opacity-50", size)} />
      ))}
      <Side className="left-0">
        <div className="w-full max-w-80 -rotate-3 self-end 2xl:scale-125">
          <OpenTickets />
        </div>
        <div className="flex origin-left items-center gap-6 self-start 2xl:scale-150">
          <Key icon={TicketCheck} className="size-24 -rotate-12" />
          <Key icon={Rocket} lime className="hidden size-16 translate-y-6 rotate-12 xl:grid" />
        </div>
        <div className="w-full max-w-80 rotate-2 self-center 2xl:scale-125">
          <Ticket />
        </div>
      </Side>
      <Side className="right-0">
        <div className="w-full max-w-84 rotate-3 self-start 2xl:scale-125">
          <Project />
        </div>
        <div className="flex origin-right flex-row-reverse items-center gap-6 self-end 2xl:scale-150">
          <Key icon={ChartPie} lime className="size-24 rotate-12" />
          <Key icon={FolderKanban} className="hidden size-16 -translate-y-6 -rotate-12 xl:grid" />
        </div>
        <div className="w-full max-w-76 -rotate-2 self-center 2xl:scale-125">
          <Team />
        </div>
        <div className="rotate-2 self-start max-xl:hidden 2xl:scale-125">
          <Live />
        </div>
      </Side>
    </div>
  )
}
