/** Example data of the bar on top of every page: invented appointments, in minutes since midnight. */
export const SCHEDULE_DAY = "28 December"
export const SCHEDULE_FROM = 13 * 60 + 25
export const SCHEDULE_TO = 16 * 60
export const SCHEDULE_NOW = 14 * 60 + 46
export const SCHEDULE_TICKS = [14 * 60, 15 * 60]
export const SCHEDULE = [
  { id: "s1", title: "Stand-up", from: 13 * 60 + 25, to: 13 * 60 + 57, people: ["Rohan Mehta"] },
  { id: "s2", title: "Storefront review", from: 14 * 60 + 14, to: 14 * 60 + 56, people: ["Priya Nair", "Vikram Singh"] },
  { id: "s3", title: "Booking app, plan the week", from: 15 * 60 + 14, to: 16 * 60, people: ["Kavya Iyer", "Ananya Rao"] },
]
export const clock = (minutes: number) =>
  `${((Math.floor(minutes / 60) + 11) % 12) + 1}:${String(minutes % 60).padStart(2, "0")} ${minutes < 720 ? "am" : "pm"}`
