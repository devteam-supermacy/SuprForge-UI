/** Example data of the Sites page: invented, worked out from waves so that it is the same on every load. */
import type { Period } from "./accounting"
import { DEPLOYMENTS } from "./example-data"
import { each, names, NAMES } from "./home"

export type Deployment = (typeof DEPLOYMENTS)[number]

const STEPS = 180
const STRETCH = { from: 47, to: 87 }
/** How much longer than a week a period is: one bar stands for that much more time. */
const LENGTH: Record<Period, [number, number]> = { Week: [1, 1], Month: [4, 4], Quarter: [13, 3], Year: [52, 6] }
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)

/** Visits of all live sites, and how many of them came for the first time. */
export const VISITS = each((period) => {
  const [length, seed] = LENGTH[period]
  const visits = Array.from({ length: STEPS }, (_, i) => {
    const busy = i >= STRETCH.from && i <= STRETCH.to ? 18 : 0
    const noise = Math.sin(i * 0.9 + seed) * 9 + Math.sin(i * 2.3 + seed * 2) * 7 + Math.sin(i * 5.1 + seed) * 5
    return Math.round((88 + busy + Math.sin(i * 0.13 + seed) * 6 + noise) * length)
  })
  const first = visits.map((_, i) => Math.round((40 + Math.sin(i * 0.115 + seed) * 11 + Math.sin(i * 0.31 + seed) * 5) * length))
  const size = STRETCH.to - STRETCH.from + 1
  const inside = sum(visits.slice(STRETCH.from, STRETCH.to + 1))
  const before = sum(visits.slice(STRETCH.from - size, STRETCH.from))
  const change = Math.round((inside / before - 1) * 100)
  return {
    total: sum(visits),
    visits,
    first,
    scale: [0, 50, 100, 150].map((v) => v * length),
    highlight: STRETCH,
    inside,
    change: `${change < 0 ? "−" : "+"}${Math.abs(change)}%`,
    labels: names(NAMES[period], STEPS),
    ticks: NAMES[period].map((label, i, all) => ({ at: Math.round((i * STEPS) / all.length), label })),
  }
})

export type PlaceTab = "All" | "Production" | "Staging"
export const BY_PLACE: Record<PlaceTab, Deployment[]> = {
  All: DEPLOYMENTS,
  Production: DEPLOYMENTS.filter((d) => d.place === "Production"),
  Staging: DEPLOYMENTS.filter((d) => d.place === "Staging"),
}
const count = (status: string) => DEPLOYMENTS.filter((d) => d.status === status).length
export const SITE_FIGURES = [
  { label: "Live", value: count("active") },
  { label: "Waiting on staging", value: count("pending") },
  { label: "Failed", value: count("failed") },
]

const speed = (id: string, start: string, strong: string, from: number, to: number, day: string, bend: number) => ({
  id,
  start,
  strong,
  values: Array.from({ length: 48 }, (_, i) => Math.round((from + (to - from) * Math.pow(i / 47, bend)) * 10) / 10),
  from: { figure: `${from}%`, when: `Before ${day}` },
  to: { figure: `${to}%`, when: `After ${day}` },
})
/** The share of pages that open within a second. */
export const SITE_INSIGHTS = [
  speed("storefront", "Storefront opens", "within a second more often", 71, 93, "28 Dec", 3.2),
  speed("booking", "The Booking app is", "quicker on phones", 64, 81, "27 Dec", 1.7),
  speed("reports", "Reports open", "without a long wait", 78, 90, "21 Dec", 2.2),
]
