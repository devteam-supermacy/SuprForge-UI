"use client"
import { blurThenChange, normalizeRule, useSuprForm, useWatch } from "@solonomous/solonomous-supr-ui"
import { Bug, Crown, Mail, MessageCircle, Paintbrush, UserRound, Zap, type LucideIcon } from "lucide-react"
import { z } from "zod"

import { AuroraCard } from "@/designs/home1/components/aurora-card"
import { STATES } from "@/designs/home1/data/pages"

import { FormSheet, SheetChoice, SheetField, SheetForm, type SheetBond } from "./form-sheet"
import { Silhouette, StatePill } from "./workspace-parts"

export interface NewUser {
  name: string
  email: string
  role: string
}

const ROLES: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "Admin", label: "Admin", icon: Crown },
  { value: "Developer", label: "Developer", icon: Zap },
  { value: "Designer", label: "Designer", icon: Paintbrush },
  { value: "Reviewer", label: "Reviewer", icon: MessageCircle },
  { value: "Tester", label: "Tester", icon: Bug },
]

interface NewUserFormProps {
  /** Addresses that have a user already. */
  taken: string[]
  onAdd: (user: NewUser) => void
  bond: SheetBond
}

/** The new user as the page will show them, while the form is filled in. */
const Preview = ({ name, email, role }: NewUser) => (
  <AuroraCard label="Preview" tone="mist" className="flex min-h-[200px] flex-col p-3.5">
    <Silhouette />
    <div className="flex">
      <StatePill mark={STATES.pending.mark}>{STATES.pending.label}</StatePill>
    </div>
    <div className="mt-auto min-w-0">
      <p className="truncate text-xl">{name.trim() || "Their name"}</p>
      <p className="truncate text-xs">{[role, email.trim()].filter(Boolean).join(" · ") || "Role and email"}</p>
    </div>
  </AuroraCard>
)

function NewUserForm({ taken, onAdd, bond }: NewUserFormProps) {
  const schema = z.object({
    name: z.string().trim().min(2, "Enter at least 2 letters"),
    email: z
      .string()
      .trim()
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter an email such as name@example.com")
      .refine((email) => !taken.includes(email.toLowerCase()), "A user with this email is there already"),
    role: z.string().min(1, "Choose a role"),
  })
  const form = useSuprForm({
    defaultValues: { name: "", email: "", role: "" },
    ...blurThenChange(schema),
    onSubmit: ({ value }) =>
      onAdd({ name: normalizeRule("name", value.name), email: normalizeRule("email", value.email), role: value.role }),
  })
  const typed: NewUser = {
    name: useWatch<string>({ form, name: "name" }),
    email: useWatch<string>({ form, name: "email" }),
    role: useWatch<string>({ form, name: "role" }),
  }
  return (
    <SheetForm form={form} bond={bond} title="New user" action="Add user">
      <Preview {...typed} />
      <form.AppField name="name">{(f) => <SheetField field={f} label="Full name" icon={<UserRound />} maxLength={80} required />}</form.AppField>
      <form.AppField name="email">{(f) => <SheetField field={f} label="Email" icon={<Mail />} type="email" maxLength={254} hint="The invitation goes to this address" required />}</form.AppField>
      <form.AppField name="role">{(f) => <SheetChoice field={f} label="Role" required items={ROLES} />}</form.AppField>
    </SheetForm>
  )
}

export interface NewUserSheetProps extends Pick<NewUserFormProps, "taken" | "onAdd"> {
  open: boolean
  onClose: () => void
}

export function NewUserSheet({ open, onClose, taken, onAdd }: NewUserSheetProps) {
  return (
    <FormSheet open={open} onClose={onClose} title="New user">
      {(bond) => <NewUserForm bond={bond} taken={taken} onAdd={onAdd} />}
    </FormSheet>
  )
}
