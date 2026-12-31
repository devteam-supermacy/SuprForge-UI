/**
 * LIME GLASS: a grey page, pale flat cards, near-black and one lime highlight, round controls. Glass is kept for what
 * floats: notes, menus, dialogs and the ask bar.
 *
 * Two fills on purpose. `sf-fill` is the main button: black in light, lime in dark. `sf-cta-*` is the highlight, lime in
 * both: the call-to-action, the selected menu entry, the "+33%" badge. Lime is never text on a light ground.
 *
 * Needs the font Urbanist as `--font-urbanist` (next/font, src/app/layout.tsx).
 */
import type { Material, Value } from "../material.ts"
import { defineSkin, readable } from "../skin.ts"

// ── 1. Colours ──────────────────────────────────────────────────────────────────────────────────────────────────────
type Palette = Record<keyof typeof LIGHT, string>

const LIGHT = {
  page: "#CDCDCD", // behind everything
  pageQuiet: "#D6D6D6",
  card: "#FAFAFA", // cards, tables, fields
  cardQuiet: "#F1F1F1", // a tile on a card, hover
  cardStrong: "#E6E6E6",
  popup: "rgba(255, 255, 255, 0.86)", // menus, pop-ups, dialogs
  text: "#020202",
  textQuiet: "#6B6B6B",
  textFaint: "#767676", // placeholders
  line: "rgba(2, 2, 2, 0.08)",
  lineStrong: "rgba(2, 2, 2, 0.18)",
  controlLine: "#8A8A8A", // edge of an unchecked box, track of a switch
  accent: "#020202", // the main colour: main button, selected item
  accentHover: "#2B2B2B",
  accentSoft: "#E3FAC5", // a light tint of the main colour
  accentText: "#020202", // links
  onAccent: "#FFFFFF", // words on the main colour
  segment: "#FFFFFF",
  highlight: "#A5FC26", // the lime: call-to-action, selected menu entry
  highlightHover: "#97EE1B",
  onHighlight: "#020202",
  glow: "transparent", // the light behind the glass
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.3)", // glass: outlined buttons, the round ones of the top bar
  field: "#FFFFFF",
  success: "#4D7C0F",
  successSoft: "#E3FAC5",
  warning: "#B45309",
  warningSoft: "#FDF1DC",
  danger: "#B91C1C",
  dangerSoft: "#FCE9E9",
  info: "#1D4ED8",
  infoSoft: "#E8EEFD",
  onStatus: "#FFFFFF",
  // charts: neighbours must differ clearly
  chart1: "#020202",
  chart2: "#A5FC26",
  chart3: "#BBBBBB",
  chart4: "#4D7C0F",
  chart5: "#DEDEDE",
  chart6: "#5E5E5E",
}

const DARK: Palette = {
  page: "#0B0B0B",
  pageQuiet: "#111111",
  card: "#171717",
  cardQuiet: "#1F1F1F",
  cardStrong: "#2A2A2A",
  popup: "rgba(28, 28, 28, 0.88)",
  text: "#F7F7F7",
  textQuiet: "#A8A8A8",
  textFaint: "#949494",
  line: "rgba(255, 255, 255, 0.09)",
  lineStrong: "rgba(255, 255, 255, 0.2)",
  controlLine: "#7E7E7E",
  accent: "#A5FC26",
  accentHover: "#B9FD55",
  accentSoft: "#26360F",
  accentText: "#A5FC26",
  onAccent: "#020202",
  segment: "#3A3A3A",
  highlight: "#A5FC26",
  highlightHover: "#B9FD55",
  onHighlight: "#020202",
  glow: "transparent",
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.11)",
  field: "#1F1F1F",
  success: "#34D399",
  successSoft: "#10312A",
  warning: "#FBBF24",
  warningSoft: "#352811",
  danger: "#F87171",
  dangerSoft: "#3A1A1A",
  info: "#7DA7FB",
  infoSoft: "#18253F",
  onStatus: "#0C0C0C",
  chart1: "#F7F7F7",
  chart2: "#A5FC26",
  chart3: "#7E7E7E",
  chart4: "#65A30D",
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
  "sf-font-sans": "var(--font-urbanist), system-ui, -apple-system, 'Segoe UI', sans-serif",
  "sf-font-display": "var(--sf-font-sans)", // headings and big figures
  "sf-font-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  "sf-text-xs": "12px",
  "sf-text-sm": "13px",
  "sf-text-base": "14px",
  "sf-text-lg": "16px",
  "sf-text-xl": "22px",
  "sf-text-2xl": "30px",
  "sf-text-body": "var(--sf-text-sm)",
  "sf-control-text": "var(--sf-text-sm)", // words on buttons and in fields
  "sf-weight-control": "500",
  // corners
  "sf-radius-control": "12px", // fields, and small things of several lines
  "sf-radius-surface": "20px", // cards and tables
  "sf-radius-overlay": "20px", // pop-ups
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
  // the selected tab, segment or chip: filled as the main button is, black in light and lime in dark
  "sf-selected-bg": "var(--sf-fill)",
  "sf-selected-fg": "var(--sf-on-fill)",
  "sf-selected-shadow": "0 0 #0000",
  "sf-selected-border": "transparent",
  // the bar that tabs and segments lie in: one pane of glass, seen on a card and on the page
  "sf-segment-track": "rgba(168, 168, 168, 0.22)",
  "sf-glass-bar-bg": "var(--sf-segment-track)",
  "sf-glass-bar-radius": "16px",
  "sf-glass-bar-shadow": "0 4px 30px rgba(0, 0, 0, 0.1)",
  "sf-glass-bar-backdrop": "blur(12.9px)",
  "sf-glass-bar-border": "rgba(168, 168, 168, 0.09)",
  "sf-segment-fg": "var(--sf-fg)",
  // the others of a row of chips: round panes of glass
  "sf-chip-fill": "var(--sf-glass-bg)",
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
  "sf-outline-shadow": "0 4px 30px rgba(0, 0, 0, 0.1)",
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
  // the glass card (Insight), and the lime light behind it
  "sf-glass-bg": "rgba(199, 190, 190, 0.26)",
  "sf-glass-shadow": "0 4px 30px rgba(0, 0, 0, 0.1)",
  "sf-glass-backdrop": "blur(12.1px)",
  "sf-glass-radius": "16px",
  "sf-glass-ground": "linear-gradient(135deg, #FFFFFF 5%, #EBFFC9 55%, #D6FF9C)",
  // tables: airy rows, a quiet head without a fill, no line around
  "sf-table-frame-border": "0px",
  "sf-table-head-bg": "transparent",
  "sf-table-head-size": "11px",
  "sf-table-head-tracking": "0",
  "sf-table-cell-py": "13px",
  "sf-table-cell-ps": "16px",
  "sf-table-cell-pe": "16px",
  "sf-page-title-size": "var(--sf-text-2xl)",
  "sf-page-title-weight": "400",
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
  id: "lime-glass", // the same as this file's name
  label: "Lime glass",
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
      "sf-glass-bg": "rgba(199, 190, 190, 0.1)",
      "sf-glass-shadow": "0 4px 30px rgba(0, 0, 0, 0.4)",
      "sf-glass-ground": "linear-gradient(135deg, #0C0C0C 10%, #1E3303)",
      // glowing cards: deep green, so that lime buttons show on them
      "sf-aurora-rose": "linear-gradient(135deg, #1E3303, #3A5A0C)",
      "sf-aurora-sky": "linear-gradient(135deg, #1E3303, #3A5A0C)",
      "sf-aurora-amber": "linear-gradient(135deg, #1E3303, #3A5A0C)",
      "sf-aurora-meadow": "linear-gradient(135deg, #1E3303, #3A5A0C)",
      "sf-aurora-mist": "linear-gradient(135deg, #1E3303, #3A5A0C)",
      "sf-on-aurora": "#FFFFFF",
    },
    shell: frame(DARK),
    material: materialDark,
  },
})
