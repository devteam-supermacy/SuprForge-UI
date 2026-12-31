/** Example data: invented people, projects and sites. */
export const PEOPLE = [
  { id: "p1", name: "Ananya Rao", email: "ananya@example.com", role: "Admin", status: "active" },
  { id: "p2", name: "Rohan Mehta", email: "rohan@example.com", role: "Developer", status: "active" },
  { id: "p3", name: "Priya Nair", email: "priya@example.com", role: "Designer", status: "pending" },
  { id: "p4", name: "Vikram Singh", email: "vikram@example.com", role: "Reviewer", status: "active" },
  { id: "p5", name: "Kavya Iyer", email: "kavya@example.com", role: "Tester", status: "inactive" },
]

export const PROJECTS = [
  { id: "storefront", name: "Storefront", about: "The shop customers see", done: 82, open: 6, status: "active", owner: "Rohan Mehta" },
  { id: "booking", name: "Booking app", about: "Rooms, times and payments", done: 45, open: 14, status: "active", owner: "Priya Nair" },
  { id: "reports", name: "Reports", about: "Weekly figures for the team", done: 100, open: 0, status: "completed", owner: "Vikram Singh" },
  { id: "helpdesk", name: "Help desk", about: "Questions and answers", done: 12, open: 21, status: "pending", owner: "Kavya Iyer" },
  { id: "mobile", name: "Mobile app", about: "The shop on a phone", done: 60, open: 9, status: "active", owner: "Ananya Rao" },
  { id: "archive", name: "Old website", about: "Kept for reading only", done: 100, open: 0, status: "archived", owner: "Rohan Mehta" },
]

export type TicketStage = "pending" | "doing" | "review" | "completed"
export const STAGES: { id: TicketStage; title: string; tone: "neutral" | "info" | "warning" | "success" }[] = [
  { id: "pending", title: "Pending", tone: "neutral" },
  { id: "doing", title: "In progress", tone: "info" },
  { id: "review", title: "Review", tone: "warning" },
  { id: "completed", title: "Completed", tone: "success" },
]
export interface Ticket {
  id: string
  title: string
  project: string
  priority: "High" | "Medium" | "Low"
  owner: string
  stage: TicketStage
}
export const TICKETS: Ticket[] = [
  { id: "T-101", title: "Checkout button is cut off on small phones", project: "Storefront", priority: "High", owner: "Rohan Mehta", stage: "pending" },
  { id: "T-102", title: "Add a filter for free rooms", project: "Booking app", priority: "Medium", owner: "Priya Nair", stage: "pending" },
  { id: "T-103", title: "Search finds nothing with an accent", project: "Help desk", priority: "Low", owner: "Kavya Iyer", stage: "pending" },
  { id: "T-104", title: "Send a receipt by email", project: "Storefront", priority: "Medium", owner: "Ananya Rao", stage: "doing" },
  { id: "T-105", title: "Two bookings for one room", project: "Booking app", priority: "High", owner: "Rohan Mehta", stage: "doing" },
  { id: "T-106", title: "Dark mode for the reports", project: "Reports", priority: "Low", owner: "Priya Nair", stage: "review" },
  { id: "T-107", title: "Sign in with a fingerprint", project: "Mobile app", priority: "Medium", owner: "Vikram Singh", stage: "review" },
  { id: "T-108", title: "Faster first page", project: "Storefront", priority: "High", owner: "Ananya Rao", stage: "completed" },
]

export const DEPLOYMENTS = [
  { id: "d1", site: "Storefront", address: "shop.example.com", place: "Production", status: "active", when: "2026-12-28T06:40:00Z", by: "Rohan Mehta" },
  { id: "d2", site: "Storefront", address: "staging.shop.example.com", place: "Staging", status: "pending", when: "2026-12-28T07:10:00Z", by: "Priya Nair" },
  { id: "d3", site: "Booking app", address: "book.example.com", place: "Production", status: "active", when: "2026-12-27T14:05:00Z", by: "Vikram Singh" },
  { id: "d4", site: "Booking app", address: "staging.book.example.com", place: "Staging", status: "failed", when: "2026-12-27T16:30:00Z", by: "Vikram Singh" },
  { id: "d5", site: "Reports", address: "reports.example.com", place: "Production", status: "active", when: "2026-12-21T09:15:00Z", by: "Ananya Rao" },
]

/** The moment the example data was written for, so that "2 hours ago" stays the same. */
export const NOW = new Date("2026-12-28T08:00:00Z")
export const ACTIVITY = [
  { id: "a1", actor: "Rohan Mehta", action: "put live", target: "Storefront", time: "2026-12-28T06:40:00Z" },
  { id: "a2", actor: "Priya Nair", action: "moved to Review", target: "Dark mode for the reports", time: "2026-12-28T05:20:00Z" },
  { id: "a3", actor: "Kavya Iyer", action: "added", target: "Search finds nothing with an accent", time: "2026-12-27T13:00:00Z" },
  { id: "a4", actor: "Vikram Singh", action: "commented on", target: "Two bookings for one room", time: "2026-12-27T10:45:00Z" },
]
