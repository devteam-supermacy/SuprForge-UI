/**
 * AURORA GLASS: a calm light-grey room with frosted panes in it, and a few panes that glow.
 *
 * Grounds: pale grey page, frosted white panes; in dark near-black with smoked panes. Everything else stays grey.
 * Colour has two jobs. Neon yellow (`sf-cta-*`) marks what is new or happening now. The aurora gradients
 * (`sf-aurora-*`) are for the few cards that need attention, never for a whole row and never for the page.
 * Selected is a white pill. Main buttons are near-black in light and neon in dark. Text on an aurora is white.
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
  "sf-field-h-md": "var(--sf-control-h-md)",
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
  // the bar that tabs and segments lie in: one pane of glass, seen on a card and on the page
  "sf-segment-track": "rgba(168, 168, 168, 0.24)",
  "sf-glass-bar-bg": "var(--sf-segment-track)",
  "sf-glass-bar-radius": "999px",
  "sf-glass-bar-shadow": "0 4px 30px rgba(0, 0, 0, 0.05)",
  "sf-glass-bar-backdrop": "blur(18px)",
  "sf-glass-bar-border": "rgba(255, 255, 255, 0.35)",
  "sf-segment-fg": "var(--sf-fg)",
  // the others of a row of chips: round panes of glass
  "sf-chip-fill": "var(--wa-control-bg)",
  "sf-chip-fg": "var(--sf-fg)",
  "sf-chip-backdrop": "var(--sf-glass-backdrop)",
  "sf-radius-chip": "var(--sf-radius-pill)",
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
  // fields
  "sf-field-shadow": "initial",
  // cards, tables, notices
  "sf-surface-sheen": "initial", // a gradient over the surface
  "sf-surface-shadow": "var(--sf-shadow-1)",
  "sf-border-subtle": "var(--sf-border)",
  "sf-chip": "var(--sf-surface-2)",
  "sf-panel": "var(--sf-surface)",
  // menus and dialogs
  "sf-shadow-menu": "var(--sf-shadow-overlay)",
  "sf-shadow-dialog": "var(--sf-shadow-overlay)",
  "sf-dialog-bg": "var(--sf-surface)", // solid: the dimmed page would grey it,
  "sf-dialog-backdrop": "var(--sf-mat-backdrop)",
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
  "sf-radius-field": "19px",
  "sf-glass-border": "rgba(255, 255, 255, 0.55)",
  // big figures, made of dots
  "sf-font-figure": "var(--font-doto), var(--sf-font-mono)",
  "sf-figure-weight": "800",
  "sf-font-stretch": "118%",
  // the soft lights behind the panes of the page
  "sf-page-ground":
    "radial-gradient(50% 45% at 12% 0%, rgba(255, 255, 255, 0.75), transparent), radial-gradient(40% 40% at 100% 20%, rgba(255, 255, 255, 0.6), transparent), radial-gradient(45% 40% at 60% 100%, rgba(221, 242, 10, 0.1), transparent)",
  // the part of the day that is over, in the schedule
  "sf-schedule-past": "linear-gradient(90deg, #E9F77A, #DDF20A)",
  // the cards that glow: round lights behind glass. The glass is the colour of the card, never white: its edge, its
  // buttons and its fields take the `-edge` tone. Only the words are white, and they are read on all of them.
  "sf-glow-blur": "blur(8.4px)",
  "sf-glow-shadow": "0 4px 30px rgba(0, 0, 0, 0.1)",
  "sf-glow-radius": "16px",
  "sf-mark-ring": "transparent", // the dot of a state needs no ring here
  "sf-on-aurora": "#FFFFFF",
  "sf-aurora-rose-edge": "#F09A6C",
  "sf-aurora-rose":
    "radial-gradient(ellipse 32% 34% at 105% 48%, #E58A66 0 50%, transparent 100%), radial-gradient(ellipse 48% 38% at 4% 102%, #8E2A5B 0 50%, transparent 100%), linear-gradient(150deg, #BC3D53 0%, #B8364C 45%, #AC3448 100%)",
  "sf-aurora-sky-edge": "#9BD0EE",
  "sf-aurora-sky":
    "radial-gradient(ellipse 32% 34% at 105% 48%, #8CC4E6 0 50%, transparent 100%), radial-gradient(ellipse 26% 26% at 70% 104%, #9C5226 0 50%, transparent 100%), linear-gradient(165deg, #25628F 0%, #296B9A 45%, #1B666E 100%)",
  "sf-aurora-amber-edge": "#F0BC58",
  "sf-aurora-amber":
    "radial-gradient(ellipse 32% 34% at 105% 48%, #E6B04C 0 50%, transparent 100%), radial-gradient(ellipse 28% 36% at 46% 64%, #2F6E1A 0 50%, transparent 100%), linear-gradient(170deg, #9C5610 0%, #8A5A12 50%, #974A17 100%)",
  "sf-aurora-meadow-edge": "#C9CF6A",
  "sf-aurora-meadow":
    "radial-gradient(ellipse 32% 24% at 62% 2%, #8C6A18 0 50%, transparent 100%), linear-gradient(175deg, #7F5A16 0%, #50691A 42%, #1C7329 100%)",
  "sf-aurora-mist-edge": "#A7AEB4",
  "sf-aurora-mist":
    "radial-gradient(ellipse 24% 30% at 84% 6%, #8E969D 0 50%, transparent 100%), linear-gradient(165deg, #646C72 0%, #4A5157 55%, #2B2F33 100%)",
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
      "sf-glass-bar-shadow": "0 4px 30px rgba(0, 0, 0, 0.4)",
      "sf-glass-bg": "rgba(255, 255, 255, 0.07)",
      "sf-glass-shadow": "0 2px 10px rgba(0, 0, 0, 0.25)",
      "sf-glass-ground": "linear-gradient(135deg, #131314 10%, #3A4007)",
      "sf-glass-border": "rgba(255, 255, 255, 0.1)",
      "sf-glass-bar-border": "rgba(255, 255, 255, 0.08)",
      "sf-page-ground":
        "radial-gradient(50% 45% at 12% 0%, rgba(255, 255, 255, 0.07), transparent), radial-gradient(45% 40% at 60% 100%, rgba(221, 242, 10, 0.05), transparent)",
    },
    shell: frame(DARK),
    material: materialDark,
  },
})
