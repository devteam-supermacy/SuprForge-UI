"use client"
import { toast } from "@/designs/home1/components/message-toast"
import {
  Button,
  Checkbox,
  Input,
  PageHeader,
  Progress,
  RadioGroup,
  Slider,
  Switch,
  Textarea,
} from "@solonomous/solonomous-supr-ui"
import { useState, type ReactNode } from "react"

import { AuroraCard } from "@/designs/home1/components/aurora-card"
import { DotFigure } from "@/designs/home1/components/dot-figure"

import { Mark, PAGE_GRID, Silhouette, StatePill } from "./workspace-parts"

const START = { name: "Ananya Rao", email: "ananya@example.com", phone: "98765", about: "Runs the storefront team." }

const Section = ({ title, note, children }: { title: string; note: string; children: ReactNode }) => (
  <section aria-label={title} className="flex flex-col gap-3">
    <h2 className="flex items-baseline gap-3 text-xl">
      {title} <span className="text-fg-muted text-xs">{note}</span>
    </h2>
    {children}
  </section>
)

export function SettingsPage() {
  const [me, setMe] = useState(START)
  /** Cancel counts up, which puts the messages back as they were. */
  const [round, setRound] = useState(0)
  const change = (key: keyof typeof START) => (e: { target: { value: string } }) => setMe((m) => ({ ...m, [key]: e.target.value }))
  const checks = [
    { label: "Name", ok: me.name.trim() !== "" },
    { label: "Email", ok: /^\S+@\S+\.\S+$/.test(me.email) },
    { label: "Phone", ok: /^\d{10}$/.test(me.phone) },
    { label: "About you", ok: me.about.trim() !== "" },
  ]
  const [nameCheck, emailCheck, phoneCheck, aboutCheck] = checks
  const right = checks.filter((c) => c.ok).length
  const share = (right / checks.length) * 100
  return (
    <div className={PAGE_GRID}>
      <div className="flex min-w-0 flex-col gap-7">
        <PageHeader
          title="Settings"
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="lg" onClick={() => { setMe(START); setRound((n) => n + 1) }}>Cancel</Button>
              <Button size="lg" disabled={right < checks.length} onClick={() => toast.success("Settings saved")}>Save</Button>
            </div>
          }
        />
        <Section title="Profile" note="What others see of you">
          <AuroraCard label="Your details" className="p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Name" value={me.name} onChange={change("name")} error={nameCheck!.ok ? undefined : "Enter your name"} />
              <Input label="Email" type="email" value={me.email} onChange={change("email")} error={emailCheck!.ok ? undefined : "Enter an email address"} />
              <Input label="Phone" type="tel" value={me.phone} onChange={change("phone")} error={phoneCheck!.ok ? undefined : "Enter a 10 digit number"} />
              <Input label="Workspace" hint="Only an owner can change it" disabled defaultValue="Acme Studio" />
              <div className="sm:col-span-2">
                <Textarea label="About you" value={me.about} onChange={change("about")} error={aboutCheck!.ok ? undefined : "Say what you do"} />
              </div>
            </div>
          </AuroraCard>
        </Section>
        <Section title="Messages" note="What we write to you about">
          <div key={round} className="grid gap-2 lg:grid-cols-2">
            <AuroraCard label="Which messages" className="flex flex-col gap-5 p-5">
              <Switch label="Email me when a site goes live" defaultChecked />
              <Switch label="Email me when a build fails" />
              <Checkbox label="Also send a summary every Monday" defaultChecked />
            </AuroraCard>
            <AuroraCard label="How often and how loud" className="flex flex-col gap-5 p-5">
              <RadioGroup
                label="How often"
                defaultValue="day"
                options={[
                  { value: "now", label: "At once" },
                  { value: "day", label: "Once a day" },
                  { value: "week", label: "Once a week" },
                ]}
              />
              <Slider label="Volume" defaultValue={40} />
            </AuroraCard>
          </div>
        </Section>
      </div>
      <AuroraCard label="Your profile" className="p-2">
        <AuroraCard label="How others see you" tone="mist" className="flex min-h-[250px] flex-col p-4">
          <Silhouette />
          <div className="flex">
            <StatePill mark="bg-success">Online</StatePill>
          </div>
          <div className="mt-auto">
            <p className="truncate text-xl">{me.name || "No name"}</p>
            <p className="truncate text-xs">{me.about}</p>
          </div>
        </AuroraCard>
        <AuroraCard label="Profile complete" tone="meadow" className="mt-2 p-4">
          <h2 className="text-sm">Profile complete</h2>
          <p className="mt-3 flex items-end justify-between">
            <DotFigure size="lg">{share}%</DotFigure>
            <span className="text-xs">{right} of {checks.length} filled in</span>
          </p>
          <Progress className="mt-3" value={share} aria-label={`${share}% of the profile is filled in`} />
        </AuroraCard>
        <ul className="flex flex-col gap-2 p-2 pt-4 text-xs">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2">
              <Mark className={c.ok ? "bg-success" : "bg-danger"} />
              {c.label}
              <span className="text-fg-muted ms-auto">{c.ok ? "Done" : "Needs a look"}</span>
            </li>
          ))}
        </ul>
      </AuroraCard>
    </div>
  )
}
