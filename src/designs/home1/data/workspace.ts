/** Example data of the Workspace (Home): invented people and companies. */
import type { ScheduleEvent } from "@/designs/home1/components/schedule-bar"

export type Heat = "hot" | "high" | "medium" | "low" | "none"
export const HEATS: { id: Heat; label: string; mark: string }[] = [
  { id: "hot", label: "Hot", mark: "bg-(--sf-chart-4)" },
  { id: "high", label: "High", mark: "bg-(--sf-chart-2)" },
  { id: "medium", label: "Medium", mark: "bg-warning" },
  { id: "low", label: "Low", mark: "bg-info" },
  { id: "none", label: "No interest", mark: "bg-(--sf-chart-3)" },
]

export interface Lead {
  id: string
  name: string
  source: string
  heat: Heat
  score: number
  role: string
  /** Contacts per day, the last 14 days. */
  days: number[]
}
export const LEADS: Lead[] = [
  { id: "l1", name: "Meera Shah", source: "LinkedIn · Email", heat: "hot", score: 92, role: "Marketing Director at Northwind", days: [2, 3, 1, 2, 4, 2, 3, 5, 3, 4, 2, 5, 4, 5] },
  { id: "l2", name: "Dev Kapoor", source: "LinkedIn · Facebook", heat: "high", score: 76, role: "Financial Manager at Fernway", days: [1, 1, 2, 0, 2, 1, 3, 2, 1, 4, 2, 3, 2, 3] },
  { id: "l3", name: "Tara Bose", source: "Form", heat: "medium", score: 64, role: "Operations Manager at Zenvia", days: [0, 1, 1, 2, 0, 1, 1, 3, 1, 2, 1, 0, 2, 2] },
  { id: "l4", name: "Arun Pillai", source: "Form · Email", heat: "low", score: 40, role: "Web Developer at Bytefold", days: [0, 0, 1, 0, 1, 2, 0, 1, 0, 1, 1, 0, 1, 2] },
  { id: "l5", name: "Nisha Verma", source: "Referral", heat: "high", score: 71, role: "Head of Sales at Marlow", days: [1, 2, 1, 1, 0, 2, 3, 1, 2, 2, 3, 1, 2, 3] },
  { id: "l6", name: "Omar Sheikh", source: "Email", heat: "medium", score: 58, role: "Office Manager at Tidewell", days: [1, 0, 1, 1, 2, 0, 1, 1, 2, 1, 0, 2, 1, 1] },
  { id: "l7", name: "Leena Das", source: "LinkedIn", heat: "none", score: 12, role: "Consultant at Halden", days: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0] },
]

export type TaskState = "live" | "due" | "overdue" | "scheduled" | "completed"
export const TASK_STATES: { id: TaskState; label: string; mark: string }[] = [
  { id: "live", label: "In call", mark: "bg-(--sf-chart-4)" },
  { id: "due", label: "Due today", mark: "bg-(--sf-chart-2)" },
  { id: "overdue", label: "Overdue", mark: "bg-warning" },
  { id: "scheduled", label: "Scheduled", mark: "bg-info" },
  { id: "completed", label: "Completed", mark: "bg-success" },
]
export interface Task {
  id: string
  kind: "video" | "proposal" | "call"
  name: string
  role: string
  title: string
  detail: string
  state: TaskState
  /** Who of the team does it. */
  owner: string
}
export const TASKS: Task[] = [
  { id: "t1", kind: "video", name: "Kabir Anand", role: "CEO at Halcyon Compute", title: "Video call", detail: "Today · 2:15 pm", state: "live", owner: "Ananya Rao" },
  { id: "t2", kind: "proposal", name: "Alisha Roy", role: "CEO at Memoroid", title: "Send proposal", detail: "Amount · $20,000", state: "due", owner: "Rohan Mehta" },
  { id: "t3", kind: "call", name: "Mira Fernandes", role: "Brand Manager at Summit", title: "Phone call", detail: "Today · 4:30 pm", state: "scheduled", owner: "Priya Nair" },
  { id: "t4", kind: "proposal", name: "Dev Kapoor", role: "Financial Manager at Fernway", title: "Renew contract", detail: "Amount · $8,400", state: "overdue", owner: "Vikram Singh" },
  { id: "t5", kind: "call", name: "Tara Bose", role: "Operations Manager at Zenvia", title: "First call", detail: "Today · 10:30 am", state: "completed", owner: "Kavya Iyer" },
  { id: "t6", kind: "video", name: "Nisha Verma", role: "Head of Sales at Marlow", title: "Product tour", detail: "Tomorrow · 11:00 am", state: "scheduled", owner: "Rohan Mehta" },
]

export const FIGURES = [
  { value: 34, label: "Deals", change: 3 },
  { value: 20, label: "Won", change: -2 },
  { value: 3, label: "Lost", change: -1 },
]

export const DAY = { label: "28 December", from: 10, to: 18, now: 14.45 }
export const EVENTS: ScheduleEvent[] = [
  { id: "e1", at: 10.5, time: "10:30 am", note: "First call · Tara", people: ["Kavya Iyer", "Tara Bose"] },
  { id: "e2", at: 14.25, time: "2:15 pm", note: "Live now · Kabir", people: ["Ananya Rao", "Kabir Anand"], live: true },
  { id: "e3", at: 16.5, time: "4:30 pm", note: "Mira", people: ["Priya Nair", "Mira Fernandes"] },
]

export const CALL = {
  name: "Kabir Anand",
  seconds: 195,
  goal: { figure: 32, note: "Incidents cut so far", target: 60 },
  documents: [
    { id: "d1", name: "Sent proposals", count: "4 files" },
    { id: "d2", name: "Pricing, Q1", count: "2 files" },
  ],
  quote: "If the proposal lands today, we can start on the first of January.",
  voice: [0.3, 0.5, 0.8, 0.4, 0.9, 1, 0.6, 0.3, 0.7, 0.9, 0.5, 0.8, 0.4, 0.6, 0.2, 0.5, 0.9, 0.7, 0.4, 0.3, 0.6, 0.2],
}
