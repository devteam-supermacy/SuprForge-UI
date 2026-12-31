/** Example data of the Accounting page: invented figures, worked out from waves so that they are the same on every load. */
export const PERIODS = ["Week", "Month", "Quarter", "Year"] as const
export type Period = (typeof PERIODS)[number]

const wave = (i: number, seed: number) =>
  Math.sin(i * 0.9 + seed) * 0.5 +
  Math.sin(i * 2.3 + seed * 2) * 0.3 +
  Math.sin(i * 5.1 + seed * 3) * 0.2
const run = (n: number, at: (i: number) => number) =>
  Array.from({ length: n }, (_, i) => Math.round(at(i) * 10) / 10)

/** Thousands as the page writes them: 57.6 is 57,6k. */
export const thousands = (v: number) =>
  v === 0 ? "0" : `${String(Math.round(v * 10) / 10).replace(".", ",")}k`

/** Names spread evenly under a chart, the last one at its end. */
const spread = (names: string[], n: number) =>
  names.map((label, i) => ({
    at: Math.round((i * (n - 1)) / (names.length - 1)),
    label,
  }))
const near = (names: string[], n: number) =>
  Array.from({ length: n }, (_, i) => {
    const step = Math.min(names.length - 1, Math.floor((i / n) * names.length))
    return `${names[step]}, step ${i - Math.ceil((step * n) / names.length) + 1}`
  })

const NAMES: Record<Period, string[]> = {
  Week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  Month: ["Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  Quarter: ["Q2", "Q3", "Q4", "Q1", "Q2", "Q3"],
  Year: ["2021", "2022", "2023", "2024", "2025", "2026"],
}

const BARS = 180
export const INCOME_SCALE = [-50, 0, 50, 100, 150]
const income = (
  period: Period,
  seed: number,
  total: string,
  note: { figure: string; change: string; text: string }
) => ({
  total,
  note,
  bars: run(BARS, (i) => 112 + Math.sin(i * 0.13 + seed) * 16 + wave(i, seed) * 28),
  line: run(
    BARS,
    (i) =>
      46 +
      Math.sin(i * 0.115 + seed) * 15 +
      Math.sin(i * 0.31 + seed * 2) * 6 +
      Math.max(0, i - 164) * 2.6
  ),
  labels: near(NAMES[period], BARS),
  ticks: spread(NAMES[period], BARS),
  highlight: { from: 47, to: 87 },
})
export const INCOME: Record<Period, ReturnType<typeof income>> = {
  Week: income("Week", 1, "$61,4k", { figure: "$9,4k", change: "+12%", text: "income growth to end the week" }),
  Month: income("Month", 4, "$1,6m", { figure: "$128k", change: "+33%", text: "income growth to end the half-year" }),
  Quarter: income("Quarter", 3, "$2,9m", { figure: "$310k", change: "+18%", text: "income growth to end the quarter" }),
  Year: income("Year", 6, "$11,2m", { figure: "$1,4m", change: "+27%", text: "income growth to end the year" }),
}

const STEPS = 44
export const BUDGET_SCALE = [0, 40, 80, 120]
const budget = (period: Period, seed: number, total: string, change: string) => ({
  total,
  change,
  forecast: run(STEPS, (i) => 58 + i * 0.55 + Math.sin(i * 0.72 + seed) * 6),
  sales: run(STEPS, (i) => 26 + i * 0.6 + Math.sin(i * 0.72 + seed + 0.6) * 6),
  labels: near(NAMES[period], STEPS),
})
export const BUDGET: Record<Period, ReturnType<typeof budget>> = {
  Week: budget("Week", 3, "$3,1k", "+6%"),
  Month: budget("Month", 0, "$92,1k", "+24%"),
  Quarter: budget("Quarter", 2, "$264k", "+15%"),
  Year: budget("Year", 5, "$1,1m", "+31%"),
}

export const EXPENSE_KINDS = ["Meals", "Rent & Mortgage", "Automotive", "Others"]
/** Thousands of dollars, in the order of `EXPENSE_KINDS`. */
export const EXPENSES: Record<Period, { total: string; values: number[] }> = {
  Week: { total: "$4,1k", values: [0.5, 1.9, 1.0, 0.7] },
  Month: { total: "$17,2k", values: [2.4, 8.0, 4.1, 2.7] },
  Quarter: { total: "$53k", values: [7.9, 24, 12.7, 8.4] },
  Year: { total: "$208k", values: [31, 96, 51, 30] },
}

const STEMS = 54
export const SALES_SCALE = [30, 60, 90, 120]
const sales = (period: Period, seed: number, total: string, change: string) => {
  const top = run(STEMS, (i) => 106 + Math.sin(i * 0.23 + seed) * 8 + wave(i, seed) * 6)
  return {
    total,
    change,
    forecast: top,
    sales: top.map((v, i) => Math.round((v - 14 - wave(i, seed + 2) * 9) * 10) / 10),
    labels: near(NAMES[period], STEMS),
  }
}
export const SALES: Record<Period, ReturnType<typeof sales>> = {
  Week: sales("Week", 1, "$5,2k", "9%"),
  Month: sales("Month", 4, "$141,7k", "37%"),
  Quarter: sales("Quarter", 2, "$402k", "21%"),
  Year: sales("Year", 6, "$1,7m", "29%"),
}

const curve = (from: number, to: number, bend: number) =>
  run(48, (i) => from + (to - from) * Math.pow(i / 47, bend))
export const INSIGHTS = [
  { id: "form", start: "The new feedback form", strong: "boosted requests and sales", from: 57.6, to: 93.5, when: "12/06", values: curve(57.6, 93.5, 3.2) },
  { id: "mail", start: "Reminders by email", strong: "brought payments in sooner", from: 41.2, to: 66.8, when: "03/07", values: curve(41.2, 66.8, 1.7) },
  { id: "price", start: "The yearly plan", strong: "keeps customers for longer", from: 72.4, to: 88.1, when: "20/08", values: curve(72.4, 88.1, 2.2) },
]

export const QUESTIONS = [
  "What is our gross margin %?",
  "Why did gross margin change during the period?",
]
