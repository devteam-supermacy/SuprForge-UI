import {
  ConfirmProvider,
  Toaster,
  TooltipProvider,
  appearanceBootScript,
} from "@solonomous/solonomous-supr-ui"
import type { Metadata } from "next"
import { Urbanist } from "next/font/google"

import "./globals.css"

import { APPEARANCE } from "@/shell/appearance"
import { SIDE_NAV_BOOT } from "@/shell/side-nav-boot"
import { DEFAULT_SKIN } from "@/shell/skins"

export const metadata: Metadata = {
  title: "SuprForge UI",
  description: "The SuprForge dashboard with example data, for making skins.",
}

// the font of the skins "Lime workspace" and "Lime glass" (theme-engine/definitions)
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" })

// runs before the first paint, so the page never flashes in another skin
const boot = `${appearanceBootScript(APPEARANCE)};${SIDE_NAV_BOOT}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={urbanist.variable}
      data-theme="light"
      data-brand={DEFAULT_SKIN}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      {/* the orange glass skin writes white on its brand fill, as in SuprForge; other skins are not touched */}
      <body
        suppressHydrationWarning
        className="in-data-[brand=webally-ai]:[--sf-cta-fg:var(--wa-brand-ink)] in-data-[brand=webally-ai]:[--wa-gg-fg:var(--sf-cta-fg)] in-data-[brand=webally-ai]:[--sf-on-fill:var(--sf-cta-fg)] in-data-[brand=webally-ai]:[--sf-selected-fg:var(--sf-cta-fg)]"
      >
        <TooltipProvider delay={250}>
          <ConfirmProvider>{children}</ConfirmProvider>
        </TooltipProvider>
        <Toaster />
      </body>
    </html>
  )
}
