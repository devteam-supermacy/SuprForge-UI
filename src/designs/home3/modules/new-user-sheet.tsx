"use client"

import { Badge, Button, Form, ToggleGroup, blurThenChange, useFormDirty, useSuprForm, useWatch } from "@solonomous/solonomous-supr-ui"
import { FormField, toFieldMessages } from "@solonomous/solonomous-supr-ui/compositions/form-field"
import { RuleInput, type RuleInputProps } from "@solonomous/solonomous-supr-ui/compositions/rule-input"
import { Bug, Code, Eye, Mail, Palette, ShieldCheck, User, UserPlus, type LucideIcon } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { z } from "zod"

import { AskDialog, DialogHead } from "@/designs/home3/components/ask-dialog"
import { FaceKey } from "@/designs/home3/components/face-key"
import { NotchCard } from "@/designs/home3/components/notch-card"
import { SideSheet } from "@/designs/home3/components/side-sheet"

export interface NewUser {
  name: string
  email: string
  role: string
}

const EMPTY = { name: "", email: "", role: "", note: "" }

const ROLE: Record<string, { icon: LucideIcon; about: string }> = {
  Admin: { icon: ShieldCheck, about: "Can change everything, users and settings too" },
  Developer: { icon: Code, about: "Works on projects and puts sites live" },
  Designer: { icon: Palette, about: "Works on projects and their tickets" },
  Reviewer: { icon: Eye, about: "Reads everything and approves work" },
  Tester: { icon: Bug, about: "Opens tickets and closes them" },
}

/** A field with a sign at its start. */
function SignField({
  icon: Icon,
  label,
  hint,
  errors,
  ...input
}: Pick<RuleInputProps, "rule" | "name" | "value" | "onValueChange" | "onBlur" | "placeholder"> & {
  icon: LucideIcon
  label: string
  hint?: string
  errors: readonly unknown[]
}) {
  const [error] = toFieldMessages(errors)
  return (
    <FormField label={label} hint={error ? undefined : hint} error={error} required>
      {({ labelId, ...control }) => (
        <div className="relative flex items-center">
          <Icon aria-hidden className="text-fg-muted pointer-events-none absolute start-3.5 z-10 size-4" />
          <RuleInput {...control} {...input} autoComplete="off" className="ps-10" />
        </div>
      )}
    </FormField>
  )
}

function NewUserForm({
  roles,
  taken,
  onCancel,
  onAdd,
  onDirty,
}: {
  roles: string[]
  taken: string[]
  onCancel: () => void
  onAdd: (user: NewUser) => void
  onDirty: (dirty: boolean) => void
}) {
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, "Enter at least 2 letters"),
        email: z
          .string()
          .trim()
          .pipe(z.email("Enter a valid email"))
          .refine((email) => !taken.includes(email.toLowerCase()), "Someone with this email is already here"),
        role: z.string().min(1, "Choose a role"),
        note: z.string(),
      }),
    [taken]
  )
  const form = useSuprForm({
    defaultValues: EMPTY,
    ...blurThenChange(schema),
    onSubmit: async ({ value }) => onAdd({ name: value.name.trim(), email: value.email.trim(), role: value.role }),
  })
  const dirty = useFormDirty(form)
  useEffect(() => onDirty(dirty), [dirty, onDirty])
  const name = useWatch<string>({ name: "name", form }).trim()
  const email = useWatch<string>({ name: "email", form }).trim()
  const role = useWatch<string>({ name: "role", form })
  return (
    <Form form={form} label="New user" labels={{ name: "Full name", email: "Email", role: "Role" }} className="min-h-full gap-5">
      {/* the person as they are typed; a screen reader has the fields themselves */}
      <div aria-hidden="true">
        <NotchCard tone="accent">
          <div className="flex items-center gap-4">
            <FaceKey name={name || "New user"} size="2xl" decorative />
            <div className="min-w-0 flex-1">
              <p className="font-display truncate text-xl leading-tight">{name || "New user"}</p>
              <p className="text-fg-muted truncate text-sm">{email || "name@example.com"}</p>
            </div>
            {role ? <Badge variant="outline">{role}</Badge> : null}
          </div>
        </NotchCard>
      </div>
      <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-4">
        <form.AppField name="name">
          {(f) => (
            <SignField
              icon={User}
              label="Full name"
              rule="name"
              placeholder="First and last name"
              name={f.name}
              value={f.state.value}
              onValueChange={f.handleChange}
              onBlur={f.handleBlur}
              errors={f.state.meta.errors}
            />
          )}
        </form.AppField>
        <form.AppField name="email">
          {(f) => (
            <SignField
              icon={Mail}
              label="Email"
              hint="The invitation goes here"
              rule="email"
              placeholder="name@example.com"
              name={f.name}
              value={f.state.value}
              onValueChange={f.handleChange}
              onBlur={f.handleBlur}
              errors={f.state.meta.errors}
            />
          )}
        </form.AppField>
      </div>
      <form.AppField name="role">
        {(f) => (
          <FormField label="Role" hint={ROLE[f.state.value]?.about} error={toFieldMessages(f.state.meta.errors)[0]} required group>
            {() => (
              <ToggleGroup
                appearance="chips"
                label="Role"
                value={f.state.value}
                onValueChange={(next) => {
                  f.handleChange(next)
                  f.handleBlur()
                }}
                items={roles.map((value) => {
                  const Icon = ROLE[value]?.icon ?? User
                  return { value, label: value, icon: <Icon className="size-4" />, className: "min-h-11 grow basis-[30%]" }
                })}
              />
            )}
          </FormField>
        )}
      </form.AppField>
      <form.AppField name="note">{(f) => <f.TextareaField label="Message" placeholder="Say hello" hint="Optional, sent with the invitation" rows={3} />}</form.AppField>
      <div className="bg-surface sticky bottom-0 z-20 -mx-4 mt-auto -mb-4 grid grid-cols-[auto_1fr] gap-2 p-4">
        <Button variant="outline" size="lg" onClick={onCancel}>
          Cancel
        </Button>
        <form.AppForm>
          <form.SubmitButton size="lg" pendingLabel="Adding…">
            Add user
          </form.SubmitButton>
        </form.AppForm>
      </div>
    </Form>
  )
}

/** The form for a new user, in a drawer from the right. It asks before typed words are lost. */
export function NewUserSheet({
  open,
  onOpenChange,
  roles,
  taken,
  onAdd,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  roles: string[]
  /** Emails that are in use, in lower case. */
  taken: string[]
  onAdd: (user: NewUser) => void
}) {
  const dirty = useRef(false)
  const [asking, setAsking] = useState(false)
  const [setDirty] = useState(() => (next: boolean) => {
    dirty.current = next
  })
  const close = () => {
    if (dirty.current) setAsking(true)
    else onOpenChange(false)
  }
  return (
    <SideSheet
      open={open}
      onOpenChange={(next) => {
        if (!next) close()
      }}
      width="w-[min(40rem,100vw)]"
      title={<DialogHead icon={<UserPlus />}>New user</DialogHead>}
      description="They get an invitation by email."
    >
      <NewUserForm roles={roles} taken={taken} onCancel={close} onAdd={onAdd} onDirty={setDirty} />
      <AskDialog
        open={asking}
        tone="danger"
        title="Discard this user?"
        description="What you typed will be lost."
        cancelLabel="Keep editing"
        confirmLabel="Discard"
        onAnswer={(yes) => {
          setAsking(false)
          if (yes) onOpenChange(false)
        }}
      />
    </SideSheet>
  )
}
