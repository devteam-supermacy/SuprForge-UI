/** Example data of the Home page: invented, worked out from waves so that it is the same on every load. */
import { PERIODS, type Period } from "./accounting"
import { ACTIVITY, DEPLOYMENTS, NOW, PROJECTS, TICKETS } from "./example-data"

const wave = (i: number, seed: number) =>
  Math.sin(i * 0.9 + seed) * 0.5 + Math.sin(i * 2.3 + seed * 2) * 0.3 + Math.sin(i * 5.1 + seed * 3) * 0.2
export const names = (list: string[], n: number) =>
  Array.from({ length: n }, (_, i) => {
    const at = Math.min(list.length - 1, Math.floor((i * list.length) / n))
    return `${list[at]}, step ${i - Math.ceil((at * n) / list.length) + 1}`
  })
export const each = <T>(make: (period: Period) => T) =>
  Object.fromEntries(PERIODS.map((p) => [p, make(p)])) as Record<Period, T>

export const NAMES: Record<Period, string[]> = {
  Week: ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"],
  Month: ["Week 49", "Week 50", "Week 51", "Week 52", "Week 53"],
  Quarter: ["Oct", "Nov", "Dec"],
  Year: ["Q1", "Q2", "Q3", "Q4"],
}

/** Open tickets now: the sum over the projects. */
export const OPEN_NOW = PROJECTS.reduce((sum, p) => sum + p.open, 0)

const STEPS = 180
const STRETCH = { from: 47, to: 87 }
export const TICKET_SCALE = [0, 20, 40, 60, 80]
/** Open tickets at the start of each period, and how much the figure swings. */
const BEGAN: Record<Period, [number, number]> = { Week: [58, 1], Month: [64, 2], Quarter: [71, 3], Year: [46, 5] }
/** How many tickets were open, and how many of them were being worked on. */
export const OPEN_TICKETS = each((period) => {
  const [began, seed] = BEGAN[period]
  const open = Array.from({ length: STEPS }, (_, i) => {
    // the change happens in the stretch that stands out; its ends carry no swing, so that the note is exact
    const t = Math.max(0, Math.min(1, (i - STRETCH.from) / (STRETCH.to - STRETCH.from)))
    const calm = Math.min(1, ...[0, STRETCH.from, STRETCH.to, STEPS - 1].map((k) => Math.abs(i - k) / 5))
    return Math.round(began + (OPEN_NOW - began) * t + calm * (wave(i, seed) * 8 + Math.sin(i * 0.12 + seed) * 4))
  })
  const doing = open.map((_, i) => Math.round((18 + Math.sin(i * 0.1 + seed) * 5 + Math.sin(i * 0.27 + seed) * 2) * 10) / 10)
  const change = OPEN_NOW - began
  const signed = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v)}`
  return {
    open,
    doing,
    highlight: STRETCH,
    note: {
      figure: signed(change),
      change: `${signed(Math.round((change / began) * 100))}%`,
      text: "open tickets in this stretch",
    },
    labels: names(NAMES[period], STEPS),
    ticks: NAMES[period].map((label, i, all) => ({ at: Math.round((i * STEPS) / all.length), label })),
  }
})

export const KEY_FIGURES = [
  { label: "Projects", value: PROJECTS.length, href: "/projects" },
  { label: "Waiting for review", value: TICKETS.filter((t) => t.stage === "review").length, href: "/tickets" },
  { label: "Failed deployment", value: DEPLOYMENTS.filter((d) => d.status === "failed").length, href: "/deployments" },
]

/** Open tickets by priority, in the order of `OPEN_PROJECTS`. The three add up to each project's open tickets. */
export const OPEN_PROJECTS = PROJECTS.filter((p) => p.open > 0)
const PRIORITY = { High: [2, 5, 6, 3], Medium: [3, 6, 9, 4], Low: [1, 3, 6, 2] }
export type PriorityTab = "All" | keyof typeof PRIORITY
export const BY_PROJECT: Record<PriorityTab, number[]> = { All: OPEN_PROJECTS.map((p) => p.open), ...PRIORITY }

/** Progress of the projects that are not finished, in percent: the plan and what is done. */
const RUNNING = PROJECTS.filter((p) => p.done < 100)
export const DONE_NOW = Math.round(RUNNING.reduce((sum, p) => sum + p.done, 0) / RUNNING.length)
const PLAN_NOW = DONE_NOW + 9
export const PROGRESS_SCALE = [0, 25, 50, 75]
const DOTS = 44
const DONE_AT_START: Record<Period, number> = { Week: 43, Month: 34, Quarter: 18, Year: 4 }
export const PROGRESS = each((period) => {
  const line = (from: number, to: number, seed: number) =>
    Array.from({ length: DOTS }, (_, i) => {
      const t = i / (DOTS - 1)
      return Math.round((from + (to - from) * t + Math.sin(t * Math.PI) * Math.sin(i * 0.72 + seed) * 2.5) * 10) / 10
    })
  const from = DONE_AT_START[period]
  return { plan: line(from + 11, PLAN_NOW, 0), done: line(from, DONE_NOW, 0.6), labels: names(NAMES[period], DOTS) }
})
export const BEHIND_PLAN = PLAN_NOW - DONE_NOW

export type ActivityTab = "All" | "Today" | "Earlier"
const today = NOW.toISOString().slice(0, 10)
export const ACTIVITY_BY_DAY: Record<ActivityTab, typeof ACTIVITY> = {
  All: ACTIVITY,
  Today: ACTIVITY.filter((a) => a.time.startsWith(today)),
  Earlier: ACTIVITY.filter((a) => !a.time.startsWith(today)),
}

const curve = (from: number, to: number, bend: number) =>
  Array.from({ length: 48 }, (_, i) => Math.round((from + (to - from) * Math.pow(i / 47, bend)) * 10) / 10)
const news = (id: string, start: string, strong: string, from: number, bend: number) => {
  const to = PROJECTS.find((p) => p.id === id)!.done
  return {
    id,
    start,
    strong,
    values: curve(from, to, bend),
    from: { figure: `${from}%`, when: "Done on 1 Dec" },
    to: { figure: `${to}%`, when: "Done today" },
  }
}
export const HOME_INSIGHTS = [
  news("storefront", "A new Storefront waits on staging.", "Look at it, then put it live", 58, 3.2),
  news("booking", "The Booking app", "did not build on staging", 31, 1.7),
  news("mobile", "The Mobile app", "is more than half done", 38, 2.2),
]
