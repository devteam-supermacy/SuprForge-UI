/** The figures beside each page's title. The numbers are counted from the example data; the changes are invented. */
import { DEPLOYMENTS, PEOPLE, PROJECTS, TICKETS } from "./example-data"

export interface Figure {
  value: string | number
  label: string
  /** Since last week. */
  change?: number
  /** Whether a rise is good news. Default true. */
  up?: boolean
  href?: string
}
const stage = (id: string) => TICKETS.filter((t) => t.stage === id).length
const site = (id: string) => DEPLOYMENTS.filter((d) => d.status === id).length
const project = (id: string) => PROJECTS.filter((p) => p.status === id).length
const person = (id: string) => PEOPLE.filter((p) => p.status === id).length

export const FIGURES = {
  home: [
    { value: PROJECTS.reduce((sum, p) => sum + p.open, 0), label: "open", change: -8, up: false, href: "/tickets" },
    { value: stage("review"), label: "in review", change: 1, href: "/tickets" },
    { value: site("failed"), label: "failed", change: 1, up: false, href: "/deployments" },
  ],
  projects: [
    { value: project("active"), label: "active", change: 1 },
    { value: project("pending"), label: "pending" },
    { value: project("completed"), label: "done", change: 1 },
  ],
  tickets: [
    { value: stage("pending"), label: "pending", change: 2, up: false },
    { value: stage("doing"), label: "in progress" },
    { value: stage("completed"), label: "done", change: 1 },
  ],
  deployments: [
    { value: site("active"), label: "live", change: 1 },
    { value: site("pending"), label: "waiting" },
    { value: site("failed"), label: "failed", change: 1, up: false },
  ],
  people: [
    { value: person("active"), label: "active", change: 1 },
    { value: person("pending"), label: "invited" },
    { value: person("inactive"), label: "away" },
  ],
  accounting: [
    { value: "$1,6m", label: "income" },
    { value: "$128k", label: "growth" },
  ],
} satisfies Record<string, Figure[]>
