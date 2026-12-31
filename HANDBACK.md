# Hand-back

The skin, new parts and pages go back into SuprForge. Written 28 Dec 2026, 3:16 PM IST. Fill this in when it is ready, with date and time, such as 28 Dec 2026, 1:20 PM IST.

- Skin name and file (`theme-engine/definitions/….ts`): **Lime workspace**, `theme-engine/definitions/lime-workspace.ts`, the default.
  The skin before it, Lime glass (`lime-glass.ts`), is unchanged and still in the switch.
- Second skin: **Fresh green**, `theme-engine/definitions/fresh-green.ts`, 30 Dec 2026. In the switch, not the default. Pale green page, green
  actions, black for the chosen one. It needs the same font and the same optional tokens as Lime workspace, and those of `SideNav` below.
- Third skin: **Lime side menu**, `theme-engine/definitions/lime-side-menu.ts`, 31 Dec 2026. Lime workspace with the side menu (`SideNav`) in place of the
  rail. It takes its values from `lime-workspace.ts`, so the two go back together.
- Finished on: 29 Dec 2026
- [x] `pnpm check` passes
- [x] `pnpm build` passes
- [ ] Looked at every page and at Components and Compositions, in light, in dark, and at phone width.
  Every page of the menu: yes. On a phone in light: all of them but the ticket list; in dark: Home, Accounting, Sites, Users and the ticket list.
  Components and Compositions: the first half of each list, on a wide screen. Of the single part pages only Button.
- [ ] Every point of "The theme is finished when" in AGENTS.md holds
- [ ] The design's rules stand at the top of the theme file

## Faults in the kit

- `DataTable` (`components/data-table/core.tsx`): React warns 'Each child in a list should have a unique "key" prop' on every
  table with the built-in search. `pick("toolbar")`, `pick("above")` and `pick("nav")` return arrays of elements without
  keys, and `DataTableCore` renders them as they are. Wanted: a keyed `Fragment` around each part. Development only; the table works.
  Patched here in `core.tsx` on request, so `pnpm check:kit` fails until SuprForge has the same change.

## Fonts or pictures the skin needs

Name, where it comes from, licence:

- Urbanist, Google Fonts through `next/font/google`, SIL Open Font License 1.1. Loaded in `src/app/layout.tsx` as
  `--font-urbanist`. SuprForge has to load it too; without it the skin falls back to the system font.

## Tokens that were missing

Part, state, what it should look like:

- **`Checkbox`**, resting, ticked and mixed: the size (16 px) and corner (4 px) are fixed, and there is no shadow. Wanted, with today's look
  as the fallback: a size (22 px in Lime workspace), a corner (7 px), a ground and a shadow at rest, a line and a shadow when ticked, and how
  strongly a tick shows at rest (0.6). The values are in the skin as `sf-check-key-…`. Until the kit has them the cover `CheckKey` has to go
  along; after that it can go. `Switch` has no shadow token either.
- **`Avatar`**, `tone="neutral"`: its fill is `sf-surface-2`, which many parts share, and it has no shadow. `tone="cta"` has both, but is lime
  here. Wanted: a ground, a letter colour and a shadow of its own. The values are in the skin as `sf-face-key-…`. Until then the cover
  `FaceKey` has to go along; after that it can go.
- `Select`, `variant="filter"`: glossy by the skin alone, through `sf-field-fill` and `sf-outline-shadow`. Its line is `sf-control-border`, which
  all fields share. Wanted: a line colour of its own. `DataTable` draws its filters as form fields; wanted: the `filter` variant.
- Lime workspace: `sf-page-ground`, optional, read by the frame `WorkspaceShell`: a gradient as the ground of the page. `sf-bg` can
  only be one colour.
- Lime workspace: `PageHeader` has no token for capitals. The titles are set in capitals in `src/modules/page-top.tsx`.
- `AlertDialog`: Cancel is a `secondary` button, and that has no token for a shadow. Wanted: the same key as the outlined button. With it
  `AskDialog` can go.
- `Select`, chosen row of the open list: no token for its fill and words. Wanted in Lime workspace: the black glossy key.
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

## New parts (`src/components`)

Name, what it does, optional tokens it reads:

- `NotchCard` (`notch-card.tsx`): a card with a cut in its corner, where its round buttons lie. Optional tokens: `--sf-notch-raised`, `--sf-notch-accent`,
  `--sf-notch-on-accent`; it also reads `--sf-inverse` and `--sf-on-inverse`. For the buttons in the cut:
  `--sf-notch-action-bg`, `-hover`, `-line`, `-shadow`. For a select or outlined button on the coloured card: `--sf-notch-raised-key-bg`, `-shadow`,
  `--sf-notch-accent-key-bg`, `-shadow`. In Lime workspace every outlined button is a glossy key, white in light and black in dark.
- `ScheduleBar` (`schedule-bar.tsx`): the day in one dark bar, with a mark at the time now. Reads `--sf-inverse`, `--sf-on-inverse`,
  `--sf-cta-bg`, `--sf-cta-fg`, and the optional `--sf-schedule-now-bg`, `--sf-schedule-now-fg`.
- `LevelDots` (`level-dots.tsx`): five dots from low to high. Optional tokens: `--sf-level-1` to `--sf-level-5`.
- `ChartPlot` (`chart-plot.tsx`): the frame of a small chart: axis, names, read-out by pointer and keyboard, a note.
- `BarLineChart` (`bar-line-chart.tsx`): many thin bars with a line over them and a stretch that stands out.
- `RangeChart` (`range-chart.tsx`): the room between two values, as a hatched band or as stems.
- `AskBar` (`ask-bar.tsx`): a dark glass prompt, dark in both modes. Optional tokens: `--sf-ask-tray`, `--sf-ask-chip`,
  `--sf-ask-backdrop`; it also reads `--sf-inverse` and `--sf-on-inverse`.
- `PanelTable` (`panel-table.tsx`): the kit's `DataTable` on a soft panel with a round head bar and numbered pages, because the table has
  no token for the corners of its head, for space around it, or for page numbers. Built from the kit's table core and capabilities.
  Optional tokens: `--sf-table-panel-bg`, `-radius`, `-shadow`, `--sf-table-head-radius`, `--sf-table-pager-bg`.
- `SelectionBar` (`selection-bar.tsx`): what can be done with chosen rows, floating at the bottom of the window; the kit draws them
  above the table, which moves the table. While it is shown the frame hides the ask bar.
  Optional tokens: `--sf-selection-bar-bg`, `-backdrop`, `-border`, `-shadow`, `-radius`, `-key-bg`.
- `FaceKey` (`face-key.tsx`): the quiet `Avatar` on a ground with a shadow. `Avatar` has no token for either; better there, and then this part
  can go. Optional tokens: `--sf-face-key-bg`, `-fg`, `-shadow`. Only the kit was searched.
- `AskDialog`, `AskProvider`, `useAsk` (`ask-dialog.tsx`): the kit's `useConfirm` with an outlined Cancel, on `Dialog`. The provider is in
  `src/app/(dashboard)/layout.tsx`. Optional tokens: `--sf-ask-icon-radius`, `--sf-ask-icon-shadow`. Only the kit was searched.
- `CheckKey` (`check-key.tsx`): a cover that gives the kit's `Checkbox` a size, corner and shadow, for which it has no tokens. Optional tokens:
  `--sf-check-key-size`, `-radius`, `-bg`, `-line`, `-shadow`, `-line-on`, `-shadow-on`, `-rest`. Only the kit was searched.
- `SideNav` (`side-nav.tsx`), 30 Dec 2026: a tall menu bar with a notch for the open page, narrow or wide. The kit's `NavItem` is one entry
  and has no cut; open source was not searched. Optional tokens: `--sf-side-nav-bg`, `-head`, `-fg`, `-icon`, `-radius`, `-w`, `-w-open`.
  Read by the frame `WorkspaceShell`, so that a skin can choose its menu: `--sf-side-nav-display` (`block` shows it), `--sf-side-nav-space`,
  `--sf-side-nav-space-open`, `--sf-rail-display` (`none` hides the rail), `--sf-rail-columns`. Fresh green and Lime side menu set them. What is
  fixed at the bottom of the window reads `--sf-frame-start`. `src/shell/side-nav-boot.ts` and `side-nav-state.ts` keep whether it is wide.
- `SearchField` (`search-field.tsx`): a pill to search in with a round button at its end; the kit has only `Input` and
  `SearchAutocomplete`. Optional tokens: `--sf-search-bg`, `--sf-search-shadow`.
- `SideSheet` (`side-sheet.tsx`): the kit's `Sheet` with its two inner corners rounded, for which it has no token; better there, and then this part can go.
  Optional token: `--sf-sheet-radius`. Only the kit was searched.
- `KeyField` (`key-field.tsx`): a raised pill to type in, with a sign and, for a password, a button to show it. The kit's `Input` and `PasswordInput` have
  no place for a sign and share one look. Optional tokens: `--sf-key-field-bg`, `-shadow`, `-h`; without them it looks as `SearchField`.
  Only the kit was searched.
- `BrandMark` (`brand-mark.tsx`): the marks of Google, Apple and Facebook in one colour, paths from Simple Icons 13.21.0 (CC0 1.0), because
  `lucide-react` has no brands. The rules of each service for its button have to be checked.
- `ListBars` (`list-bars.tsx`): figures as rows or as bars; a row draws in to a circle, moves and grows into its bar. The kit has no
  part that changes between the two (`BarChart` and the lists were looked at); open source was not searched. Uses the browser's own
  animation, no library. Optional tokens: `--sf-list-bars-row`, `-bar`, `-lead`, `-on-lead`.
- `PaperLeaves` (`paper-leaves.tsx`), 31 Dec 2026: a picture of cut paper with leaves, drawn as SVG. The kit has no pictures; open source was not
  searched. Optional tokens: `--sf-paper-deep`, `-leaf`, `-low`, `-mid`, `-shadow`.
- `GlassBar` (`glass-bar.tsx`): a pane of glass around a row of `pill` tabs, because `Tabs` has no token for the blur, shadow,
  edge and corner of its bar. Optional tokens: `--sf-glass-bar-bg`, `-radius`, `-tab-radius`, `-border`, `-shadow`, `-backdrop`;
  for `variant="raised"` (a bar on the page): `-raised-bg`, `-raised-shadow`, `-raised-tab-h`.

## Changes to pages

29 Dec 2026, for Lime workspace. Where this differs from the list below it, this holds:

- `src/shell/workspace-shell.tsx`: the new frame: `ScheduleBar` on top, a rail of round buttons at the side. The layout uses it;
  `top-bar-shell.tsx` is unchanged and no longer used. To go back, name it in the layout again.
- `src/modules/page-top.tsx`: the head of every page (title, main button, figures) and of a section (title, count, chips). It takes
  the place of the breadcrumb and of the three round example buttons.
- `src/modules/work-cards.tsx`: a project and a ticket as a `NotchCard`. Home shows both in rows above its charts; Projects uses
  the project card in its grid, and chips in place of the status list.
- `src/modules/dash-cards.tsx`: the chart cards are `NotchCard`s, Insight is the lime one, Latest activity the dark one.
- `src/modules/home-page.tsx`: "Open tickets by project" is a `ListBars`, with a button that changes between list and chart.
- `src/modules/tickets-board-page.tsx`: a card names its owner.
- `src/modules/people-page.tsx`, `src/modules/new-user-sheet.tsx`: New user opens a form in a drawer (`SideSheet` with `Form`). It adds the person to the list
  on the page only; nothing is sent. `FormSheet` was looked at: at 60rem it is too wide for four fields.
  The form shows the person as they are typed (`NotchCard`, `FaceKey`); the role is a `ToggleGroup`, `appearance="chips"`. `Sheet` has no token for
  its corners or for space around it. Wanted: both, for a drawer that floats.
- `src/app/login/page.tsx`: new page, Log in, outside the frame. It holds two designs and the skin chooses: `--sf-login-leaves-display` (`block` shows
  `src/modules/login-page.tsx`) and `--sf-login-card-display` (`none` hides `src/modules/login-card-page.tsx`). Only Fresh green sets them.
  There is no server: every password logs in, except "wrong", which shows the error. The services and Forgot password are examples.
- `src/modules/login-page.tsx`: the form beside `PaperLeaves`; on a phone and a tablet it lies on a card over the picture. Optional tokens:
  `--sf-login-card-bg`, `--sf-login-card-backdrop`, and for a look of its own, white with a grey-green key: `--sf-login-ground`, `-line`, `-key`,
  `-key-hover`, `-on-key`, `-link`. The checks do not know these; their contrast was measured by hand. The kit's `AuthLayout` was looked at: it has the picture on the left only, and as a band on a phone.
  `public/brand/google.svg`, `office.svg` (drawn after the older Office mark): the marks of their owners; their rules for such buttons apply before it goes live.
  `IconButton`, `size="lg"`, keeps the side padding of a large `Button` (`px-5` beside `px-0`), so a picture in it shrinks to 2 px; the page works
  around it. Wanted: no padding there.
- `src/shell/workspace-shell.tsx`: Sign out leads to Log in.
- `src/modules/login-card-page.tsx`: Log in on one card, with keys around it on a wide screen. `src/app/login/page.tsx` shows it unless a skin chooses
  the other one (`--sf-login-card-display`, `--sf-login-leaves-display`).
  `src/modules/login-scene.tsx`: what lies around it from 1024 px on, cards of the dashboard with example data; only to look at.
- `src/data/figures.ts`, `src/data/schedule.ts`: example data. The changes beside the figures and the appointments are invented.

File, what, why:

- `src/shell/top-bar-shell.tsx`: the new frame of every page: round icons on top, no side menu. Search (also Ctrl K),
  light and dark, the skins, settings and the user menu are in it. The workspace menu of the old frame is not, and
  New ticket is only on the Tickets page.
  The pages of a section (Board and List, Components and Compositions) are `Tabs`, `variant="pill"`, with an
  icon: one glass bar, the open page filled.
- `src/shell/ask-dock.tsx`: the ask bar, fixed at the bottom of the window on every page. The frame shows it and keeps room
  below the page for it.
- `src/app/(dashboard)/layout.tsx`: uses that frame. `src/shell/dashboard-shell.tsx` is unchanged and no longer used; to go
  back, name it in the layout again.
- `src/app/(dashboard)/accounting/page.tsx`, `src/modules/accounting-page.tsx`: new demo page, Accounting.
- `src/modules/home-page.tsx`: the Home page in the layout of the Accounting page: a large ticket chart, the green Insight card
  and three cards. What it told before is still there, except the small trends beside the four key figures.
- `src/modules/deployments-page.tsx`: the Sites page in the same layout. Its table (`PanelTable`) lies under a search
  and a choice of the place; each row has a menu, and a button when something is to be done. `src/data/sites.ts`: its example data, all invented.
- `src/modules/dash-cards.tsx`: the cards these pages share. `src/data/home.ts`: the example data of Home, all invented.
- `src/gallery/gallery-index.tsx`: one column on a phone no longer grows wider than the screen (`grid-cols-1`).
- `src/data/accounting.ts`: its example data, all invented.
- `src/shell/nav.ts`: the entry Accounting under Home.
- `src/app/globals.css`, `src/shell/skins.ts`: the skin's name. `src/app/layout.tsx`: the font.

## Reuse

What was looked for in the kit and in open source, and what was written by hand:

- For `NotchCard`, `ScheduleBar` and `LevelDots` only the kit was searched, not open source. `Card` has no cut, `EventCalendar` and
  `Timeline` are whole views and not one bar, `Rating` is a control and `Progress` a line.
- Kit: `PageHeader`, `Card`, `Tabs`, `Badge`, `Avatar`, `Button`, `IconButton`, `Input`, `DropdownMenu` and `BarChart` are
  used as they are. `KpiCard`, `HeroCard` and `PromoCard` were looked at: none holds tabs with a chart.
- `PromptComposer` was tried first; it cannot be dark on a light page, so `AskBar` was written.
- The charts were written by hand: the kit has no bars with a line, no band and no stems. They use the kit's tones. No
  chart library was searched for or added, because the kit draws its own charts without one.

---

Push your work to `main` and tell us. We take the skin and the page changes from there into SuprForge.
