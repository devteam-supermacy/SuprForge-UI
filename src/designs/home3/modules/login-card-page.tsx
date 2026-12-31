"use client"
import { Button, IconButton, applyServerErrors, blurThenChange, toast, useSuprForm } from "@solonomous/solonomous-supr-ui"
import { toFieldMessages } from "@solonomous/solonomous-supr-ui/compositions/form-field"
import { Asterisk, LockKeyhole, Sparkle, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { useRef, type FormEvent } from "react"
import { z } from "zod"

import { BrandMark, type BrandMarkProps } from "@/designs/home3/components/brand-mark"
import { KeyField } from "@/designs/home3/components/key-field"

import { KEY, LIME, LoginScene } from "./login-scene"

/** There is no server here: this password is the wrong one, every other one is right. */
const WRONG = "wrong"

const schema = z.object({
  user: z.string().trim().min(1, "Enter your username or email"),
  password: z.string().min(1, "Enter your password"),
})

const SERVICES: { brand: BrandMarkProps["brand"]; name: string }[] = [
  { brand: "google", name: "Google" },
  { brand: "apple", name: "Apple" },
  { brand: "facebook", name: "Facebook" },
]

const example = () => toast("This is example data")

function LoginForm() {
  const router = useRouter()
  const root = useRef<HTMLFormElement>(null)
  const form = useSuprForm({
    defaultValues: { user: "", password: "" },
    ...blurThenChange(schema),
    onSubmit: async ({ value }) => {
      await new Promise((done) => setTimeout(done, 700)) // as long as a server might take
      // which of the two is wrong is not said: it would tell a stranger who has an account
      if (value.password === WRONG) applyServerErrors(form, { password: "Username or password is wrong" })
      else router.push("/")
    },
  })
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    await form.handleSubmit()
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }
  return (
    <form ref={root} noValidate aria-label="Log in" onSubmit={submit} className="flex flex-col gap-4">
      <form.AppField name="user">
        {(f) => (
          <KeyField
            label="Username or email"
            icon={<User />}
            autoComplete="username"
            name={f.name}
            value={f.state.value}
            onValueChange={f.handleChange}
            onBlur={f.handleBlur}
            error={toFieldMessages(f.state.meta.errors)[0]}
          />
        )}
      </form.AppField>
      <form.AppField name="password">
        {(f) => (
          <KeyField
            label="Password"
            icon={<LockKeyhole />}
            type="password"
            autoComplete="current-password"
            name={f.name}
            value={f.state.value}
            onValueChange={f.handleChange}
            onBlur={f.handleBlur}
            error={toFieldMessages(f.state.meta.errors)[0]}
          />
        )}
      </form.AppField>
      <Button variant="link" size="sm" className="self-end" onClick={example}>
        Forgot password?
      </Button>
      <form.AppForm>
        <form.SubmitButton size="lg" shape="pill" className="w-full" pendingLabel="Logging in…">
          Log in
        </form.SubmitButton>
      </form.AppForm>
    </form>
  )
}

/** Signing in on one card: in the middle of a wide screen, the whole width of a phone. */
export function LoginCardPage() {
  return (
    <div className="text-fg relative grid min-h-dvh place-items-center overflow-hidden p-4 font-sans [background:var(--sf-page-ground,var(--sf-bg))]">
      <LoginScene />
      <div className="relative w-full max-w-md">
        <main className="bg-surface rounded-card shadow-overlay relative flex flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-col items-center text-center">
            <span aria-hidden="true" className={`relative size-24 ${KEY} ${LIME}`}>
              <Asterisk className="size-14" />
              <Sparkle className="absolute end-3 bottom-3 size-4 fill-current" />
            </span>
            <h1 className="font-display mt-5 text-4xl leading-tight">Welcome back!</h1>
            <p className="text-fg-muted mt-1 text-sm">Please log in to continue</p>
          </div>
          <LoginForm />
          <div className="text-fg-muted flex items-center gap-3 text-xs">
            <span aria-hidden="true" className="border-border flex-1 border-t" />
            or continue with
            <span aria-hidden="true" className="border-border flex-1 border-t" />
          </div>
          <div className="flex justify-center gap-5">
            {SERVICES.map(({ brand, name }) => (
              <IconButton key={brand} label={`Continue with ${name}`} variant="outline" shape="pill" size="lg" onClick={example}>
                <BrandMark brand={brand} />
              </IconButton>
            ))}
          </div>
          <p className="text-fg-muted flex flex-wrap items-center justify-center gap-x-1.5 text-sm">
            Don’t have an account?
            <Button variant="link" size="sm" onClick={example}>
              Sign up
            </Button>
          </p>
        </main>
      </div>
    </div>
  )
}
