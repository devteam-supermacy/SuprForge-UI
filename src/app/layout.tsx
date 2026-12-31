import {
  ConfirmProvider,
  Toaster,
  TooltipProvider,
  appearanceBootScript,
} from "@solonomous/solonomous-supr-ui"
import type { Metadata } from "next"
import { Archivo, Doto, Urbanist } from "next/font/google"

import "./globals.css"

import { currentDesign } from "@/designs/current"
import { MessageToaster } from "@/designs/home1/components/message-toast"
import { QuestionToastProvider } from "@/designs/home1/components/question-toast"
import { APPEARANCE as APPEARANCE1 } from "@/designs/home1/shell/appearance"
import { APPEARANCE as APPEARANCE2 } from "@/designs/home2/shell/appearance"
import { APPEARANCE as APPEARANCE3 } from "@/designs/home3/shell/appearance"
import { SIDE_NAV_BOOT } from "@/designs/home3/shell/side-nav-boot"

export const metadata: Metadata = {
  title: "SuprForge UI",
  description: "The SuprForge dashboard with example data, in three designs.",
}

// the font of the lime skins (designs 2 and 3)
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" })
// the fonts of the skin "Aurora glass" (design 1): a wide grotesque, and figures made of dots
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })
const doto = Doto({ subsets: ["latin"], axes: ["ROND"], variable: "--font-doto" })

/** The skin a design starts with, and what runs before the first paint, so that the page never flashes in another skin. */
const START = {
  home1: { skin: APPEARANCE1.defaultBrand, boot: appearanceBootScript(APPEARANCE1) },
  home2: { skin: APPEARANCE2.defaultBrand, boot: appearanceBootScript(APPEARANCE2) },
  home3: { skin: APPEARANCE3.defaultBrand, boot: `${appearanceBootScript(APPEARANCE3)};${SIDE_NAV_BOOT}` },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const design = await currentDesign()
  const { skin, boot } = START[design]
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${archivo.variable} ${doto.variable}`}
      data-theme="light"
      data-brand={skin}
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
            {/* the gallery examples of design 1 are shared, so its provider stands around every design */}
            <QuestionToastProvider>{children}</QuestionToastProvider>
          </ConfirmProvider>
        </TooltipProvider>
        {design === "home1" ? <MessageToaster /> : null}
        <Toaster />
      </body>
    </html>
  )
}
