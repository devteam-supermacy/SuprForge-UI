import type { Metadata } from "next"

import { LoginCardPage } from "@/modules/login-card-page"
import { LoginPage } from "@/modules/login-page"

export const metadata: Metadata = { title: "Sign in · SuprForge UI" }

export default function Page() {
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
