# Releases and versioning

Decided Nov 25, 2026 (G7). One page: what each kind of release may change, how long old names live, how the changelog reads and how another product upgrades.

## The release line

| Release | When | What |
|---|---|---|
| 2.0.6 | Nov 25 | The remaining foundations: data viz, forced colours, contrast, glass, keyboard and focus, status messages, fonts, this policy |
| 2.0.7 | Nov 26 | G9 content foundations and the components (CircularButton D3, line-chart gaps, legend position …) |
| 2.0.8 | Dec 1 (owner sign-off, KP2) | The foundations cleaned up (Nov 27: rule 10.13 actual / plan / forecast; lite glass lowers every blur, set by the organisation with a personal override; placeholders on hover surfaces pass 4.5:1; the card shadow colours deprecated in Dark; tokens.json colour keys nested like Figma; Nov 30: field hover edge 20 → 40, `--color-border-accent-blue` and `--color-border-control-pressed` replace three held names, the old names deprecated; the Nov 30 audit fixes; …); Nov 30 decisions: the 1 px current / on line, level 2 dark glass, the field error icon, the focus ring as rule 7.3, the content-area page gap, chart narrow-card fallbacks, `forecastFrom` on stacked and grouped columns, token names under one type-word list (full list: README › 2.0.8) |
| 2.0.9 | Dec 8 | Every owner decision since 2.0.8: the Dec 3 dark theme (solid greys, #0f0f0f page, hover 8, the new loader), the Light theme (L01, Dec 4; solid Light lines Dec 7), and the Dec 7–8 component review (buttons, LinkButton, SplitButton, tool toggles, fields, NumberField, labels, menus, ToolGroup, ChipRow; full list: README › 2.0.9) |
| 2.0.10 | Dec 8 | Three Nov 30 decisions 2.0.9 missed: `StageProgress` (was `Stepper`; no highlight fill, Spacious 38, header labels fit), the open look on popover and panel triggers, the Cooper history button open without its line (full list: README › 2.0.10) |
| 2.0.11 | Dec 8 | The Figma interaction specs for the fields, choices and pickers: tooltips in place of native titles, announcements, Undo after clearing, typeable dates, the month and year views, instant filters, suggestion chips, Switch loading, form helpers, `FilterPanel` and `TimePicker` (full list: README › 2.0.11) |
| 2.0.12 | Dec 9 | Launch prep: `PageHeader` now means the broad-page header (was `PageTop`) and the thin header is `EntityHeader`; Tree and SideNav on it, ContextBar / MapBar, the focus ring, Search everywhere, links, Tabs More, breadcrumb fold, containers (full list: README › 2.0.12) |
| 2.0.13 | Dec 10 | The Dec 10 decisions: Light lines one step darker and Light cards white 40, Dark lines one step lighter, the segmented control's selected fill, the 440 medium panel step; the docked notification tray; group 6 (RegionState, InlineLoading, Skeleton, Indicator, Status, ToastNotification, badge, counter, progress); AvatarGroup, DataTable row selection, the smooth LineChart curve, beta BoxPlotChart and TreemapChart; "Ask Cooper" and the Home stage (full list: README › 2.0.13) |
| 2.0.14 | Dec 10 | The owner's answers to the 2.0.13 follow-ups: Light chart hover dims solidly (never see-through), stronger red and info badge text on table rows, the Dark compare-dropdown edge (Dark lines below core 300 only for states), plain-disable marks; the 14 data components back in `dist/api.md` and on the site; a review status on every docs page (full list: README › 2.0.14) |
| 2.0.15 | Dec 10 | The owner's Dec 10 evening answers: the Dark soft line back to core 200 (the one Dark line at rest below core 300), no divider between side nav groups, a see-through Light side nav title; every docs foundation page rewritten for non-designers, and the docs site drawn with the kit's NavBar and SideNav (full list: README › 2.0.15) |
| 2.0.16 | Dec 11 | The owner's Dec 11 answers: Dark lines back to their Dec 3 steps (no line at rest below core 200), one state set for clickable cards, chart labels that fit or move to the legend and take white or black by the mark colour, Light cards white 60 with darker chart colours (8-C1 E) on a plain lavender page, side nav spacing |
| 2.0.17 | Dec 11 | The owner's Dec 11 evening answers: Light table card white 30, a whole example Form and a Label component, required examples on every field, Chip kinds, Badge for categories, the prototype and check skills, and the docs site's public / review split |
| 2.1.0 | Dec 14 | The owner's Dec 14 round (below); the first release judged by this policy (SemVer from here; KP2, decided Nov 30) |
| 2.1.1 | Dec 16 | The owner's Dec 15 answers and the Dec 16 review (component groups 9–12, the pattern team's proposals F-1…F-31, the first six pattern pages; full list: README › 2.1.1), plus the Dec 15 answers: elevation one step down, CooperChip open look and dialog semantics, Cooper and mic icons balanced, comment fields in the text field style, Cooper entry details, kit fixes K1, K3, K5, K8. Numbered 2.1.1 by the owner's choice (Dec 15), although it holds decided visual changes |
| 2.1.2 | Dec 17 | The owner's Dec 17 decisions: the Snackbar for the result of your own action, one Readiness panel, comments on any page area, docked panels in place of drawers off the map and canvas, solid floating surfaces over light content, and the pattern team's six merged pattern prototypes (full list: README › 2.1.2). Numbered 2.1.2 by the owner's choice, although it adds components and changes the look |
| 2.1.3 | Dec 18 | The owner's Dec 18 decisions (Modal surface, approval notes under the person, the Search filter panel, the ranked Card, no chart hover outlines) and the pattern team's component review (PR #47) |

## 2.1.3 (Dec 18)

The owner's Dec 18 decisions and the pattern team's component review, PR #47 (full list: README › 2.1.3). A patch by the owner's choice; `rank` / `badge` / `metrics` / `row` on Card and `filterPanel` on KeywordSearch are additions. Home row card and Version card are legacy and work until 3.0.

## 2.1.2 (Dec 17)

The owner's Dec 17 decisions (full list: README › 2.1.2). Numbered as a patch by the owner's choice; under this policy the new components would make it a minor. Old names keep working until 3.0 and warn once: `SystemConfidence`, `TraceReport`, `ReadinessEvaluation` → `ReadinessPanel`; `WidgetsDrawer` → `WidgetsPanel`.

## 2.1.1 (Dec 16)

The owner's Dec 15 and Dec 16 decisions (full list: README › 2.1.1). Numbered as a patch by the owner's choice; under this policy the visual changes would make it a minor.

## 2.1.0 (Dec 14)

The owner's Dec 14 decisions (full list: README › 2.1.0).

- **What changed.** Light sequential ramps run in the same order as Dark (higher step = stronger; 30 new `--palette-data-viz-<hue>-deep-1…5` steps); avatar sheen and colours match Dark; panel items (notification and version history cards) take the notification look with no edge; charts: solid funnel steps, bubble edge, gauge marks, evidence bands, a 2 px plan line, BarChart `track` + `target`, 100 % and horizontal stacks, a new `RadarChart`, the Chart / Table switch in ⋯ on narrow cards; Avatar tooltip and status name, `<time>` with the exact time, the whole version history entry as one target; Table `expandable`, `stickyHeader`, `rowHeader`, comment / action / progress cells and the DataTable error state; one `Card` with `kind`; the Home priorities list (`HomeRowList`); `Search cooper`; `ChatHistoryCard kind`. Box plot and treemap lose the beta tag (not reviewed yet).
- **Old names kept as aliases until 3.0** (same props, each warns once per page load): `AreaChart` → `LineChart area`, `DonutChart` → `PieChart donut`, `BubbleChart` → `ScatterChart bubble`, `HistogramChart` → `ColumnChart bins`; `ContentCard`, `StatCard`, `FileCard`, `VersionCard`, `NotificationCard` → `Card kind=…`; `SmartSearch` → `Search cooper`; `SearchChatHistoryCard`, `ChatReminderCard` → `ChatHistoryCard kind=…`.
- **Deprecated** (works until 3.0, warns once): `UserCard` (a person row is `CollaboratorRow`), `Collaborator` (use `CollaboratorRow`), `DataVizIndicator` (a key dot is `LegendSwatch`).

## Semantic versioning, from 2.1.0

Releases before 2.1.0 (2.0.0–2.0.6, 2.0.7, 2.0.8, 2.0.9, 2.0.10, 2.0.11, 2.0.12, 2.0.13, 2.0.14, 2.0.15, 2.0.16 and 2.0.17) are foundation-building and are not judged by this policy: they changed values and removed things in patch numbers.

| Kind | Example | May change |
|---|---|---|
| Patch | 2.1.1, 2.1.2 | Bug fixes that restore the intended look or behaviour. No new look, no API change |
| Minor | 2.2, 2.3 | New components; decided visual changes; behaviour changes; renames that keep the old name as an alias |
| Major | 3.0 | Removing a token or component, or changing what a token means |

## Deprecation

- A deprecated name keeps working for at least **2 minor releases and 60 days**, whichever is longer, and is removed only in a major.
- Deprecated tokens are marked `$deprecated` in `dist/tokens.json`, listed after the new names in `dist/tokens.txt`, flagged by `node tools/color-lint.mjs` (deprecated = 0 in `src/components`, `src/gallery` and `demo/screens`, including names built at run time) and listed by `node tools/gen-token-names.mjs --check` (every old name, the pre-2.0.6 data-viz names included). Each old name points straight at its current name.
- The 2.0.5 renames (old names in `src/foundations/deprecated.css`) stay until 3.0.

## Changelog

Every release in the README "Versions" list uses these headings, in this order, and leaves out the empty ones: **Added · Changed · Deprecated · Removed · Fixed**.

## Starting (a prototype for another product)

The kit is a design reference, not a production library (owner Dec 11): its code hasn't been reviewed by a developer, so a product builds in its own stack and matches the kit; only prototypes load it.

- Pin a version: the `dist/` of tag `v2.1.0` (for example `https://cdn.jsdelivr.net/gh/shinyc01/catalyst-design-system-2@v2.1.0/dist/ifs-ds.js` and `.css`), never the GitHub Pages build on `main`.
- Start from `template.html` with the pinned URLs.
- Read `guide/rules.md`, then `guide/components.md`, `dist/api.md` (props) and `guide/words.md` (words).

## Upgrading (a prototype for another product)

- Pin an exact version (for example the `dist/` of tag `v2.1.0`), never "latest".
- Read the changelog between your version and the new one; act on Deprecated and Removed.
- Run the colour lint (or search for the names under Deprecated) before you upgrade across a major.
- Across 3.0, the pre-2.0.6 chart names (`--color-data-viz-<group>-data-<n>`, `data-1…10`) are removed. Until then they point at the nearest sequential step, and several dark steps share one colour, so an old chart that used them can lose its steps: rose 6–10, muted purple 5–7 and violet 7–10 → violet 1; muted purple 8–10 and steel blue 5–8 → azure 1; teal 6–10, steel blue 9–10 and cyan 8–10 → teal 1; violet 5–6 → violet 2; cyan 3–4 → teal 7; deep green 5–6 → green 2, 7–10 → green 1; alert 7–10 → red 1; data-4 and data-5 → indigo 1; data-9 and data-10 → Other. Old `rose` names draw violet, not the 2.0.7 rose (raspberry). Move to categorical slots in order (rule 10.12) or a whole sequential ramp (rule 10.8).
