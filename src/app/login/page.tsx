import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { currentDesign } from "@/designs/current"
import { LoginCardPage } from "@/designs/home3/modules/login-card-page"
import { LoginPage } from "@/designs/home3/modules/login-page"

export const metadata: Metadata = { title: "Sign in · SuprForge UI" }

export default async function Page() {
  // only the third design has this page
  if ((await currentDesign()) !== "home3") redirect("/")
  // which of the two is the skin's choice, as with the menu of the frame
  return (
    <>
      <div className="[display:var(--sf-login-leaves-display,none)]">
        <LoginPage />
      </div>
      <div className="[display:var(--sf-login-card-display,block)]">
        <LoginCardPage />
      </div>
    </>
  )
}
