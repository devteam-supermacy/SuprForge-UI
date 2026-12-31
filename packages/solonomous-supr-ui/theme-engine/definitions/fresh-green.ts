/**
 * FRESH GREEN: a pale green morning light, soft near-white cards, one leaf green, and black for where you are on a page.
 *
 * - Grounds: the page is a pale green gradient, lightest at the top left. Cards are a warm green-white with a thin white edge.
 * - Colours: green acts and measures (main button, ticks, progress, call-to-action, charts). Black marks where you are on a page:
 *   the chosen tab, the schedule. White words lie on the deep leaf; the brighter leaf is for charts only.
 * - The menu is a tall forest green bar at the side. The open page is a notch in it: the page shows through. Narrow it has a round
 *   green mark, wide it has names, and the picture of the user on top.
 * - Shapes: everything you press is round, fields too; cards have 22 px corners.
 * - Type: Urbanist, titles and figures large and light, never bold.
 * - Depth: flat. No gloss and no shadow on buttons or cards; only menus, dialogs and the floating bars have a shadow.
 * - Dark: a forest at night. Green-black page, cards a step lighter, a brighter leaf with dark words, and white where light has black.
 * - Never: neon lime, grey grounds, a gradient on a button.
 *
 * Needs the font Urbanist as `--font-urbanist` (next/font, src/app/layout.tsx).
 */
import type { Material, Value } from "../material.ts"
import { defineSkin, readable } from "../skin.ts"

// ── 1. Colours ──────────────────────────────────────────────────────────────────────────────────────────────────────
type Palette = Record<keyof typeof LIGHT, string>

const LIGHT = {
  page: "#DCEBD8", // behind everything
  pageQuiet: "#E6F1E3",
  card: "#F3F9F1", // cards, tables, fields
  cardQuiet: "#E7F1E4", // a tile on a card, hover
  cardStrong: "#D6E6D2",
  popup: "rgba(248, 252, 247, 0.95)", // menus, pop-ups, dialogs
  text: "#10170F",
  textQuiet: "#566253",
  textFaint: "#62705F", // placeholders
  line: "rgba(22, 48, 20, 0.1)",
  lineStrong: "rgba(22, 48, 20, 0.2)",
  controlLine: "#758572", // edge of an unchecked box, track of a switch
  accent: "#37803A", // the main colour: main button, selected item
  accentHover: "#2D6C30",
  accentSoft: "#CFE8CB", // a light tint of the main colour
  accentText: "#2A6A2D", // links
  onAccent: "#FFFFFF", // words on the main colour
  key: "#37803A", // the main button and every other filled part
  keyHover: "#2D6C30",
  chosen: "#111411", // where you are: the open page, the chosen tab
  onChosen: "#FFFFFF",
  onKey: "#FFFFFF",
  ground: "linear-gradient(135deg, #EDF6EA 0%, #DDECD9 40%, #CFE3CA 75%, #DCEBD8 100%)", // the page, seen from the frame
  highlight: "#37803A", // the call-to-action, selected menu entry
  highlightHover: "#2D6C30",
  onHighlight: "#FFFFFF",
  glow: "transparent", // the light behind the glass
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(255, 255, 255, 0.6)", // glass: outlined buttons, the round ones of the top bar
  field: "#FBFDFA",
  success: "#2F7A33",
  successSoft: "#CFE8CB",
  warning: "#B45309",
  warningSoft: "#FDF1DC",
  danger: "#B91C1C",
  dangerSoft: "#FBE4E1",
  info: "#1D4ED8",
  infoSoft: "#E8EEFD",
  onStatus: "#FFFFFF",
  // charts: neighbours must differ clearly
  chart1: "#5BA957",
  chart2: "#142013",
  chart3: "#A9D0A4",
  chart4: "#2A6A2D",
  chart5: "#C6DFC2",
  chart6: "#6C7F69",
}

const DARK: Palette = {
  page: "#0A110A",
  pageQuiet: "#0F170F",
  card: "#182218",
  cardQuiet: "#212D21",
  cardStrong: "#2D3B2C",
  popup: "rgba(28, 39, 28, 0.96)",
  text: "#F1F7EF",
  textQuiet: "#A5B4A2",
  textFaint: "#93A390",
  line: "rgba(214, 240, 208, 0.1)",
  lineStrong: "rgba(214, 240, 208, 0.2)",
  controlLine: "#768873",
  accent: "#74C46E",
  accentHover: "#8AD284",
  accentSoft: "#21421F",
  accentText: "#8AD284",
  onAccent: "#081007",
  key: "#74C46E",
  keyHover: "#8AD284",
  chosen: "#F1F7EF",
  onChosen: "#0A110A",
  onKey: "#081007",
  ground: "radial-gradient(60% 60% at 15% 0%, #1A2C19 0%, transparent 100%), radial-gradient(45% 55% at 100% 80%, #142313 0%, transparent 100%), #0A110A",
  highlight: "#74C46E",
  highlightHover: "#8AD284",
  onHighlight: "#081007",
  glow: "transparent",
  glowQuiet: "transparent",
  wellGlow: "transparent",
  control: "rgba(222, 245, 217, 0.1)",
  field: "#1D281D",
  success: "#74C46E",
  successSoft: "#21421F",
  warning: "#FBBF24",
  warningSoft: "#352811",
  danger: "#F87171",
  dangerSoft: "#3A1A1A",
  info: "#7DA7FB",
  infoSoft: "#18253F",
  onStatus: "#0C0C0C",
  chart1: "#74C46E",
  chart2: "#F1F7EF",
  chart3: "#4B7F48",
  chart4: "#B5E0B0",
  chart5: "#34502F",
  chart6: "#93A390",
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
  "sf-segment-active-bg": c.chosen,
  "sf-fill": c.key,
  "sf-fill-hover": c.keyHover,
  "sf-on-fill": readable(c.onKey),
  "sf-selected-bg": c.chosen,
  "sf-selected-fg": readable(c.onChosen),
  "sf-field-fill": c.field,
  "sf-page-ground": c.ground,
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
  "sf-text-2xl": "34px",
  "sf-text-body": "var(--sf-text-sm)",
  "sf-control-text": "var(--sf-text-sm)", // words on buttons and in fields
  "sf-weight-control": "500",
  "sf-card-title-size": "var(--sf-text-xl)", // card and section titles: large and light
  "sf-card-title-weight": "400",
  "sf-card-title-leading": "1.2",
  // corners
  "sf-radius-control": "22px", // half of a large icon button, so that it is round; a calm corner on things of several lines
  "sf-radius-field": "19px", // half the height of a field: a pill of one line, and a calm corner on a text area
  "sf-radius-filter": "var(--sf-radius-pill)",
  "sf-radius-surface": "22px", // cards and tables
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
  "sf-fill-shadow":
    "0 0 #0000",
  "sf-fill-backdrop": "initial", // for example "blur(12px)"
  "sf-fill-weight": "initial", // for example "600"
  // the selected tab, segment or chip: black in light, white in dark
  "sf-selected-shadow": "var(--sf-fill-shadow)",
  "sf-selected-border": "transparent",
  // the bar that tabs and segments lie in: one pane of glass, seen on a card and on the page
  "sf-segment-track": "rgba(60, 110, 55, 0.12)",
  "sf-glass-bar-bg": "var(--sf-segment-track)",
  "sf-glass-bar-radius": "var(--sf-radius-pill)",
  "sf-glass-bar-tab-radius": "var(--sf-radius-pill)",
  "sf-glass-bar-shadow": "0 0 #0000",
  "sf-glass-bar-border": "transparent",
  // the same bar on the page itself (filters, the pages of a group): solid, white in light
  "sf-glass-bar-raised-bg": "rgba(255, 255, 255, 0.6)",
  "sf-glass-bar-raised-shadow": "0 0 #0000",
  "sf-glass-bar-raised-tab-h": "36px",
  "sf-segment-fg": "var(--sf-fg-muted)", // only the chosen one is strong
  // the others of a row of chips: only a thin line
  "sf-chip-fill": "transparent",
  "sf-chip-fg": "var(--sf-fg)",
  "sf-chip-border": "var(--sf-border-strong)",
  "sf-chip-hover": "var(--wa-control-bg)",
  "sf-radius-chip": "var(--sf-radius-pill)",
  // tabs: "0px" lines and a corner make them pills
  "sf-tab-radius": "var(--sf-radius-pill)",
  "sf-tab-line": "0px",
  "sf-tabs-line": "0px",
  "sf-tabs-pad": "0 0 1px",
  // outlined and quiet buttons
  "sf-outline-bg": "var(--wa-control-bg)",
  "sf-outline-shadow": "0 0 #0000",
  "sf-button-shadow": "0 0 #0000",
  "sf-button-secondary-hover": "var(--sf-surface-3)",
  // fields
  "sf-field-shadow": "initial",
  // cards, tables, notices
  "sf-surface-sheen": "initial", // a gradient over the surface
  "sf-surface-shadow": "0 0 #0000",
  "sf-border-subtle": "rgba(255, 255, 255, 0.75)", // a thin white edge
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
  // the areas that stand against the page: black in light, white in dark (schedule, ask bar, one panel)
  "sf-inverse": "#111411",
  "sf-on-inverse": "#FFFFFF",
  // the one card of a row that comes next: a light leaf with dark words (`NotchCard`, tone "accent")
  "sf-notch-accent": "#B4DBAE",
  "sf-notch-on-accent": "#10170F",
  "sf-notch-raised": "var(--sf-surface)", // the cards of the work to do
  // what runs now, on the green track of the schedule: white in both modes
  "sf-schedule-now-bg": "#FFFFFF",
  "sf-schedule-now-fg": "#0A0A0A",
  // the ask bar: a black tray
  "sf-ask-tray": "rgba(14, 20, 13, 0.84)",
  "sf-ask-chip": "rgba(255, 255, 255, 0.14)",
  "sf-ask-backdrop": "blur(16px)",
  // the bar of the chosen rows: dark glass, dark enough for white words over a white card
  "sf-selection-bar-bg": "rgba(14, 20, 13, 0.76)",
  "sf-selection-bar-backdrop": "blur(18px) saturate(1.7)",
  "sf-selection-bar-border": "rgba(255, 255, 255, 0.24)",
  "sf-selection-bar-shadow": "0 16px 40px -8px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.22)",
  // the five steps from low to high (`LevelDots`)
  "sf-level-1": "#F98C8C",
  "sf-level-2": "#FBAF6B",
  "sf-level-3": "#F7D94C",
  "sf-level-4": "#A9D66F",
  "sf-level-5": "#5BA957",
  // tables: a soft panel, the head a green-grey bar with round ends, thin lines, the row under the pointer a step lighter
  "sf-table-frame-border": "0px",
  "sf-table-head-bg": "#D3E5CF",
  "sf-table-head-fg": "var(--sf-fg)",
  "sf-table-head-size": "12px",
  "sf-table-head-case": "none",
  "sf-table-head-tracking": "0",
  "sf-table-row-line": "var(--sf-border-strong)",
  "sf-table-row-line-top": "0px",
  "sf-table-row-line-bottom": "1px",
  "sf-table-row-hover": "#FBFDFA",
  "sf-table-cell-py": "11px",
  "sf-table-cell-ps": "18px",
  "sf-table-cell-pe": "18px",
  "sf-table-panel-bg": "rgba(243, 249, 241, 0.85)",
  "sf-table-panel-radius": "28px",
  "sf-table-pager-bg": "rgba(60, 110, 55, 0.14)",
  // the side menu: this skin has it in place of the rail. A forest green bar; the open page is a notch in the colour of the page
  "sf-side-nav-display": "block",
  "sf-rail-display": "none",
  "sf-rail-columns": "minmax(0, 1fr)",
  "sf-side-nav-space": "84px", // its width and the gap before it
  "sf-side-nav-space-open": "260px",
  "sf-side-nav-bg": "#1F3D26",
  "sf-side-nav-head": "rgba(0, 0, 0, 0.14)", // behind the picture
  "sf-side-nav-fg": "#EEF7EB",
  "sf-side-nav-icon": "#A9D6A3",
  // the log in page: leaves of cut paper behind sheets with a wavy cut; on a phone the form is a pane of glass over them
  "sf-login-leaves-display": "block",
  "sf-login-card-display": "none",
  "sf-login-ground": "#FAFAFA",
  "sf-login-line": "#6B726E",
  "sf-login-key": "#43594D",
  "sf-login-key-hover": "#36493F",
  "sf-login-on-key": "#FFFFFF",
  "sf-login-link": "#176361",
  "sf-login-card-bg": "rgba(250, 250, 250, 0.86)",
  "sf-login-card-backdrop": "blur(14px) saturate(1.2)",
  "sf-paper-deep": "#0F1A14",
  "sf-paper-leaf": "#4A6957",
  "sf-paper-low": "#9A9A9A",
  "sf-paper-mid": "#EDEDED",
  "sf-paper-shadow": "#060A08",
  "sf-page-title-size": "42px",
  "sf-page-title-leading": "1.1",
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
  id: "fresh-green", // the same as this file's name
  label: "Fresh green",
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
      "sf-side-nav-bg": "#203323",
      "sf-login-ground": "#171B19",
      "sf-login-line": "#7F8983",
      "sf-login-key": "#4F6E5D",
      "sf-login-key-hover": "#5A7B69",
      "sf-login-on-key": "#FFFFFF",
      "sf-login-link": "#7CC4C0",
      "sf-login-card-bg": "rgba(23, 27, 25, 0.86)",
      "sf-paper-deep": "#060A08",
      "sf-paper-leaf": "#4F715D",
      "sf-paper-low": "#5E6461",
      "sf-paper-mid": "#373D3A",
      "sf-paper-shadow": "#000000",
      "sf-inverse": "#F1F7EF",
      "sf-on-inverse": "#0A110A",
      "sf-notch-raised": "#263426",
      "sf-table-head-bg": "#2A3829",
      "sf-table-row-hover": "#243124",
      "sf-table-panel-bg": "rgba(24, 34, 24, 0.9)",
      "sf-ask-tray": "rgba(241, 247, 239, 0.82)",
      "sf-selection-bar-bg": "rgba(241, 247, 239, 0.74)",
      "sf-selection-bar-border": "rgba(255, 255, 255, 0.5)",
      "sf-selection-bar-shadow": "0 16px 40px -8px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.7)",
      "sf-ask-chip": "rgba(10, 10, 10, 0.1)",
      "sf-border-subtle": "rgba(214, 240, 208, 0.08)",
      "sf-glass-bar-raised-bg": "var(--sf-surface)",
      "sf-notch-accent": "#2F5C2C",
      "sf-notch-on-accent": "#F1F7EF",
    },
    shell: frame(DARK),
    material: materialDark,
  },
})
