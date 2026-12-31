/**
 * AURORA GLASS: a calm light-grey room with frosted panes in it, and a few panes that glow.
 *
 * Grounds: pale grey page, frosted white panes; in dark near-black with smoked panes. Everything else stays grey.
 * Colour has two jobs. Neon yellow (`sf-cta-*`) marks what is new or happening now. The aurora gradients
 * (`sf-aurora-*`) are for the few cards that need attention, never for a whole row and never for the page.
 * Selected is a white pill; only the chosen filter above a list (`sf-filter-chip-*`) and a question that waits for yes or no (`sf-question-*`) are blue. Main buttons are near-black in light and neon in dark. Text on an aurora is white, over light glass.
 * Type: a wide grotesque, light in titles; big figures are made of dots (`sf-font-figure`).
 * Shape: round controls, large soft corners. Depth: blur and a light edge, hardly any shadow.
 * Never: neon as text on a light ground, a gradient behind small print of another colour, hard lines.
 *
 * Needs the fonts Archivo (with its width axis) as `--font-archivo` and Doto as `--font-doto` (src/app/layout.tsx).
 */
import type { Material, Value } from "../material.ts"
import { defineSkin, readable } from "../skin.ts"

// ── 1. Colours ──────────────────────────────────────────────────────────────────────────────────────────────────────
type Palette = Record<keyof typeof LIGHT, string>

const LIGHT = {
  page: "#E2E2E2", // behind everything
  pageQuiet: "#E6E6E6",
  card: "#F3F3F3", // cards, tables, fields
  cardQuiet: "#D9D9D9", // a tile on a card, hover
  cardStrong: "#CCCCCC",
  popup: "rgba(250, 250, 250, 0.84)", // menus, pop-ups, dialogs
  text: "#161616",
  textQuiet: "#5E5E5E",
  textFaint: "#6C6C6C", // placeholders
  line: "rgba(20, 20, 20, 0.08)",
  lineStrong: "rgba(20, 20, 20, 0.2)",
  controlLine: "#8A8A8A", // edge of an unchecked box, track of a switch
  accent: "#161616", // the main colour: main button, selected item
  accentHover: "#333333",
  accentSoft: "#EFF7A6", // a light tint of the main colour
  accentText: "#161616", // links
  onAccent: "#FFFFFF", // words on the main colour
  segment: "#FFFFFF",
  highlight: "#DDF20A", // the neon: call-to-action, selected menu entry
  highlightHover: "#CFE300",
  onHighlight: "#161616",
  glow: "transparent", // the light behind the glass
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.42)", // glass: outlined buttons, the round ones of the top bar
  field: "#FAFAFA",
  success: "#2F7D32",
  successSoft: "#DDF0DC",
  warning: "#A85608",
  warningSoft: "#FBE9D2",
  danger: "#C02648",
  dangerSoft: "#FADFE4",
  info: "#1F6699",
  infoSoft: "#DCEBF6",
  onStatus: "#FFFFFF",
  // charts: neighbours must differ clearly
  chart1: "#161616",
  chart2: "#DDF20A",
  chart3: "#A9A9A9",
  chart4: "#E0526E",
  chart5: "#D2D2D2",
  chart6: "#5E5E5E",
}

const DARK: Palette = {
  page: "#0E0E0F",
  pageQuiet: "#141415",
  card: "#1B1B1D",
  cardQuiet: "#2A2A2D",
  cardStrong: "#38383C",
  popup: "rgba(32, 32, 34, 0.88)",
  text: "#F5F5F5",
  textQuiet: "#A8A8A8",
  textFaint: "#949494",
  line: "rgba(255, 255, 255, 0.09)",
  lineStrong: "rgba(255, 255, 255, 0.2)",
  controlLine: "#7E7E7E",
  accent: "#DDF20A",
  accentHover: "#E8F94A",
  accentSoft: "#33380C",
  accentText: "#DDF20A",
  onAccent: "#020202",
  segment: "#3A3A3A",
  highlight: "#DDF20A",
  highlightHover: "#E8F94A",
  onHighlight: "#020202",
  glow: "transparent",
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.09)",
  field: "#232325",
  success: "#6CCB70",
  successSoft: "#17301A",
  warning: "#FBBF24",
  warningSoft: "#352811",
  danger: "#F87171",
  dangerSoft: "#3A1A1A",
  info: "#7DA7FB",
  infoSoft: "#18253F",
  onStatus: "#0C0C0C",
  chart1: "#F7F7F7",
  chart2: "#DDF20A",
  chart3: "#7E7E7E",
  chart4: "#F0708A",
  chart5: "#3A3A3A",
  chart6: "#C4C4C4",
}

const colours = (c: Palette): Record<string, Value> => ({
  "sf-bg": c.page,
  "sf-bg-subtle": c.pageQuiet,
  "sf-surface": c.card,
  "sf-surface-2": c.cardQuiet,
  "sf-surface-3": c.cardStrong,
  "sf-overlay": c.popup,
  "sf-fg": c.text,
  "sf-fg-muted": readable(c.textQuiet),
  "sf-fg-subtle": readable(c.textFaint),
  "sf-border": c.line,
  "sf-border-strong": c.lineStrong,
  "sf-control-border": readable(c.controlLine),
  "sf-track": readable(c.controlLine),
  "sf-ring": readable(c.accent), // the line around what the keyboard is on
  "sf-accent": c.accent,
  "sf-accent-hover": c.accentHover,
  "sf-accent-soft": c.accentSoft,
  "sf-accent-text": readable(c.accentText),
  "sf-on-accent": readable(c.onAccent),
  "sf-on-accent-hover": readable(c.onAccent),
  "sf-accent-fg": "var(--sf-on-accent)",
  "sf-segment-active-bg": c.segment, // the chosen one of a segment, on its grey track
  "sf-field-fill": c.field,
  "sf-cta-bg": c.highlight,
  "sf-cta-bg-hover": c.highlightHover,
  "sf-cta-fg": readable(c.onHighlight),
  "sf-success": c.success,
  "sf-success-soft": c.successSoft,
  "sf-success-text": readable(c.success),
  "sf-on-success": readable(c.onStatus),
  "sf-warning": c.warning,
  "sf-warning-soft": c.warningSoft,
  "sf-warning-text": readable(c.warning),
  "sf-on-warning": readable(c.onStatus),
  "sf-danger": c.danger,
  "sf-danger-soft": c.dangerSoft,
  "sf-danger-text": readable(c.danger),
  "sf-on-danger": readable(c.onStatus),
  "sf-info": c.info,
  "sf-info-soft": c.infoSoft,
  "sf-info-text": readable(c.info),
  "sf-on-info": readable(c.onStatus),
  "sf-chart-1": c.chart1,
  "sf-chart-2": c.chart2,
  "sf-chart-3": c.chart3,
  "sf-chart-4": c.chart4,
  "sf-chart-5": c.chart5,
  "sf-chart-6": c.chart6,
})

const shadows = (strength: number): Record<string, Value> => ({
  "sf-shadow-1": `0 1px 2px rgba(0, 0, 0, ${strength})`,
  "sf-shadow-2": `0 4px 16px rgba(0, 0, 0, ${strength})`,
  "sf-shadow-3": `0 12px 32px rgba(0, 0, 0, ${strength * 1.5})`,
  "sf-shadow-overlay": `0 8px 24px rgba(0, 0, 0, ${strength * 1.5})`,
})

// ── 2. Fonts, sizes, corners, motion ────────────────────────────────────────────────────────────────────────────────
const shape: Record<string, Value> = {
  // a web font is loaded in src/app/layout.tsx (next/font) and named here
  "sf-font-sans": "var(--font-archivo), system-ui, -apple-system, 'Segoe UI', sans-serif",
  "sf-font-display": "var(--sf-font-sans)", // headings and big figures
  "sf-font-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  "sf-text-xs": "12px",
  "sf-text-sm": "13px",
  "sf-text-base": "14px",
  "sf-text-lg": "16px",
  "sf-text-xl": "22px",
  "sf-text-2xl": "32px",
  "sf-text-body": "var(--sf-text-sm)",
  "sf-control-text": "var(--sf-text-sm)", // words on buttons and in fields
  "sf-weight-control": "500",
  // corners
  "sf-radius-control": "14px", // fields, and small things of several lines
  "sf-radius-surface": "24px", // cards and tables
  "sf-radius-overlay": "24px", // pop-ups
  "sf-radius-pill": "999px",
  "sf-radius-card": "var(--sf-radius-surface)",
  "sf-radius-menu": "var(--sf-radius-overlay)",
  "sf-radius-dialog": "var(--sf-radius-overlay)",
  "sf-radius-button": "var(--sf-radius-pill)",
  "sf-radius-nav": "var(--sf-radius-pill)",
  // heights
  "sf-control-h-sm": "32px",
  "sf-control-h-md": "38px",
  "sf-control-h-lg": "44px",
  "sf-field-h-md": "var(--sf-control-h-lg)", // fields are as high as the large buttons beside them
  "sf-density": "1",
  // motion
  "sf-duration-fast": "150ms",
  "sf-duration-base": "200ms",
  "sf-duration-slow": "320ms",
  "sf-ease": "cubic-bezier(0.2, 0.8, 0.2, 1)",
  // what lies above what: leave as it is
  "sf-z-sticky": "40",
  "sf-z-dialog": "1300",
  "sf-z-popover": "1350",
  "sf-z-toast": "1400",
}

// ── 3. The look of the components ───────────────────────────────────────────────────────────────────────────────────
// "initial" means plain: the component keeps its own flat look. Write a value to give it one.
const look: Record<string, Value> = {
  // the main button and every other filled part; a gradient is allowed
  "sf-cta-border": "transparent",
  "sf-cta-shadow": "0 0 #0000",
  "sf-cta-shadow-hover": "0 0 #0000",
  "sf-fill": "var(--sf-accent)",
  "sf-fill-hover": "var(--sf-accent-hover)",
  "sf-on-fill": "var(--sf-on-accent)",
  "sf-fill-shadow": "0 0 #0000",
  "sf-fill-backdrop": "initial", // for example "blur(12px)"
  "sf-fill-weight": "initial", // for example "600"
  // the selected tab, segment, chip or menu entry: a white pill, in light and in dark
  "sf-selected-bg": "#FFFFFF",
  "sf-selected-fg": "#161616",
  "sf-selected-shadow": "0 2px 10px rgba(0, 0, 0, 0.08)",
  "sf-selected-border": "transparent",
  // the bar that tabs and segments lie in: clear glass, drawn by its bright rim alone; only the chosen one is filled
  "sf-segment-track": "rgba(168, 168, 168, 0.24)",
  "sf-glass-bar-bg": "transparent",
  "sf-glass-bar-font": "var(--font-urbanist), var(--sf-font-sans)", // round and light, unlike the wide words of the page
  "sf-glass-bar-weight": "500",
  "sf-glass-bar-text": "15px",
  "sf-glass-bar-pill-shadow": "0 0 0 1px rgba(0, 0, 0, 0.03), 0 2px 8px rgba(0, 0, 0, 0.13)",
  "sf-glass-bar-radius": "999px",
  // a hair of shade on both sides of the rim, or white could not be seen on a light card
  "sf-glass-bar-shadow":
    "0 0 0 1px rgba(0, 0, 0, 0.13), inset 0 0 0 1px rgba(0, 0, 0, 0.05)",
  "sf-glass-bar-backdrop": "none",
  "sf-glass-bar-border": "#FFFFFF",
  "sf-segment-fg": "var(--sf-fg)",
  // the others of a row of chips: round panes of glass
  "sf-chip-fill": "var(--wa-control-bg)",
  "sf-chip-fg": "var(--sf-fg)",
  "sf-chip-backdrop": "var(--sf-glass-backdrop)",
  "sf-radius-chip": "var(--sf-radius-pill)",
  // the menu at the side: clear round panes, bright at the top left and the bottom right where the light falls across them
  "sf-rail-pane-bg": "rgba(255, 255, 255, 0.1)",
  "sf-rail-pane-hover": "rgba(255, 255, 255, 0.4)",
  "sf-rail-pane-line": "rgba(255, 255, 255, 0.12)",
  "sf-rail-pane-shadow": "inset 1px 1px 0 rgba(255, 255, 255, 0.55), inset -1px -1px 0 rgba(255, 255, 255, 0.55)",
  // the filters above a list: soft pills, pressed a little into the ground; the chosen one is a glossy blue
  "sf-filter-chip-bg": "rgba(248, 248, 248, 0.72)",
  "sf-filter-chip-hover": "rgba(255, 255, 255, 0.95)",
  "sf-filter-chip-shadow":
    "inset 2px 2px 5px rgba(0, 0, 0, 0.045), inset -2px -2px 5px rgba(255, 255, 255, 0.9), 0 2px 10px rgba(0, 0, 0, 0.03)",
  "sf-filter-chip-fill": "linear-gradient(200deg, #1F8FEE, #1F70E2 45%, #3E60EA)",
  "sf-filter-chip-on-fill": "#FFFFFF",
  "sf-filter-chip-fill-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.45), 0 4px 14px rgba(31, 112, 226, 0.32)",
  // tabs: "0px" lines and a corner make them pills
  "sf-tab-radius": "var(--sf-radius-pill)",
  "sf-tab-line": "0px",
  "sf-tabs-line": "0px",
  "sf-tabs-pad": "0 0 1px",
  // outlined and quiet buttons
  "sf-outline-bg": "var(--wa-control-bg)",
  "sf-outline-shadow": "0 4px 24px rgba(0, 0, 0, 0.05)",
  "sf-button-shadow": "0 0 #0000",
  "sf-button-secondary-hover": "var(--sf-surface-3)",
  // the button that makes something new: clear glass, lit from above and again along its lower edge, as thick glass is; its icon on a white drop. The page behind is flat, so light and depth show the glass, not the blur
  "sf-glass-button-bg":
    "radial-gradient(70% 55% at 55% 0%, rgba(255, 255, 255, 0.85), transparent), linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.14) 55%, rgba(255, 255, 255, 0.55))",
  "sf-glass-button-hover":
    "radial-gradient(80% 70% at 55% 0%, #FFFFFF, transparent), linear-gradient(180deg, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.36) 55%, rgba(255, 255, 255, 0.75))",
  "sf-glass-button-rim":
    "linear-gradient(to bottom right, #FFFFFF 30%, rgba(255, 255, 255, 0.12) 50%, #FFFFFF 70%)",
  "sf-glass-button-rim-width": "1px",
  "sf-glass-button-shadow":
    "inset 0 2px 3px rgba(255, 255, 255, 0.9), inset 0 -5px 8px -3px rgba(255, 255, 255, 0.85), inset 0 -1px 2px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 10px 22px -6px rgba(0, 0, 0, 0.2)",
  "sf-glass-button-orb": "linear-gradient(160deg, #FFFFFF 35%, rgba(255, 255, 255, 0.6))",
  "sf-glass-button-orb-shadow": "inset 0 1px 1px #FFFFFF, inset 0 -2px 4px rgba(0, 0, 0, 0.05), 0 2px 7px rgba(0, 0, 0, 0.16)",
  "sf-glass-button-backdrop": "blur(12px) saturate(1.7)",
  // the search above a list: the same clear glass and rim, its icon on the white light
  "sf-search-bg": "rgba(255, 255, 255, 0.34)",
  "sf-search-hover": "rgba(255, 255, 255, 0.6)",
  "sf-search-rim": "var(--sf-glass-button-rim)",
  "sf-search-rim-width": "1.25px",
  "sf-search-shadow": "0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.06)",
  "sf-search-orb": "var(--sf-glass-button-orb)",
  "sf-search-orb-shadow": "var(--sf-glass-button-orb-shadow)",
  "sf-search-backdrop": "blur(10.5px)",
  // the round ground of a person on a glowing card: cream, as a picture has, with dark initials
  "sf-portrait-bg": "#F0E6D2",
  "sf-portrait-fg": "#3A3226",
  // the round pane an icon stands on, in a card
  "sf-disc-bg": "linear-gradient(135deg, #FFFFFF, rgba(255, 255, 255, 0.35))",
  "sf-disc-border": "rgba(255, 255, 255, 0.7)",
  "sf-disc-shadow": "0 4px 20px rgba(0, 0, 0, 0.05)",
  // a list opens downwards: one arrow
  "sf-select-chevron-up-down": "none",
  "sf-select-chevron-down": "block",
  // fields
  "sf-field-shadow": "initial",
  // cards, tables, notices
  "sf-surface-sheen": "initial", // a gradient over the surface
  "sf-surface-shadow": "var(--sf-glass-shadow), inset 0 0 0 1px var(--sf-glass-border)", // tables have the edge of the glass cards
  "sf-border-subtle": "var(--sf-border)",
  "sf-chip": "var(--sf-surface-2)",
  "sf-panel": "var(--sf-surface)",
  // menus and dialogs
  "sf-shadow-menu": "var(--sf-shadow-overlay)",
  "sf-shadow-dialog": "var(--sf-shadow-overlay)",
  "sf-dialog-bg": "var(--sf-surface)", // solid: the dimmed page would grey it,
  "sf-dialog-backdrop": "var(--sf-mat-backdrop)",
  // the message in the corner: a pane of glass with a bright rim; the neon glows in its left end and under it, as it is news
  "sf-toast-appearance": "dot",
  "sf-radius-toast": "24px",
  "sf-shadow-toast":
    "inset 0 1px 0 #FFFFFF, inset 0 -1px 0 rgba(255, 255, 255, 0.6), inset 70px -8px 50px -46px rgba(221, 242, 10, 0.75), 0 10px 34px -6px rgba(200, 220, 10, 0.5), 0 6px 24px rgba(0, 0, 0, 0.1)",
  // the drawer with a form: round on the side of the page, the page behind it dimmed
  "sf-glass-drawer-radius": "32px",
  "sf-glass-drawer-shadow": "inset 1px 0 0 rgba(255, 255, 255, 0.7), -10px 0 40px rgba(0, 0, 0, 0.12)",
  "sf-glass-drawer-veil": "rgba(0, 0, 0, 0.4)",
  // a question over a drawer: clear glass, the form shows through it, a little darker around it
  "sf-glass-question-bg": "rgba(255, 255, 255, 0.09)",
  "sf-glass-question-radius": "16px",
  "sf-glass-question-shadow": "0 4px 30px rgba(0, 0, 0, 0.1)",
  "sf-glass-question-backdrop": "blur(11px)",
  "sf-glass-question-border": "rgba(255, 255, 255, 0.3)",
  "sf-glass-question-veil": "rgba(0, 0, 0, 0.12)",
  // a message that asks yes or no: the question on blue that is lit from its edges, on a pane of glass; deep in the middle, so that white can be read
  "sf-question-bg": "#1C72D8",
  "sf-question-fg": "#FFFFFF",
  "sf-question-shadow": "inset 0 0 16px rgba(104, 214, 255, 0.95), inset 0 0 4px rgba(150, 228, 255, 0.7), 0 4px 14px rgba(31, 112, 226, 0.25)",
  "sf-question-tray": "rgba(248, 248, 248, 0.6)",
  "sf-question-tray-shadow": "inset 0 0 0 1px rgba(255, 255, 255, 0.8), 0 10px 34px rgba(0, 0, 0, 0.14)",
  "sf-question-tray-backdrop": "blur(16px)",
  "sf-question-no-bg": "rgba(243, 243, 244, 0.85)",
  "sf-question-no-hover": "#FFFFFF",
  "sf-question-no-shadow": "inset 0 0 5px rgba(0, 0, 0, 0.16), 0 0 0 1px rgba(255, 255, 255, 0.7)",
  // the blue "for your information" notice
  "sf-notice-info-bg": "initial",
  "sf-notice-info-border": "initial",
  "sf-notice-info-title": "initial",
  "sf-notice-info-text": "initial",
  // a page's title: large and light, as the big figures are
  "sf-page-header-align": "center",
  // plain tabs: only the chosen one is filled
  "sf-tab-h": "32px",
  "sf-tab-px": "14px",
  "sf-tabs-gap": "4px",
  // the dark areas that stay dark in both modes: the ask bar
  "sf-inverse": "#1E1E1E",
  "sf-on-inverse": "#FFFFFF",
  // frosted panes, and the light behind the Insight card
  "sf-glass-bg": "rgba(255, 255, 255, 0.46)",
  "sf-glass-shadow": "0 2px 10px rgba(0, 0, 0, 0.03)",
  "sf-glass-backdrop": "blur(22px) saturate(1.4)",
  "sf-glass-radius": "24px",
  "sf-glass-ground": "linear-gradient(135deg, #F2F2F2 5%, #F0F8A8 60%, #DDF20A)",
  "sf-page-title-leading": "1.1",
  "sf-radius-field": "22px",
  "sf-glass-border": "rgba(255, 255, 255, 0.55)",
  // big figures, made of dots; the pill of one that fell
  "sf-figure-fall-bg": "rgba(250, 250, 250, 0.7)",
  "sf-font-figure": "var(--font-doto), var(--sf-font-mono)",
  "sf-figure-weight": "800",
  "sf-font-stretch": "118%",
  // the soft lights behind the panes of the page
  "sf-page-ground":
    "radial-gradient(50% 45% at 12% 0%, rgba(255, 255, 255, 0.75), transparent), radial-gradient(40% 40% at 100% 20%, rgba(255, 255, 255, 0.6), transparent), radial-gradient(45% 40% at 60% 100%, rgba(221, 242, 10, 0.1), transparent)",
  // the part of the day that is over, in the schedule
  "sf-schedule-past": "linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0) 46%, rgba(255, 255, 255, 0) 64%, rgba(255, 255, 255, 0.28)), linear-gradient(90deg, #E3F668, #ECFA98 24%, #E6F872 48%, #E4F75C 66%, rgba(228, 247, 92, 0) 94%)",
  // the bar it lies in: a quiet pane of glass, with a bright rim and light on its edges, but no shadow. The day that is over is a pale
  // neon that fades out behind the running meeting, so that only that one is strong
  "sf-schedule-bg": "linear-gradient(112deg, transparent 2%, rgba(255, 255, 255, 0.5) 7%, transparent 13%), linear-gradient(180deg, rgba(255, 255, 255, 0.46), rgba(255, 255, 255, 0.12) 48%, rgba(255, 255, 255, 0.36)), linear-gradient(rgba(96, 104, 112, 0.09), rgba(96, 104, 112, 0.09))",
  "sf-schedule-rim": "linear-gradient(to bottom right, #FFFFFF 20%, rgba(255, 255, 255, 0.35) 50%, #FFFFFF 80%)",
  "sf-schedule-shadow": "inset 0 2px 3px -1px rgba(255, 255, 255, 0.9), inset 0 -4px 6px -4px rgba(255, 255, 255, 0.9)",
  "sf-schedule-button-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.95), inset 0 -5px 7px -4px rgba(255, 255, 255, 0.85), inset 0 0 0 1px rgba(255, 255, 255, 0.45)",
  "sf-schedule-track-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.8), inset 0 0 0 1px rgba(255, 255, 255, 0.3)",
  "sf-schedule-pill-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.75), inset 0 0 0 1px rgba(255, 255, 255, 0.3)",
  "sf-schedule-line": "transparent",
  "sf-schedule-button-bg": "rgba(255, 255, 255, 0.42)",
  "sf-schedule-button-orb": "rgba(255, 255, 255, 0.75)",
  // the round panes at the end of the top bar; plain colours, as the kit's button takes no gradient here
  "sf-top-pane-bg": "rgba(255, 255, 255, 0.34)",
  "sf-top-pane-hover": "rgba(255, 255, 255, 0.7)",
  "sf-top-pane-shadow": "var(--sf-schedule-button-shadow)",
  "sf-schedule-track": "rgba(255, 255, 255, 0.72)",
  "sf-schedule-next": "rgba(255, 255, 255, 0.6)",
  "sf-schedule-live": "#DAF005", // the meeting that is running: a deeper neon
  "sf-schedule-over": "linear-gradient(90deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.55) 45%, rgba(255, 255, 255, 0.22))", // a meeting that is over: milk glass
  "sf-schedule-over-backdrop": "blur(3px)",
  // the cards that glow: round lights behind glass, as light as glass in the sun. White words on them are a look, not
  // a contrast that passes. The glass is the colour of the card, never white: its edge, its
  // buttons and its fields take the `-edge` tone. Only the words are white.
  "sf-glow-blur": "blur(11.3px)",
  "sf-glow-sheen": "19%", // the shine of the glass, in the card's light tone
  "sf-glow-shadow": "0 4px 30px rgba(0, 0, 0, 0.1)",
  "sf-glow-radius": "38px",
  "sf-glow-corner": "superellipse(1.5)", // fuller than a circle; a browser that does not know it draws the round corner
  "sf-glow-rim": "70%", // the light rim of the glass
  "sf-glow-pane": "15%", // the fill of the small panes on it: a little lighter than the card
  "sf-glow-line": "8%", // and their thin edge, on which the light of the rim lies
  "sf-glow-text-shadow": "0 1px 5px rgba(20, 30, 40, 0.3)", // keeps white words apart from a light ground
  "sf-mark-ring": "transparent", // the dot of a state needs no ring here
  "sf-on-aurora": "#FFFFFF",
  "sf-aurora-rose-edge": "#FFECEA",
  "sf-aurora-rose":
    "radial-gradient(ellipse 50% 44% at 42% 46%, #C4395A 8%, transparent 100%), radial-gradient(ellipse 46% 34% at 84% 110%, #F4B080 20%, transparent 100%), radial-gradient(ellipse 40% 44% at 102% 8%, #FAD9D0 0%, transparent 100%), radial-gradient(ellipse 40% 60% at -4% 60%, #B5466F 0%, transparent 100%), linear-gradient(172deg, #EFAAA8 0%, #E3808F 50%, #EFA68C 100%)",
  "sf-aurora-sky-edge": "#E8F7FF",
  "sf-aurora-sky":
    "radial-gradient(ellipse 50% 44% at 40% 44%, #2C8CA6 8%, transparent 100%), radial-gradient(ellipse 46% 34% at 80% 112%, #EBA273 20%, transparent 100%), radial-gradient(ellipse 40% 44% at 102% 8%, #D3EAF5 0%, transparent 100%), radial-gradient(ellipse 40% 60% at -4% 50%, #3F7FA6 0%, transparent 100%), linear-gradient(172deg, #9DCBE1 0%, #62ABC7 48%, #8FB4C2 100%)",
  "sf-aurora-amber-edge": "#FFE6B4",
  "sf-aurora-amber-pane": "rgba(255, 192, 154, 0.33)", // its small panes are peach, not only lighter
  "sf-aurora-amber":
    "radial-gradient(ellipse 33% 27% at 50% 48%, #47760A 12%, rgba(80, 123, 14, 0.75) 48%, transparent 100%), radial-gradient(ellipse 62% 74% at 50% 56%, transparent 44%, rgba(203, 170, 112, 0.95) 86%), linear-gradient(180deg, #D8BF84 6%, #DDC78E 24%, #BDB05E 38%, #A99A1E 52%, #B4860A 62%, #D07A14 71%, #E48346 81%, #F2977A 92%)",
  "sf-aurora-meadow-edge": "#F6FFE0",
  "sf-aurora-meadow":
    "radial-gradient(ellipse 50% 44% at 44% 54%, #3F8A2E 8%, transparent 100%), radial-gradient(ellipse 46% 36% at 62% -6%, #CDB04A 10%, transparent 100%), radial-gradient(ellipse 40% 40% at 102% 96%, #C4E4A6 0%, transparent 100%), linear-gradient(175deg, #BFB45E 0%, #9BBB5E 50%, #8FC98A 100%)",
  "sf-aurora-mist-edge": "#F4F8FB",
  "sf-aurora-mist":
    "radial-gradient(ellipse 52% 46% at 46% 52%, #5C6871 8%, transparent 100%), radial-gradient(ellipse 40% 44% at 100% 4%, #E4E9ED 0%, transparent 100%), radial-gradient(ellipse 40% 50% at -2% 96%, #7C8790 0%, transparent 100%), linear-gradient(170deg, #C4CCD2 0%, #9CA6AE 50%, #AFB7BD 100%)",
  // tables: airy rows, a quiet head without a fill, no line around
  "sf-table-frame-border": "0px",
  "sf-table-head-bg": "transparent",
  "sf-table-head-size": "11px",
  "sf-table-head-tracking": "0",
  "sf-table-cell-py": "13px",
  "sf-table-cell-ps": "16px",
  "sf-table-cell-pe": "16px",
  "sf-page-title-size": "clamp(32px, 3.4vw, 48px)",
  "sf-page-title-weight": "300",
}

// ── 4. The frame: top bar, menu, page area ──────────────────────────────────────────────────────────────────────────
const frame = (c: Palette): Record<string, Value> => ({
  // the selected menu entry and the round section icon
  "gg-bg": "var(--sf-cta-bg)",
  "gg-bg-strong": "var(--sf-cta-bg-hover)",
  "gg-shadow": "var(--sf-cta-shadow)",
  "gg-shadow-strong": "var(--sf-cta-shadow-hover)",
  "gg-fg": "var(--sf-cta-fg)",
  "gg-tone": readable(c.accent),
  "gg-tone-text": readable(c.accentText),
  // the gutter around the page area, and the page area
  panel: c.pageQuiet,
  line: "var(--sf-border)",
  dot: "transparent", // no dots on the page area
  "well-highlight": c.wellGlow, // a soft light in its corner
  "orb-1": c.glow,
  "orb-2": c.glowQuiet,
  "control-bg": c.control, // search and the pills in the top bar
  // cards on the home page
  card: c.card,
  "card-elevated": c.cardQuiet,
  "card-border": "var(--sf-border)",
  "card-border-strong": "var(--sf-border-strong)",
  "landing-fg": readable(c.text),
  "landing-fg-2": readable(c.textQuiet),
  // the label beside a menu icon
  "tooltip-bg": c.text,
  "tooltip-fg": readable(c.page),
  "tooltip-border": "transparent",
  // the menu on a phone or tablet, and the dim behind it
  scrim: "rgba(12, 12, 12, 0.45)",
  "scrim-backdrop": "blur(8px)",
  "drawer-bg": c.card,
  "drawer-fg": c.text,
  "drawer-fg-muted": c.textQuiet,
  "drawer-ring": c.accent,
})

const frameShape: Record<string, Value> = {
  "font-shell": "var(--sf-font-sans)",
  "font-landing": "var(--sf-font-sans)",
  "topbar-h": "60px",
  "rail-w": "64px",
  "rail-w-expanded": "160px",
  "panel-w": "280px",
  "well-gap": "10px",
  "well-radius": "22px",
  "hnav-item-h": "36px",
  "hnav-gap": "4px",
  "dot-grid": "24px",
  "shell-ease": "cubic-bezier(0.16, 1, 0.3, 1)",
}

// ── 5. Material: the glass ──────────────────────────────────────────────────────────────────────────────────────────
const material: Material = {
  opacity: 0.62,
  surface: { blur: 28, saturation: 1.6 },
  roles: {
    chrome: { blur: 0 },
    panel: { blur: 0 },
    control: { blur: 16, saturation: 1.4 },
    scrim: { blur: 8 },
  },
  sheen: {
    angle: 135,
    from: "rgba(255, 255, 255, 0.6)",
    to: "rgba(255, 255, 255, 0)",
    toStop: 60,
  },
  highlight: { y: 1, color: "rgba(255, 255, 255, 0.8)" },
  border: "rgba(255, 255, 255, 0.7)",
}
const materialDark = {
  opacity: 0.6,
  sheen: {
    angle: 135,
    from: "rgba(255, 255, 255, 0.06)",
    to: "rgba(255, 255, 255, 0)",
    toStop: 60,
  },
  highlight: { y: 1, color: "rgba(255, 255, 255, 0.08)" },
  border: "rgba(255, 255, 255, 0.1)",
}

export default defineSkin({
  id: "aurora-glass", // the same as this file's name
  label: "Aurora glass",
  light: {
    props: { ...shape, ...look, ...colours(LIGHT), ...shadows(0.05) },
    shell: { ...frameShape, ...frame(LIGHT) },
    material,
  },
  dark: {
    props: {
      ...look,
      ...colours(DARK),
      ...shadows(0.4),
      "sf-inverse": "#2A2A2A", // a step above the dark cards
      "sf-outline-shadow": "0 4px 30px rgba(0, 0, 0, 0.4)",
      "sf-glass-bar-shadow": "0 0 0 0 #0000",
      "sf-shadow-toast":
        "inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 70px -8px 50px -46px rgba(221, 242, 10, 0.34), 0 10px 34px -6px rgba(221, 242, 10, 0.26), 0 8px 28px rgba(0, 0, 0, 0.5)",
      "sf-glass-question-veil": "rgba(0, 0, 0, 0.45)",
      "sf-glass-drawer-shadow": "-10px 0 40px rgba(0, 0, 0, 0.5)",
      "sf-glass-drawer-veil": "rgba(0, 0, 0, 0.55)",
      "sf-question-tray": "rgba(50, 50, 53, 0.6)",
      "sf-question-tray-shadow": "inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 10px 34px rgba(0, 0, 0, 0.5)",
      "sf-question-no-bg": "rgba(60, 60, 64, 0.85)",
      "sf-question-no-hover": "#55555A",
      "sf-question-no-shadow": "inset 0 0 5px rgba(255, 255, 255, 0.22)",
      "sf-disc-bg": "linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04))",
      "sf-disc-border": "rgba(255, 255, 255, 0.12)",
      "sf-disc-shadow": "0 4px 20px rgba(0, 0, 0, 0.3)",
      "sf-glass-button-bg":
        "radial-gradient(70% 55% at 55% 0%, rgba(255, 255, 255, 0.2), transparent), linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.04) 55%, rgba(255, 255, 255, 0.13))",
      "sf-glass-button-hover":
        "radial-gradient(80% 70% at 55% 0%, rgba(255, 255, 255, 0.28), transparent), linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.09) 55%, rgba(255, 255, 255, 0.2))",
      "sf-glass-button-rim":
        "linear-gradient(to bottom right, rgba(255, 255, 255, 0.45) 30%, rgba(255, 255, 255, 0.06) 50%, rgba(255, 255, 255, 0.45) 70%)",
      "sf-glass-button-shadow":
        "inset 0 1px 2px rgba(255, 255, 255, 0.2), inset 0 -5px 8px -3px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 10px 24px -6px rgba(0, 0, 0, 0.6)",
      "sf-glass-button-orb": "linear-gradient(160deg, #66666C, #434348)",
      "sf-glass-button-orb-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.28), 0 2px 7px rgba(0, 0, 0, 0.45)",
      "sf-search-bg": "rgba(255, 255, 255, 0.07)",
      "sf-search-hover": "rgba(255, 255, 255, 0.12)",
      "sf-search-shadow": "0 4px 20px rgba(0, 0, 0, 0.25)",
      "sf-schedule-past": "linear-gradient(180deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0) 46%, rgba(255, 255, 255, 0) 64%, rgba(255, 255, 255, 0.2)), linear-gradient(90deg, #E3F668, #ECFA98 24%, #E6F872 60%, #E0F53C)",
      "sf-schedule-live": "#CDE200",
      "sf-schedule-bg": "linear-gradient(112deg, transparent 2%, rgba(255, 255, 255, 0.08) 7%, transparent 13%), linear-gradient(180deg, rgba(255, 255, 255, 0.13), rgba(255, 255, 255, 0.04) 48%, rgba(255, 255, 255, 0.09))",
      "sf-schedule-track": "#29292B",
      "sf-schedule-rim": "linear-gradient(to bottom right, rgba(255, 255, 255, 0.38) 20%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.38) 80%)",
      "sf-schedule-shadow": "inset 0 2px 3px -1px rgba(255, 255, 255, 0.18), inset 0 -4px 6px -4px rgba(255, 255, 255, 0.14)",
      "sf-schedule-button-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.25), inset 0 -5px 7px -4px rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
      "sf-schedule-track-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.05)",
      "sf-schedule-pill-shadow": "inset 0 1px 1px rgba(255, 255, 255, 0.25), inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
      "sf-schedule-next": "#29292B",
      "sf-schedule-button-bg": "rgba(255, 255, 255, 0.1)",
      "sf-schedule-button-orb": "rgba(255, 255, 255, 0.07)",
      "sf-top-pane-bg": "rgba(255, 255, 255, 0.07)",
      "sf-top-pane-hover": "rgba(255, 255, 255, 0.16)",
      "sf-figure-fall-bg": "rgba(255, 255, 255, 0.09)",
      "sf-rail-pane-bg": "rgba(255, 255, 255, 0.025)",
      "sf-rail-pane-hover": "rgba(255, 255, 255, 0.1)",
      "sf-rail-pane-line": "rgba(255, 255, 255, 0.03)",
      "sf-rail-pane-shadow": "inset 1px 1px 0 rgba(255, 255, 255, 0.15), inset -1px -1px 0 rgba(255, 255, 255, 0.15)",
      "sf-filter-chip-bg": "rgba(255, 255, 255, 0.07)",
      "sf-filter-chip-hover": "rgba(255, 255, 255, 0.13)",
      "sf-filter-chip-shadow": "inset 1px 1px 3px rgba(0, 0, 0, 0.35), inset -1px -1px 3px rgba(255, 255, 255, 0.05)",
      "sf-glass-bg": "rgba(255, 255, 255, 0.07)",
      "sf-glass-shadow": "0 2px 10px rgba(0, 0, 0, 0.25)",
      "sf-glass-ground": "linear-gradient(135deg, #131314 10%, #3A4007)",
      "sf-glass-border": "rgba(255, 255, 255, 0.1)",
      "sf-glass-bar-border": "rgba(255, 255, 255, 0.38)",
      "sf-page-ground":
        "radial-gradient(50% 45% at 12% 0%, rgba(255, 255, 255, 0.07), transparent), radial-gradient(45% 40% at 60% 100%, rgba(221, 242, 10, 0.05), transparent)",
    },
    shell: frame(DARK),
    material: materialDark,
  },
})
