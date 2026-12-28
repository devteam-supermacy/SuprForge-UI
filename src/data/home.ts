/** Helpers for the example data that is given per period. */
import { PERIODS, type Period } from "./accounting"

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
