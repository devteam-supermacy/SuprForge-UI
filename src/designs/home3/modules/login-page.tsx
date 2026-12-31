"use client"
import {
  Button,
  IconButton,
  Input,
  PasswordInput,
  applyServerErrors,
  blurThenChange,
  toast,
  useSuprForm,
} from "@solonomous/solonomous-supr-ui"
import { toFieldMessages } from "@solonomous/solonomous-supr-ui/compositions/form-field"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useId, useRef, type FormEvent, type ReactNode } from "react"
import { z } from "zod"

import { PaperLeaves } from "@/designs/home3/components/paper-leaves"

/** There is no server here: this password is the wrong one, every other one is right. */
const WRONG = "wrong"

const schema = z.object({
  login: z.string().trim().min(1, "Enter your login, email or phone number"),
  password: z.string().min(1, "Enter your password"),
})

const SERVICES = [
  { name: "Google", mark: "/brand/google.svg" },
  { name: "Microsoft Office", mark: "/brand/office.svg" },
]

/**
 * The page before the door has a look of its own in some skins. They name it with these tokens; without them it is the skin's usual one.
 * The kit's parts below read the usual names.
 */
const LOOK =
  "[--sf-surface:var(--sf-login-ground,var(--sf-bg))] [--sf-field-fill:transparent] [--sf-control-border:var(--sf-login-line,var(--sf-fg-muted))] " +
  "[--sf-fill:var(--sf-login-key,var(--sf-accent))] [--sf-fill-hover:var(--sf-login-key-hover,var(--sf-accent-hover))] [--sf-on-fill:var(--sf-login-on-key,var(--sf-on-accent))] " +
  "[--sf-accent-text:var(--sf-login-link,var(--sf-accent))] [--sf-control-h-lg:52px] [--sf-field-h-md:52px] [--sf-radius-field:26px]"
/** The two square keys of the services. */
const SERVICE_LOOK = "[--sf-border:var(--sf-control-border)] [--sf-outline-bg:transparent] [--sf-outline-shadow:0_0_#0000] [--sf-control-h-lg:44px] [--sf-radius-control:12px]"

const example = () => toast("This is example data")

interface RowControl {
  id: string
  "aria-invalid"?: true
  "aria-describedby"?: string
}
/** One field with its words. The kit's `FormField` lays the label at the very edge; beside a round field it stands further in. */
function Row({ label, error, children }: { label: string; error?: string; children: (control: RowControl) => ReactNode }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-fg ps-5 text-sm">
        {label}
      </label>
      {children({ id, ...(error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {}) })}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-danger-text ps-5 text-xs">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function LoginForm() {
  const router = useRouter()
  const root = useRef<HTMLFormElement>(null)
  const form = useSuprForm({
    defaultValues: { login: "", password: "" },
    ...blurThenChange(schema),
    onSubmit: async ({ value }) => {
      await new Promise((done) => setTimeout(done, 700)) // as long as a server might take
      // which of the two is wrong is not said: it would tell a stranger who has an account
      if (value.password === WRONG) applyServerErrors(form, { password: "Login or password is wrong" })
      else router.push("/")
    },
  })
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    await form.handleSubmit()
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }
  return (
    // not the kit's `Form`: it repeats the problems in a box on top, too much for two fields
    <form ref={root} noValidate aria-label="Log in" onSubmit={submit} className="flex flex-col gap-5">
      <form.AppField name="login">
        {(f) => (
          <Row label="Login, email or phone number" error={toFieldMessages(f.state.meta.errors)[0]}>
            {(control) => (
              <Input
                {...control}
                autoComplete="username"
                name={f.name}
                value={f.state.value}
                onChange={(e) => f.handleChange(e.target.value)}
                onBlur={f.handleBlur}
              />
            )}
          </Row>
        )}
      </form.AppField>
      <form.AppField name="password">
        {(f) => (
          <Row label="Password" error={toFieldMessages(f.state.meta.errors)[0]}>
            {(control) => (
              <PasswordInput
                {...control}
                autoComplete="current-password"
                name={f.name}
                value={f.state.value}
                onChange={(e) => f.handleChange(e.target.value)}
                onBlur={f.handleBlur}
              />
            )}
          </Row>
        )}
      </form.AppField>
      <form.AppForm>
        <form.SubmitButton size="lg" className="mt-2 w-full" pendingLabel="Logging in…">
          Log in
        </form.SubmitButton>
      </form.AppForm>
    </form>
  )
}

/**
 * Signing in beside a picture of cut paper. On a phone and a tablet the picture is behind, and the form lies on a card that the
 * skin can make of glass: `--sf-login-card-bg`, `--sf-login-card-backdrop`.
 */
export function LoginPage() {
  return (
    <div className={`${LOOK} bg-surface text-fg relative grid min-h-dvh overflow-hidden font-sans max-lg:place-items-center max-lg:p-5 lg:grid-cols-2`}>
      <div className="absolute inset-0 max-sm:-start-24 lg:start-1/2">
        <PaperLeaves />
      </div>
      <main className="max-lg:rounded-dialog max-lg:shadow-overlay relative flex w-full max-w-md flex-col justify-center gap-6 px-7 py-9 max-lg:[background:var(--sf-login-card-bg,var(--sf-surface))] max-lg:[backdrop-filter:var(--sf-login-card-backdrop,none)] sm:px-10 lg:mx-auto lg:px-12">
        <h1 className="font-display mb-2 text-center text-4xl leading-tight font-medium">Log in</h1>
        <LoginForm />
        <div className="text-fg flex items-center gap-3 text-xs">
          <span aria-hidden="true" className="border-control flex-1 border-t" />
          or log in with
          <span aria-hidden="true" className="border-control flex-1 border-t" />
        </div>
        <div className={`flex justify-center gap-3.5 ${SERVICE_LOOK}`}>
          {SERVICES.map(({ name, mark }) => (
            <IconButton key={name} label={`Log in with ${name}`} variant="outline" size="lg" onClick={example}>
              <Image src={mark} alt="" width={24} height={24} unoptimized className="size-6 max-w-none shrink-0" />
            </IconButton>
          ))}
        </div>
        <Button variant="link" className="self-center" onClick={example}>
          Forgot login or password?
        </Button>
      </main>
    </div>
  )
}
