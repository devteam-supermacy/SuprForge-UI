"use client"
/* The form in a drawer that "New user" and "New task" share: title, fields, two buttons, and the question before typing is lost. */
import { Button, FormField, IconButton, toFieldMessages, useFormDirty, useUnsavedChanges } from "@solonomous/solonomous-supr-ui"
import { Plus, X, type LucideIcon } from "lucide-react"
import { createContext, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react"

import { FilterChips } from "@/designs/home1/components/filter-chips"
import { GlassDrawer } from "@/designs/home1/components/glass-drawer"
import { GlassQuestion } from "@/designs/home1/components/glass-question"
import { IconField, type IconFieldProps } from "@/designs/home1/components/icon-field"

/** After the first try to add, every field says what is wrong with it. */
const Tried = createContext(false)

/** A field of `useSuprForm`, as `form.AppField` hands it out. */
interface FieldLike {
  name: string
  state: { value: string; meta: { errors: unknown[]; isBlurred: boolean; isDirty: boolean } }
  handleChange: (value: string) => void
  handleBlur: () => void
}
/** What is wrong with a field: before the first try only once it was filled in and left. */
function useError({ state: { meta } }: FieldLike): string | undefined {
  const tried = useContext(Tried)
  return tried || (meta.isBlurred && meta.isDirty) ? toFieldMessages(meta.errors)[0] : undefined
}

export interface SheetFieldProps extends Pick<IconFieldProps, "label" | "icon" | "type" | "placeholder" | "maxLength" | "hint" | "required"> {
  field: FieldLike
}
/** A line of text. */
export function SheetField({ field, ...props }: SheetFieldProps) {
  return (
    <IconField
      {...props}
      name={field.name}
      autoComplete="off"
      value={field.state.value}
      onValueChange={field.handleChange}
      onBlur={field.handleBlur}
      error={useError(field)}
    />
  )
}

export interface SheetChoiceProps {
  field: FieldLike
  label: string
  required?: boolean
  items: { value: string; label: string; icon: LucideIcon }[]
}
/** One of a few, as chips. */
export function SheetChoice({ field, label, required, items }: SheetChoiceProps) {
  return (
    <FormField label={label} group required={required} error={useError(field)}>
      {({ id, labelId, ...aria }) => (
        <div id={id} role="group" aria-labelledby={labelId} aria-describedby={aria["aria-describedby"]} aria-invalid={aria["aria-invalid"]}>
          <FilterChips
            label={label}
            value={field.state.value}
            onValueChange={(value) => {
              field.handleChange(value)
              field.handleBlur()
            }}
            items={items.map(({ icon: Icon, ...item }) => ({ ...item, icon: <Icon /> }))}
          />
        </div>
      )}
    </FormField>
  )
}

/** What the drawer and the form in it say to each other. */
export interface SheetBond {
  onCancel: () => void
  /** Hands out the way to leave, for Escape and a press beside the drawer. */
  onGuard: (leave: () => void) => void
  /** The field where the typing starts. */
  first: RefObject<HTMLElement | null>
}

export interface SheetFormProps {
  form: Parameters<typeof useFormDirty>[0] & { handleSubmit: () => Promise<unknown> }
  bond: SheetBond
  title: string
  /** Words on the button that adds it. */
  action: string
  children: ReactNode
}

export function SheetForm({ form, bond: { onCancel, onGuard, first }, title, action, children }: SheetFormProps) {
  const dirty = useFormDirty(form)
  useUnsavedChanges(dirty) // the browser asks before the page is closed
  const [tried, setTried] = useState(false)
  const [asking, setAsking] = useState(false)
  const typedIn = useRef<Element | null>(null)
  /** Leaves the form, or asks first when something was typed. Called again, it takes the question back. */
  const leave = () => {
    if (!dirty) return onCancel()
    if (!asking) typedIn.current = document.activeElement
    setAsking(!asking)
  }
  useEffect(() => onGuard(leave))
  // back to the typing, once the form can be used again
  useEffect(() => {
    if (!asking && typedIn.current instanceof HTMLElement) typedIn.current.focus()
  }, [asking])

  const box = useRef<HTMLFormElement>(null)
  const place = useCallback(
    (el: HTMLFormElement | null) => {
      box.current = el
      first.current = el?.querySelector("input") ?? null
    },
    [first]
  )
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setTried(true)
    await form.handleSubmit()
    // to the first field that is not right yet, when its error is there
    requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("input[aria-invalid=true], [aria-invalid=true] [tabindex='0']")?.focus())
  }
  return (
    <div className="relative">
      <form ref={place} noValidate inert={asking} aria-label={title} onSubmit={submit} className="bg-bg flex min-h-dvh flex-col">
        <div className="flex flex-1 flex-col gap-6 p-5 [background:var(--sf-page-ground,none)]">
          <div className="flex items-center justify-between gap-4">
            {/* the drawer has the same words as its name */}
            <p aria-hidden="true" className="font-display text-4xl leading-none">
              {title}
            </p>
            <IconButton label="Close" size="lg" shape="pill" variant="outline" onClick={leave}>
              <X aria-hidden className="size-4" />
            </IconButton>
          </div>
          <Tried value={tried}>{children}</Tried>
          <div className="mt-auto flex gap-2 pt-2">
            <Button variant="outline" size="lg" onClick={leave}>
              Cancel
            </Button>
            <Button type="submit" size="lg" className="flex-1">
              <Plus aria-hidden />
              {action}
            </Button>
          </div>
        </div>
      </form>
      {asking ? (
        <GlassQuestion title="Discard unsaved changes?" confirmLabel="Discard" cancelLabel="Keep editing" onConfirm={onCancel} onCancel={leave}>
          Your changes in this form have not been saved.
        </GlassQuestion>
      ) : null}
    </div>
  )
}

export interface FormSheetProps {
  open: boolean
  onClose: () => void
  title: string
  /** A `SheetForm`. Each time the drawer opens it is new. */
  children: (bond: SheetBond) => ReactNode
}

export function FormSheet({ open, onClose, title, children }: FormSheetProps) {
  const guard = useRef(onClose)
  const first = useRef<HTMLElement>(null)
  const onGuard = useCallback((leave: () => void) => {
    guard.current = leave
  }, [])
  return (
    <GlassDrawer open={open} onRequestClose={() => guard.current()} label={title} initialFocus={first} width="w-[min(36rem,100vw)]">
      {children({ onCancel: onClose, onGuard, first })}
    </GlassDrawer>
  )
}
