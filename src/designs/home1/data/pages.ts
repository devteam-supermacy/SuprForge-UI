/** Example data for the cards of the Projects, Users, Tickets and Sites pages: invented. */
import type { PEOPLE, PROJECTS } from "./example-data"

/** The states of projects, people and versions, each with the mark it has everywhere. */
export const STATES = {
  active: { id: "active", label: "Active", mark: "bg-(--sf-chart-2)" },
  pending: { id: "pending", label: "Pending", mark: "bg-warning" },
  completed: { id: "completed", label: "Completed", mark: "bg-success" },
  archived: { id: "archived", label: "Archived", mark: "bg-(--sf-chart-3)" },
  inactive: { id: "inactive", label: "Inactive", mark: "bg-(--sf-chart-3)" },
  failed: { id: "failed", label: "Failed", mark: "bg-danger" },
}
export const stateOf = (id: string) => STATES[id as keyof typeof STATES]

export const PRIORITIES = [
  { id: "High", label: "High", mark: "bg-(--sf-chart-4)" },
  { id: "Medium", label: "Medium", mark: "bg-warning" },
  { id: "Low", label: "Low", mark: "bg-info" },
]
export const STAGE_MARKS = {
  pending: "bg-(--sf-chart-3)",
  doing: "bg-info",
  review: "bg-warning",
  completed: "bg-success",
}

/** Changes per day, the last 14 days. */
const DAYS: Record<string, number[]> = {
  storefront: [2, 3, 1, 4, 5, 2, 0, 3, 4, 4, 5, 3, 1, 5],
  booking: [1, 0, 2, 2, 3, 1, 0, 2, 4, 3, 2, 3, 0, 2],
  reports: [3, 2, 4, 1, 2, 0, 0, 1, 2, 1, 0, 0, 0, 0],
  helpdesk: [0, 0, 1, 0, 0, 0, 0, 1, 0, 2, 1, 0, 0, 1],
  mobile: [1, 2, 2, 1, 3, 0, 0, 2, 3, 2, 4, 2, 1, 3],
  archive: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  p1: [2, 3, 2, 4, 3, 1, 0, 3, 5, 4, 3, 4, 1, 4],
  p2: [3, 4, 2, 5, 4, 0, 0, 4, 3, 5, 4, 3, 0, 5],
  p3: [0, 0, 0, 1, 0, 0, 0, 1, 2, 1, 2, 1, 0, 2],
  p4: [1, 2, 3, 2, 1, 0, 1, 3, 2, 3, 2, 2, 0, 3],
  p5: [2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
}
/** Who or what is new has no days yet. */
const NO_CHANGES = Array.from({ length: 14 }, () => 0)
export const daysOf = (item: (typeof PEOPLE | typeof PROJECTS)[number]) => DAYS[item.id] ?? NO_CHANGES
export const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
