# Hand-back

The skin, new parts and pages go back into SuprForge. Written 28 Dec 2026, 3:16 PM IST. Fill this in when it is ready, with date and time, such as 28 Dec 2026, 1:20 PM IST.

- Skin name and file (`theme-engine/definitions/….ts`): Lime glass, `theme-engine/definitions/lime-glass.ts` (it takes the place of `my-skin.ts`)
- Second skin, the one shown on the branch `home1`: Aurora glass, `theme-engine/definitions/aurora-glass.ts`
- Finished on: 28 Dec 2026, 4:15 PM IST (Lime glass). Aurora glass: in work
- [x] `pnpm check` passes
- [x] `pnpm build` passes
- [ ] Looked at every page and at Components and Compositions, in light, in dark, and at phone width.
  Every page of the menu: yes, the first screen of each. Of the single part pages (`/components/…`) only Button; the
  long Components and Compositions lists were not scrolled to the end.
- [ ] Every point of "The theme is finished when" in AGENTS.md holds
- [ ] The design's rules stand at the top of the theme file

## Fonts or pictures the skin needs

Name, where it comes from, licence:

- Urbanist, Google Fonts through `next/font/google`, SIL Open Font License 1.1. Loaded in `src/app/layout.tsx` as
  `--font-urbanist`. SuprForge has to load it too; without it the skin falls back to the system font.

- For Aurora glass: Archivo with its width axis (`--font-archivo`) and Doto (`--font-doto`), Google Fonts through
  `next/font/google`, SIL Open Font License 1.1. The width is the optional token `sf-font-stretch`, read on `<body>` in
  `src/app/layout.tsx`.

## Tokens that were missing

Part, state, what it should look like:

- Side menu, `selected="cta"`: the selected entry should be black in light while the call-to-action is lime. Both read
  `--sf-cta-*`, so the entry is lime. A highlight role of its own would be clearer.
- `Button` and `IconButton`, `variant="outline"`: no token for a blur behind the fill. Wanted: `blur(10.5px)`, as the glass of the
  round buttons in the top bar. Their fill and shadow are set in the skin.
- `NavItem` in the section column: its text starts 8 px from the edge, too close for a round entry.
- Shell: the design has round icons in the top bar and no side menu. The shell has styles for
  `data-shell-layout="horizontal"`, but nothing sets it. The pages therefore use a frame of their own, `TopBarShell`.
- The skin also sets optional tokens that kit parts read but `material.ts` does not list: `sf-inverse`, `sf-on-inverse`,
  `sf-segment-active-bg`, `sf-tab-h`, `sf-tab-px`, `sf-tabs-gap`, `sf-page-title-size`, `sf-page-title-weight`,
  `sf-page-header-align`, `sf-chip-fill`, `sf-chip-fg`, `sf-chip-backdrop`, `sf-radius-chip`,
  `sf-segment-track`, `sf-segment-fg`, and `sf-table-…` (frame border, head fill, size and tracking, cell padding).
- `Tabs` and `ToggleGroup`, the bar of `pill` and the resting `chip`: no token for a blur or a shadow (`Button` `chip` has the blur). Wanted: the
  glass of the outlined buttons.
- New optional tokens, each with a fallback, for the glass Insight card on the Accounting page: `sf-glass-bg`, `sf-glass-shadow`, `sf-glass-backdrop`,
  `sf-glass-radius`, and `sf-glass-ground`, the colour behind the glass.

## A fault in the kit

- `DataTable` with a search or a column filter logs "Each child in a list should have a unique key" in development.
  `components/data-table/core.tsx:479` renders the array `toolbarParts` as it is, and the part from `filtering.tsx:442` is a
  fragment without a key. Fix: `{Children.toArray(toolbarParts)}` (from `react`) in `core.tsx`. The kit is not
  changed here. Until it is corrected, the Tickets list, the Users page and the example of `data-table` use `KeyedDataTable`
  (`src/components/keyed-data-table.tsx`), the same table with keys; after that, go back to `DataTable` and delete it.

## New parts (`src/components`)

Name, what it does, optional tokens it reads:

- `ChartPlot` (`chart-plot.tsx`): the frame of a small chart: axis, names, read-out by pointer and keyboard, a note.
- `BarLineChart` (`bar-line-chart.tsx`): many thin bars with a line over them and a stretch that stands out.
- `RangeChart` (`range-chart.tsx`): the room between two values, as a hatched band or as stems.
- `AskBar` (`ask-bar.tsx`): a dark glass prompt, dark in both modes. Optional tokens: `--sf-ask-tray`, `--sf-ask-chip`,
  `--sf-ask-backdrop`; it also reads `--sf-inverse` and `--sf-on-inverse`.
- `GlassBar` (`glass-bar.tsx`): a pane of glass around a row of `pill` tabs, because `Tabs` has no token for the blur, shadow,
  edge and corner of its bar. Optional tokens: `--sf-glass-bar-bg`, `-radius`, `-border`, `-shadow`, `-backdrop`, `-pill-shadow`, `-font`, `-weight`, `-text`. `end` holds one round button after the row.

- For Aurora glass: `AuroraCard`, `DotFigure`, `DotBars`, `Waveform`, `ScheduleBar`. The optional tokens of each are in its
  `.unit.md`: `sf-aurora-…`, `sf-on-aurora`, `sf-glow-…` (blur, sheen, shadow, radius), `sf-aurora-…-edge`, `sf-font-figure`, `sf-figure-weight`, `sf-schedule-…` (past, bg, line, button-bg, button-orb, track, next, live, over, over-backdrop, rim, shadow, button-shadow, track-shadow, pill-shadow), `sf-glass-border`.
  The pages read `sf-mark-ring`, the ring of the dot in a state pill (`src/modules/workspace-parts.tsx`).

- `GlassButton` (`glass-button.tsx`): a glass pill, its icon on a round light, for "New task", "New ticket", "New project" and "New user". The kit's
  `Button` has no token for a rim that is a gradient, nor for a blur. Optional tokens: `--sf-glass-button-bg`, `-hover`, `-rim`,
  `-rim-width`, `-shadow`, `-backdrop`, `-radius`, `-orb`, `-orb-shadow`. Looked for in the kit only; it is a small wrapper around the kit's button.

- `Select`: no token for a blur behind the field, and no place for a picture in front of the chosen value (see `PersonSelect`).
- `Toaster`, look `dot`: the close button stands 4 px above the middle, as it keeps the negative margin of the look `bar`. And
  no token for the colour of a glow by tone: the light of the message is neon for every tone, only its dot shows the tone.
  The skin sets `sf-toast-appearance`, `sf-radius-toast` and `sf-shadow-toast`.
- The pages read `sf-disc-bg`, `sf-disc-border`, `sf-disc-shadow`: the round pane an icon stands on (`IconDisc` in
  `src/modules/workspace-parts.tsx`). The skin also sets `sf-select-chevron-up-down` and `sf-select-chevron-down` (one arrow).

- `PersonSelect` (`person-select.tsx`): a bar with a person in front of the chosen value, on the task cards of Home. The kit's
  `Select` and `Dropdown` have no place for a picture in the bar; it is made of `DropdownMenu`, `Button` and `Avatar`.
- `SoftGlyph` (`soft-glyph.tsx`): paper plane, camera and telephone with light and shade, drawn by hand, for the large round
  panes. `lucide-react` has them only as lines; no other icon set was searched, as none may be added.

- `GlassDrawer` (`glass-drawer.tsx`): the drawer of "New user", round on the side of the page. **Asked of the kit:** a token for the
  corners of `Sheet` (for example `--sf-radius-sheet`, on the side of the page); with it this part can go. Optional tokens: `--sf-glass-drawer-…`.

- `GlassQuestion` (`glass-question.tsx`): "Discard unsaved changes?" on clear glass inside the "New user" drawer. The kit's
  `AlertDialog` shares its ground with every dialog and drawer (`--sf-dialog-bg`) and lies on a fixed black dim, on which so clear a
  glass makes its quiet text unreadable. Optional tokens: `--sf-glass-question-…`.

- `IconField` (`icon-field.tsx`), `IconPill` (`icon-pill.tsx`): a field of a form in the look of the search, used in "New user". The
  kit's `Input` has no place for an icon. They read `--sf-search-…`.

- `SearchField` (`search-field.tsx`): the search above lists, a glass pill with its icon on a round light, on Projects and, through
  `KeyedDataTable`, on Users and All tickets. The kit's `Input` has no place for an icon and no token for a blur or a rim that is a
  gradient; the search box of `DataTable` cannot be exchanged. Optional tokens: `--sf-search-…`. Looked for in the kit only.

- `MessageToaster` and `toast` (`message-toast.tsx`), `PillToast` (`pill-toast.tsx`): every message of the pages, in the look and
  movement of the question below. Called as the kit's `toast`, so only the import differs. The kit's `Toaster` has no token for
  its place, its shape or its movement; it stays mounted for the messages that kit parts raise themselves, and for its own example.

- `QuestionToast` (`question-toast.tsx`): a message at the bottom of the window, in the middle, that asks yes or no, used by "Put live" on Sites in place of
  `useConfirm`, and by "Delete" on Users, whose message afterwards offers "Undo". The kit's `Toaster` has one text button and a fixed cross, and says nothing when it is closed. Mounted in
  `src/app/layout.tsx` (`QuestionToastProvider`). Optional tokens: `--sf-question-…`. Looked for in the kit only.

- `FilterChips` (`filter-chips.tsx`): the filters above lists and cards, soft pills with solid icons. `ToggleGroup`,
  `appearance="chips"`, was used before; it has no token for a shadow or a gradient at rest, and its chosen chip shares its
  look with the menu and the tabs. Optional tokens: `--sf-filter-chip-…`. Looked for in the kit only.

## Changes to pages

File, what, why:

- `src/shell/top-bar-shell.tsx`: the new frame of every page: round icons on top, no side menu. Search (also Ctrl K),
  light and dark, the skins, settings and the user menu are in it. The workspace menu of the old frame is not, and
  New ticket is only on the Tickets page.
  The pages of a section (Board and List, Components and Compositions) are `Tabs`, `variant="pill"`, with an
  icon: one glass bar, the open page filled.
- `src/modules/new-task-sheet.tsx`: "New task" on Home opens a form in the same drawer, and the task stands on Home; before, the
  button went to the ticket form. `src/modules/form-sheet.tsx`: what the two forms share.
- `src/modules/new-user-sheet.tsx`: "New user" on Users opens a form in a drawer (`GlassDrawer`, `useSuprForm`). Not `FormSheet`: its
  narrow width is 60rem, too wide for three fields. The kit's own error list on top is left out: each
  field says it itself. The user is kept in the page only, as the data is example data.
- `src/shell/ask-dock.tsx`: not shown on `home1`; only `top-bar-shell.tsx` uses it. The ask bar, fixed at the bottom of the window on every page.
- `src/app/(dashboard)/layout.tsx`: uses that frame. `src/shell/dashboard-shell.tsx` is unchanged and no longer used; to go
  back, name it in the layout again.
- `src/app/(dashboard)/accounting/page.tsx`, `src/modules/accounting-page.tsx`: new demo page, Accounting.
- `src/modules/home-page.tsx`, `src/data/workspace.ts`: Home is now the Workspace: leads, the day's tasks and the panel of a
  call. The filters and the status of a task work; all people and companies are invented.
- `src/shell/workspace-shell.tsx`: the frame on `home1`: the day on top, the menu as a column of round buttons. It reads the
  optional tokens `sf-page-ground` and `sf-rail-pane-bg`, `-hover`, `-line`, `-shadow`: the round glass buttons of the menu, and `sf-top-pane-bg`, `-hover`, `-shadow`: those of the top bar. `top-bar-shell.tsx` is no longer used; to go back, name it in the layout again.
- `src/shell/workspace-shell.tsx`: Components and Compositions have no button in the menu, as they are for checking the design. They
  open at `/components` and through the search (Ctrl K).
- All other pages follow the layout of the Workspace: figures in the head, chips that filter, cards of which only a few glow,
  and on most pages a panel with one thing in detail.
  - `src/modules/workspace-parts.tsx`: what they share. `PageHead` is the head of every page: title, figures and button, far apart where there is
    room. It reads the optional token `sf-figure-fall-bg`, the pill of a figure that fell. `src/data/pages.ts`: marks of the states, changes per day, all invented.
  - `projects-page.tsx`: cards in place of the plain cards; the arrow of a card opens it in the panel. `people-page.tsx`: a table;
    a click on a row, or its arrow, opens the user in the panel. `tickets-board-page.tsx`: the urgent tickets stand above the board. `tickets-list-page.tsx`: the table is kept.
    `settings-page.tsx`: the panel follows the form, and Save waits until the form is right.
  - `accounting-page.tsx`, `deployments-page.tsx`: the charts are kept; the versions of the sites are cards, no longer a table.
- `src/modules/dash-cards.tsx`: the chart cards of Accounting and Sites. `src/data/home.ts`: helpers for data per period.
- `src/gallery/gallery-index.tsx`: one column on a phone no longer grows wider than the screen (`grid-cols-1`); the number
  of parts is a big figure.
- `src/data/accounting.ts`: its example data, all invented.
- `src/shell/nav.ts`: the entry Accounting under Home.
- `src/app/globals.css`, `src/shell/skins.ts`: the skin's name. `src/app/layout.tsx`: the font.

## Reuse

For the Workspace: `Card`, `HeroCard`, `KpiCard` have no gradient ground that turns the controls on it into glass; `Sparkline` and the
charts draw no dots; `EventCalendar` shows no day as one line. On npm, by keyword search only (28 Dec 2026): `react-calendar-timeline`,
`react-waveform` and audio players, `chartjs-chart-matrix`. They bring a look, an audio file or a chart library of their own, so the
small drawings were written by hand. From the kit: `ToggleGroup`,
`Select`, `ScrollRow`, `Progress`, `Badge`, `Avatar`, `PageHeader`, `EmptyState`.

What was looked for in the kit and in open source, and what was written by hand:

- Kit: `PageHeader`, `Card`, `Tabs`, `Badge`, `Avatar`, `Button`, `IconButton`, `Input`, `DropdownMenu` and `BarChart` are
  used as they are. `KpiCard`, `HeroCard` and `PromoCard` were looked at: none holds tabs with a chart.
- `PromptComposer` was tried first; it cannot be dark on a light page, so `AskBar` was written.
- The charts were written by hand: the kit has no bars with a line, no band and no stems. They use the kit's tones. No
  chart library was searched for or added, because the kit draws its own charts without one.

---

Push your work to `main` and tell us. We take the skin and the page changes from there into SuprForge.
