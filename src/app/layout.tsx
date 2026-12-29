import {
  ConfirmProvider,
  Toaster,
  TooltipProvider,
  appearanceBootScript,
} from "@solonomous/solonomous-supr-ui"
import type { Metadata } from "next"
import { Archivo, Doto, Urbanist } from "next/font/google"

import "./globals.css"

import { MessageToaster } from "@/components/message-toast"
import { QuestionToastProvider } from "@/components/question-toast"
import { APPEARANCE } from "@/shell/appearance"
import { DEFAULT_SKIN } from "@/shell/skins"

export const metadata: Metadata = {
  title: "SuprForge UI",
  description: "The SuprForge dashboard with example data, for making skins.",
}

// the font of the skin "Lime glass" (theme-engine/definitions/lime-glass.ts)
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" })
// the fonts of the skin "Aurora glass": a wide grotesque, and figures made of dots
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })
const doto = Doto({ subsets: ["latin"], axes: ["ROND"], variable: "--font-doto" })

// runs before the first paint, so the page never flashes in another skin
const boot = appearanceBootScript(APPEARANCE)

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${archivo.variable} ${doto.variable}`}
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
        className="[font-stretch:var(--sf-font-stretch,normal)] in-data-[brand=webally-ai]:[--sf-cta-fg:var(--wa-brand-ink)] in-data-[brand=webally-ai]:[--wa-gg-fg:var(--sf-cta-fg)] in-data-[brand=webally-ai]:[--sf-on-fill:var(--sf-cta-fg)] in-data-[brand=webally-ai]:[--sf-selected-fg:var(--sf-cta-fg)]"
      >
        <TooltipProvider delay={250}>
          <ConfirmProvider>
            <QuestionToastProvider>{children}</QuestionToastProvider>
          </ConfirmProvider>
        </TooltipProvider>
        <MessageToaster />
        {/* for the messages that parts of the kit raise themselves */}
        <Toaster />
      </body>
    </html>
  )
}
