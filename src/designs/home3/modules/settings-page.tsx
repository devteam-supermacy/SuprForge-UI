"use client"
import {
  Button,
  Checkbox,
  Input,
  Panel,
  RadioGroup,
  Slider,
  Switch,
  Textarea,
  toast,
} from "@solonomous/solonomous-supr-ui"

import { CheckKey } from "@/designs/home3/components/check-key"

import { PageTop } from "./page-top"

export function SettingsPage() {
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <PageTop title="Settings" description="Every kind of field on one page." />
      <Panel title="Profile">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" defaultValue="Ananya Rao" />
          <Input label="Email" type="email" defaultValue="ananya@example.com" />
          <Input label="Phone" error="Enter a 10 digit number" defaultValue="98765" />
          <Input label="Workspace" hint="Only an owner can change it" disabled defaultValue="Acme Studio" />
          <div className="sm:col-span-2">
            <Textarea label="About you" defaultValue="Runs the storefront team." />
          </div>
        </div>
      </Panel>
      <Panel title="Messages">
        <div className="flex flex-col gap-4">
          <Switch label="Email me when a site goes live" defaultChecked />
          <Switch label="Email me when a build fails" />
          <CheckKey label="Also send a summary every Monday">
            <Checkbox defaultChecked />
          </CheckKey>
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
        </div>
      </Panel>
      <div className="flex justify-end gap-3">
        <Button variant="outline">Cancel</Button>
        <Button onClick={() => toast.success("Settings saved")}>Save</Button>
      </div>
    </div>
  )
}
