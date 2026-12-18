# Map — head-start problems

- **Pattern:** Map (renamed from Explore). It covers the map and its panels, and Explore and Study both use it.
- **Size:** whole screen.
- **Screens covered:**
  - `#map`: the map with the hierarchy, search results, studies, a study with the horizon, the details panel, the selected bar, the draw bar, Layers and Cooper.
  - `#preview`: the map with the "Exit map preview" slot.
  - Map states come from Settings (cog in the nav bar) → Map state: Normal / Loading assets / Asset data didn't load / The map didn't load. You can also add `~loading`, `~data-error` or `~map-error` to the hash.
- **How to open:** serve the kit root, for example `python3 -m http.server`, and open `demo/patterns/map/index.html`. Theme: Settings → Theme, or `?theme=light`.
- **Sample data:** made up. Four groups with 29 assets.

## Problems

**P-1 · Map tools · Lasso is a box**
- **What's wrong:** the kit has the lasso tool button, but no free-form path and no drawn outline. In the prototype both tools draw a dashed "Not in DS" box.
- **Why it matters:** the decided interaction is that the lasso path goes away on release and the selected areas stay highlighted. Nobody can review that yet.
- **Options:**
  - (a) Add a map-draw overlay part (path plus area fill) to the kit.
  - (b) Leave drawing to the map library and only style it with tokens.
- **Suggestion:** (b), plus a token spec for the outline and fill. Lasso edit handles stay in the backlog.

**P-2 · Pins · The cluster pin has no issue badge**
- **What's wrong:** in the handover, a cluster is a grey dot with the count and a small badge (yellow for warnings, red for critical). When every asset in the cluster is affected, the whole dot takes the dominant colour, and critical wins. Hover shows a breakdown.
- **What the kit has:** `MapPinDot` has `counter` and `status`, with no badge and no breakdown. The prototype colours the whole dot with the worst status, which over-states a cluster where only 1 of 8 assets is critical.
- **Options:**
  - (a) Add a `badge` status to `MapPinDot`.
  - (b) Keep whole-dot colour and accept the over-statement.
- **Suggestion:** (a). Put the hover breakdown in the pin's tooltip text.

**P-3 · Slots · The handover panel logic conflicts with rule 13.1**
- **What's wrong:** the handover says panels stack automatically, the most recent stays on top, users can move panels, positions are kept, and panels collapse on zoom.
- **The kit:** fixed slots, one panel per side, panels can't be moved. The kit wins and the prototype follows 13.1.
- **Why it matters:** it is the core rule of the pattern, and the Figma frames will keep showing free panels.
- **Suggestion:** confirm 13.1 with the owner, then mark the handover note as superseded.

**P-4 · Horizon bar (rule 13.5) · Not a kit part**
- **What's wrong:** the prototype puts a kit `Slider` inside a dashed box in the bottom slot.
- **Options:**
  - (a) Make a `HorizonBar` from Slider plus year ticks plus play.
  - (b) Use a Slider with marks.
- **Suggestion:** (a). Study needs it on every screen.

**P-5 · Layers popover · Layer cards and the data credit are missing**
- **What's wrong:** the prototype lists layers as Checkbox rows and puts the key inside the popover (as decided). `card-layer-organism` (rule 14.16) is not coded. The handover's map display options (style, 2D/3D, labels, relief and so on) have no home.
- **Where the map data credit goes:** open (scope: "map data credit never covered by panels").
- **Suggestion:**
  - Code the layer card.
  - Put display options under the Settings tool.
  - Pin the credit to the bottom end, inside `.ifs-slot-tools-bottom`'s safe area.

**P-6 · Study panel · No System confidence in the end slot**
- **What's wrong:** rule 13.1 lists System confidence for the end slot, but the kit's confidence part needs an issue controller and there is no map example. It is shown as "Not in DS".

**P-7 · Narrow · The bottom sheet doesn't fill the width**
- **What happens:** at 600 wide the start panel becomes the kit's sheet, but it keeps the panel width and covers the bottom map tools.
- **Why it matters:** below 720 the tools and Cooper become hard to reach.
- **Suggestion:** have the sheet span the full width and push `.ifs-slot-tools-bottom` above it, in kit CSS.

**P-8 · Map states · No designed loading chip**
- **What's wrong:** rule 13.12 asks for `InlineLoading` "Loading assets…" at the top centre. The prototype wraps it in a `Card` so it can be seen on the map, because the bare InlineLoading has no surface.
- **Suggestion:** add a `chip` look to `InlineLoading`, or name the wrapper in the rule.

**P-9 · Map tools · Settings, locate, compass and measure**
- **What's wrong:** the Settings tool only shows a toast. Locate, home, compass, scale bar and measure are in the backlog and not shown.
- **Also open:** the right-click context menu on the map (copy coordinates, then a toast) from the handover is not in the kit or the rules.
- **Suggestion:** decide whether the context menu is Now or Backlog.

**P-10 · Scope Now items not built**
- Low-confidence marking on pins: not decided.
- Map readouts (risk %, live value) on pins: no kit part.
- Hierarchy slider: backlog.
- Cooper recommendations on the map (send to build, live signal): covered by the Cooper pattern, so not repeated here.

**P-11 · Accessibility · What I could and couldn't check**
- **Checked by hand:**
  - Pins are buttons with names that include the risk.
  - The cluster name says how many assets are high risk.
  - Selection is announced (`IFS.announce`).
  - The canvas has a summary that points to the hierarchy as the full keyboard route.
  - Risk is shown in words in the hierarchy, the counts and the facts, so colour is never the only signal.
  - Esc closes, newest first.
- **Not checked:** screen-reader output with a real reader; the focus order when a panel opens (focus stays on the pin, which is probably right but is not decided); contrast of dimmed pins.
- **Gap:** the area tool has no keyboard route. The hierarchy and search are the alternative, and the rule should say so.

**P-12 · Open question · Group selection**
- **What happens:** a fully selected group (from a cluster, the tree or the lasso) shows group details with a list. A partial selection shows one asset at a time with a Pager. This matches the handover.
- **Question:** confirm it, and confirm whether the selected bar should say "Group" or the group's type.

**P-13 · Kit API · The map slots are CSS classes, not a component**
- **What's wrong:** check.mjs flags every `.ifs-slot-*` class as "kit class used by hand". Rule 13 and the kit demos only offer the slots as classes. There is no `IFS.MapSlots` that takes `start`, `end`, `top`, `bottom`, `tools`, `popover`, `fab` and `exit` as props.
- **Why it matters:**
  - Every screen hand-builds the state classes (`has-left`, `has-left-l`, `has-right`, `has-exit`).
  - The 13.7 fold and the 13.10 camera padding live in page code. This prototype measures the slot rects itself.
- **Suggestion:** add a `MapSlots` component that owns the classes, the fold, Esc / outside click below 1100, and a `visibleRect()` for camera padding.


## Open questions handed to the pattern team (Dec 16)

These are about how the pattern behaves or what it builds for launch, so the pattern team decides them. Each has the design system team's suggested answer as a starting point. If an answer needs a colour, token or component look to change, raise it as a proposal.

- **CM-U1 · One cluster pin (the dot with a count), or also the Figma square pin for scenarios and investments?** Suggested: The dot with a count only; revisit when Explore shows investments on the map.
- **CM-U4 · Which of the six small Figma map parts to build for launch: a second count badge on the dot pin, the risk readout, the live readout, the layer card, the lasso handle dot, the hierarchy slider?** Suggested: The readouts and the layer card now; the rest after launch.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · map (demo/patterns/map/index.html) · 2026-12-15
Ready to share: not yet (5 to fix)

1 Tokens         1 to fix · 4 layout sizes (fine)
2 Components     0 to fix · 8 gaps in the design system
3 Accessibility  2 to fix (axe on 5 screens/states + 3 open states, Dark and Light + hand check)
4 Content        2 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#map`, `#preview`, `#map~loading`, `#map~data-error`, `#map~map-error`. Open states checked: a cluster then a pin selected (details panel + selected bar), the Layers popover, Studies → "Wildfire exposure" study with the horizon. axe-core 4.10 (the repo's own copy), wcag2a / 2aa / 21a / 21aa / 22aa, over http, `?theme=dark` and `?theme=light`.

### To fix
- 1 · line 25 · `.filter-at` positions the FilterPanel with `var(--slot-l)`, a kit-internal variable that isn't in tokens.txt (`--slot-inset` is at least named in rule 13.3) → don't rely on internal slot variables. Where the filter panel sits on a map is not in rule 13 (see gaps).
- 3 · line 329 · Select area and Lasso work by pointer drag only (`aria-hidden` draw layer). Single assets and whole groups can be reached through the hierarchy, but picking a set of assets by area has no keyboard route → WCAG 2.1.1 (the rectangle isn't a path-dependent gesture, so the exception doesn't apply). Fix: a keyboard alternative (for example multi-select in the hierarchy or search results), and say so in the rule (P-11).
- 3 · lines 287–288 · the four MapPinDots in the Layers map key render as toggle buttons (`aria-pressed`, tab stops, "High risk, toggle button") that do nothing → pass `tabIndex={-1}` and `aria-hidden="true"` (rest props) so the key reads only as text. The kit has no static MapPinDot (gap below).
- 4 · line 63 · study "Ageing poles" → "Aging poles" (US spelling, rule 8.9)
- 4 · line 59 · layer "Outages (last 30 days)" → "Outages, last 30 days" (rule 8.40: parentheses only for units, codes, short IDs, shortcuts)

### Layout sizes (fine)
- `max-width: 1099px` breakpoint (lines 109, 119): matches `--layout-bp-map-overlay` (1100); media queries can't take `var()`.
- Sample map geometry (group centres, pin offsets 64 / 78), zoom limits, camera padding numbers 120 / 200 (line 134).
- `inlineSize: 'auto'` on the folded study slot (line 345).
- `IFS.Icon size={16}` (line 281).

### Gaps in the design system (tell the DS team)
- Map tools · the lasso path and drawn area outline: both tools draw a dashed "Not in DS" box (P-1).
- MapPinDot · no issue badge on a cluster and no breakdown (P-2).
- Study · the horizon bar (rule 13.5): a kit Slider inside a "Not in DS" box (P-4).
- Layers · layer cards (card-layer-organism, rule 14.16) and the map data credit (P-5).
- Study panel · System confidence in the end slot (P-6).
- Map states · a "Loading assets…" chip: InlineLoading has no surface, so it's wrapped in a Card (line 270, P-8).
- Map slots · there's no `MapSlots` component; the page builds the state classes, the 13.7 fold and the 13.10 camera padding itself (P-13). The slot classes are documented (rule 13.1–13.2), so check.mjs's "kit class used by hand" hits are false alarms.
- Map header filter · no slot or anchor for the FilterPanel opened by the EntityHeader map filter button; the page pins it by hand (line 332). Closest: Popover with `trigger`, or a slot in rule 13.1.
- MapPinDot · no non-interactive variant for a map key (see To fix).

### Kit findings for the DS team (not prototype fixes)
- Light · MapPinDot L `danger` cluster count: dark text on red 4.03:1, needs 4.5:1 (axe color-contrast, serious, every Light screen with clusters; WCAG 1.4.3). Dark passes.
- EntityHeader `variant="map"` has no title, so map screens have no h1 (first heading is the panel h2 "Asset hierarchy"); on `#map~map-error` the only heading is RegionState's h3. A page title heading per screen is missing (rule: one page title).
- Focus order: the CanvasBackground (and its pins) comes first in the DOM, before the map tools and the start panel that sit visually top-start. Tab order runs pins → tools → panel (WCAG 2.4.3 worth a look in the slot layout).

### Today's kit changes
- FtaButton is used with defaults (`indicator={false}`, no `stroke`), so the orb shows without its circle as decided. No comment field or CooperChip override. Nothing to report.

### Hand checks (by reading the code)
- Names: every pin and cluster has a name that includes the risk and count; tool buttons are kit MapToolButtons with labels; no unnamed focusables.
- Colour alone: risk is in words in the tree ("· high"), the selected bar counts, the facts and the tables.
- Esc closes the newest surface first (lines 150–159); selection is announced with `IFS.announce`.
- Map states follow rule 13.12 (warning strip, RegionState for a dead map with "Last synced …", no-results inside the panel).
- One primary per container: "Create idea" in the selected bar only.
- Static check: "Oak Lane feeder", "Asset risk scores, Dec 2026", "Ask Cooper about this" Title Case hits are names (fine).


### PROBLEMS.md notes
- P-11 says the area tool's missing keyboard route is a gap; it is a WCAG 2.1.1 failure for selecting a set of assets: listed under To fix.
- P-11 doesn't cover the Light cluster-count contrast (kit) or the map key's empty toggle buttons.

Fix the 5 items now?

## Part 1 of 4: the map frame and navigation (Flexy, Dec 18)

Map is built in four parts, one commit each, in one pull request: 1) the map frame and navigation, 2) selecting assets, 3) studies, 4) the map elsewhere (preview from Build, the card on Home). This is part 1.

Checked against the Explore handover's Navigation section (Floating bar, Zoom, Right-click / context menu, Hierarchy, Search, Direct map exploration, Select assets, Investment pin, and their dev notes) and the DS pages Map toolbar and Drawer. The kit and the rules win over the drawings; the handover decides behaviour.

### Built (Dec 18)

- **The left rail has the three buttons of the handover:** Assets (the hierarchy and list), Study library, and Study (the study that is open; disabled with "No study is open" when none is). One is active; each has a tooltip.
- **The Assets panel** is titled "Assets" with the number of assets, and switches between Tree view and List view (icon-only segmented control in the panel header).
- **Tree view:** a group shows the highest risk below it (handover: criticality inheritance); a row shows its risk as the kit's dot plus the words for screen readers, and low risk shows no dot (handover: colour only affected nodes). The words " · high" no longer sit in the visible label.
- **List view:** risk tabs All risk / High / Medium / Low with counts that add up to the rows; rows grouped by asset type with the count; types ordered by their highest risk, assets by risk (handover dev notes on the All tab and the risk tabs).
- **Cluster counts** are compact numbers (`IFS.format.number(n, { compact: true })`: "12k", handover pin logic on zoom out).
- Alloy check items: "Aging poles" (US spelling), "Outages, last 30 days" (no parentheses).

### Handover vs kit (kit wins, nothing to build)

- Risk words: the handover says High / Moderate / Low; the kit says high / medium / low (MapPinDot, decided Nov 24). Kept the kit's.
- The hierarchy panel can be dragged anywhere and resized from 320 to 624 (handover). Rule 13.1: fixed slots, one panel per side, panels don't move. Kept 13.1 (P-3, still open for the owner).
- Panel titles in capitals ("ASSETS 926"): sentence case (rule 2.9).

### Decisions (part 1, Dec 18)

- **P-14 · Right-click wheel → the kit's `CircularMenu`.** It opens where a two-finger tap on the trackpad lands (the `contextmenu` event, so right click, the menu key and Shift+F10 open it too; from the keyboard it opens in the middle of the map). Four actions: Reset north (top), Center region (start), Globe width (end), Copy coordinate (bottom, then a toast with the coordinate). Focus goes to the first action; arrows move, Enter runs, Esc or a click elsewhere closes. **Built.** Kit note: `CircularMenu`'s usage text says "around a point on a canvas node"; proposal: add "or where a two-finger tap lands on a map".
- **P-2 · Cluster issue badge: no badge.** The DS map pins (`map-pin-dot`: Danger, Warning, Elevated, Neutral, with a counter) have no badge either, so the cluster keeps the whole-dot colour of its worst risk. Backlog with the handover's breakdown on hover. Kit note: Figma's `map-pin-dot` has an **Elevated** status the kit doesn't.
- **P-3 · Panels stay fixed** in their slots (rule 13.1). The handover's drag and resize (320–624) is superseded.
- **Risk words: the design's High / Moderate / Low.** Changed in the prototype (tabs, details, screen-reader words). Kit note: `MapPinDot` status names stay danger / warning / neutral; only the words people see change. Proposal: rule 9.24 and the pins line in the rules say "moderate".
- **P-15 · Group names on the map:** come from the map library, styled with tokens (as P-1 b). Not drawn in the prototype.
- **P-16 · Role-based context:** later (Backlog).
- **One pull request** grows by parts.
- **No Cooper prompts on the map.** The prompt chips beside the Cooper button are removed; the button stays, and the prompts show inside the Cooper chat. **Built.**

### Kit findings (Dec 18)

- **P-17 · Search suggestions in the map header are see-through.** `EntityHeader variant="map"` puts the suggestions popover inside the header, which has its own `backdrop-filter`; a blur inside a blur only sees the header, so the Assets panel text shows through. Fixed here with the solid surface (`--color-surface-elevation-1-solid`, pattern CSS). Proposal: render the popover outside the header (a portal), so it gets real map glass.

- **NavBar user menu name.** The avatar button is named "Alex Rivera (AR), user menu"; axe still flags label-content-name-mismatch (the visible text "AR" sits in parentheses after the name). Suggestion: "AR, Alex Rivera: user menu" (initials first). Same on every pattern with `NavBar user`.

### Checks (part 1)

- axe (WCAG 2.2 A + AA) on `#map` with the tree, the list and the High tab: only the NavBar user menu finding above.
- Flows: Tree view and List view; risk tabs filter the list and the counts match; the Study rail button is disabled until a study is open.

## Part 2 of 4: Free Explore (Flexy, Dec 18)

Checked against the Explore handover's Free Explore section (Entry points to asset details, Single asset details, Group (container) details and their dev notes).

### Built

- **Entry points.** A hierarchy row selects it and opens its details; the map flies to it. A search result opens it, and the arrows page through all results. Lasso or area: the selected bar shows where the selection sits, "Selected N", the high-risk count, **View details** and **Study area**; View details shows a fully selected group as the group, and each asset of a partly selected group on its own, one at a time with the arrows (`Pager`). A cluster zooms to its members and opens the group's details **without selecting** them; a pin opens its asset's details.
- **Selected bar.** **Create idea** is gone; **Study area** opens the study for the selected assets (navigation, not a toggle). View details hides once the details are open.
- **Details panel** (end slot, wide: `--layout-region-panel-l`). Header: the name and its ID, Evidence chain, collapse, close; Back on a member's panel. Tabs **Details / Documentation / History** with counts.
  - **Details:** the aspect list on the start side (driven by the asset type: General, then the type's aspects; Images opens the lightbox), scrolling apart from the content; it can be hidden, and whether it shows is remembered per user. General: **Risk and condition** (`StatCard`s: risk score as a whole number with its band, "758 · High"; condition; age; failure likelihood), **Lifecycle** (status, in service, condition forecast `LineChart` with the failure line), **Identity** (`DetailList`). Each section collapses, remembered per user.
  - **Documentation:** records (`DocumentRow`) and field photos; **History:** what happened in the field (`Timeline`: inspections, condition readings, work orders; no versions). Both have empty states.
- **Group (container) details.** The same panel: risk score, at-risk assets "2/8", condition, failure likelihood; the list is General plus the members. Picking a member shows its summary with **View details**, which opens the member's panel over the group's with Back; Back returns with the member still picked. Its Documentation and History list the group's and its members' records, each naming its asset.
- **Breadcrumb** in the map header: the parent of what the panel shows ("‹ Hillcrest substation" on an asset, "‹ Distribution network" on a group, none at the top). Clicking it opens the parent's panel with the level you came from picked.
- **Evidence chain** (`EvidenceChainDrawer`) docks beside the details; opening it folds the details to their rail, expanding them again shows both side by side; closing it brings the details back.
- **Lightbox.** Header with the file name, footer with the asset, date, author, "2 of 4", Expand and Download; arrows and ← → wrap; ✕, Esc or the backdrop close it and the panel is as it was.

### Handover vs kit (kit wins, nothing to build)

- Section titles in capitals ("RISK & CONDITION", "ASSET HIERARCHY"): sentence case (rule 2.9).
- Risk score drawn as "32M" in the frames: a plain whole number, never abbreviated (the handover's own number note).
- The details panel width as a per-user preference: panels are fixed in their slots (P-3, owner Dec 18).
- Cooper analysing a lasso selection, then clearing it (handover): the Cooper part (part 4).

### Kit findings (part 2)

- **P-18 · Map header has no place before the search.** The handover's breadcrumb sits before the search; `EntityHeader variant="map"` only takes children after the filter, so the crumb sits there. Proposal: a `back` / `breadcrumb` slot at the start.
- **P-19 · No collapsible section part.** The details sections fold; built from a heading button with `aria-expanded` (pattern CSS, tokens). Proposal: a `Disclosure` / section header part.
- **P-20 · The end slot has one width (380).** The details need the large panel width; pattern CSS widens it with `--layout-region-panel-l`. Proposal: `.has-right-l`, like `.has-left-l`.
- **P-21 · `Panel` can't both collapse and close.** With `onClose` it never collapses; the details need both, so ✕ sits in `actions` (before the Evidence button). Proposal: let `onClose` and `collapsible` work together, ✕ last.
- **P-22 · No lightbox.** Built from `Modal size="l"` with a "Not in DS" stage; Expand widens it. Proposal: a lightbox part (stage, arrows, position, download, expand, document paging).
- **P-23 · Evidence chain docked on the map.** `EvidenceChainDrawer floating={false}` sits in the end slot beside the details. Rule for the map says the drawer floats top-end; the handover docks it. Proposal: say "docked beside the details on Free Explore" in the Evidence rule.

### Checks (part 2)

- axe (WCAG 2.2 A + AA), Dark and Light, 1440, 1024 and 700 wide, with an asset, a group, a member, the network, Evidence chain and the lightbox open: only the NavBar user menu finding (part 1).
- Flows: hierarchy → asset; group → member → View details → Back (member kept); breadcrumb up; Evidence open, details folded, close; area select → View details → arrows; lightbox ← → wrap, Esc.

## Part 3 of 4: Study (Flexy, Dec 18)

Checked against the Explore handover's Study section: tabs (Overview, Baseline, Individual lens, System confidence), Enter study, Hover on indicator risk, Include or exclude a lens, Remove, Rename, Add lens, Create idea, Change source, Horizon, Save study, Activity and history, Rename and Delete the study.

### Built

- **Entering a study.** **Study area** on the selected bar (from the hierarchy, a lasso or a search result) opens a new study for the selection; the Study library opens a saved one; the rail's Study reopens the open one.
- **Study panel** (start slot, large width): the study's name with its menu (**Activity, Rename, Delete**), where it sits and whether it has unsaved changes; Evidence chain, collapse, close. **Lenses | System confidence** switch.
- **Lenses.** The list: Overview, Base condition, then Custom with **+** and one row per lens with a switch to **include or exclude it from the aggregate** (an excluded lens stays in the list). The list can be hidden.
  - **Overview:** every included lens on the map; Risk and condition (risk score with band, value at stake, at-risk assets, threshold year, each against the base and with its change); Change summary; the contribution of each lens to the risk score against the tolerance; Trajectory (`LineChart`, lenses applied vs base condition, tolerance line); Assets with risk tabs, grouped by type.
  - **Base condition:** the base alone, on the map too.
  - **A lens:** that lens alone on the map; its name with ⋯ (**Rename** inline, **Remove** with Undo); its **source** (`Select` with each source's kind and resolution; Undo in the snackbar); Lens impact "2nd of 4 lenses"; the assets it moves show "low → moderate".
- **Add a lens:** Cooper's two questions (what kind of lens, with the similar-studies counts; which source), or describe another lens to Cooper.
- **System confidence:** the kit readiness parts (`ConfidenceGates`, `IssueKindSwitch`, `IssueNavigator`) with the study's questions; the panel narrows to the standard width, as in the frames.
- **Horizon bar** (bottom slot): Play / Pause, the year and the stop dot (a range `Slider`), "2036 → 2045". Play runs a year at a time to the stop dot; the map, tiles, summary and assets follow the year. Switching lenses off and then playing works.
- **Save.** Every change applies at once and is held as unsaved work; **Create idea ▾ → Save study** (`SplitButton` on the bar) closes it into a new version that names what changed ("Wildfire hazard lens added; Extreme heat lens excluded · risk score 376"). Save is never disabled.
- **Activity** (`ActivityPanel`) lists the unsaved changes and the versions; the study folds to its rail beside it (rule 13.7). **Delete** asks first, then the study goes from the library.
- **Selected bar badge:** counts at-risk assets (High and Moderate), red when any is High, amber otherwise, never 0, information only, with the tooltip "3 at-risk assets selected".
- **Create idea** hands over to Cooper (the Cooper pattern holds the conversation).

### Handover vs kit (kit wins, nothing to build)

- "Baseline" in the sticky notes, "Base condition" on screen: kept the screen's word.
- Section titles in capitals: sentence case (rule 2.9).
- **Heat map under the lenses (owner's designer, Dec 18): built.** Opening the study, Base condition or a lens paints a heat map over the study's area in the diverging data-viz tokens (low → high): Overview is every included lens, Base condition the assets alone, a lens its own hazard (a flood band, a heat gradient, hot spots…). It follows the horizon year, sits under the pins, and its key is in Layers (rule 13.9). The real layer comes from the map library (as P-1 b); this grid stands in for it.
- A toast for "Study saved": the result of your own action is a snackbar (rule 14.12; the 5-second toast note in the frames is for system messages).

- **Layout tidied (Dec 18):** the lens list is a fixed column with one-line names (no colour squares); tiles keep the figure on one line with the comparison under it.

### Kit findings (part 3)

- **P-24 · No stacked contribution bar.** The "Risk score = base + each lens, against the tolerance" bar is built from tokens (categorical colours, `LegendSwatch` rows); a caption marks it "Not in DS". Proposal: a single-row stacked bar with a reference marker (a `BarChart` variant).
- **P-25 · Add a lens in Cooper's window.** The handover asks in Cooper's own window; `CooperChat` takes canned answers but not a two-step choice that changes the page. Built in the study's content area with `PromptButton`s. Proposal: CooperChat choice cards that call back into the page.
- **P-26 · Readiness inside a panel.** `ReadinessPanel` is a panel itself; the study needs it as a tab, so its parts are used directly. Proposal: `ReadinessPanel` `bare` (no panel frame).

### Decided (Dec 18, owner's designer)

- The details panel stays at the large panel width (600, `--layout-region-panel-l`), not the frames' 536.
- A pin opens its details without selecting it.
- An empty Study library opens on its empty state; the rail button is never disabled.

### Kit finding: the demo page (Dec 18)

- **P-30 · `demo/index.html` still shows the old map rail and wording.** It is built from the kit's own code (`src/`), which this work doesn't change. Proposal for the owner: in the kit's Explore demo, the rail is Assets (`asset-structure`), Study library (`system-library`), a divider (`MapToolDivider`), Study (`system-book`); no side nav on the map; panels in map slots; only the Cooper button (no prompt chips); risk words High / Moderate / Low; "Study library", not "Studies" or "Study areas".

### Open questions for the owner (part 3)

- **P-27 · Study with nothing open.** The rail note (part 1) says Study is disabled when no study is open; the Study note says the first time ever it opens an empty panel with a bar "start selecting", and after that the last study. Built: the rail's rule. Which one wins?

### Checks (part 3)

- axe (WCAG 2.2 A + AA), Dark and Light: overview, a lens, add a lens, System confidence, Activity, a new study, the delete dialog: no findings.
- Flows: library → study; overview → lens → source change → Undo; exclude a lens; add a lens (kind, source); Base condition; System confidence; play the horizon and pause; Save; Activity; Rename; Delete.

## Part 3b: Study library (Flexy, Dec 18)

Checked against the Explore handover's Studies Library section: From Study library (start, open library, study opened, edited, saved, saved to library), From asset selection (study doesn't exist / exists), From lens (selected 5, study exists or not), and the notes on saving, naming, the library, risk chips and Cooper's study match.

### Built

- **Study library** (rail → Study library): "Studies" with the count; each row is the name, the number of assets and how long ago it was saved, newest first. The library holds the person's own studies only, so no owner is shown. Hover or focus a row for **Rename** (inline: Enter keeps, Esc restores, the snackbar has Undo) and **Remove** (asks first: "Remove “Aging poles” study?", then the snackbar has Undo). The open study's row is highlighted. Empty state when there are none.
- **New study from a selection:** **Study area** opens it at once, named from the selection ("Riverside district exploration", or the asset's name). It joins the library when it is first saved, at the top.
- **Save** (Create idea ▾ Save study) doesn't navigate: you stay in the study, the panel keeps its state, a confirmation says "Riverside district exploration is saved". Saving again updates the same study and adds a version; a second row is never made. A renamed study keeps its name through later saves.
- **The study's menu** offers Activity, Rename and **Remove** (the same confirmation and Undo as the library).
- **Cooper's study match:** when a selection (or the search results) overlaps saved studies, Cooper says "An existing study covers 8 of 8 of these assets" (or "3 existing studies cover some of these assets", listed by coverage), each with its name, coverage, where it sits and when it was saved, and **Open study**. Dismissed per selection; hidden while a panel or Cooper is open on the end side.
- **Search results** (one population): "12 assets match “…”"; the risk chips split the same set (All risk has no count, the chips add up to the total); the rows are grouped by type and the group counts recount with the chip; **Select N results** selects them, so the bar offers View details and Study area. "Show me all assets older than 40 years" works as a query.

### Handover vs kit (kit wins)

- Title "STUDIES 108" in capitals: sentence case, with a `Counter`.
- "A toast confirms the save": the result of the person's own action is a snackbar (rule 14.12).
- Remove's dialog title keeps the study name in quotes, sentence case.

### Kit findings (part 3b)

- **P-28 · Cooper's study match.** The handover shows it in Cooper's window; `CooperChat` has no message with record cards and an action. Built as a Cooper card in the end corner (`Card` + `Button`). Proposal: a Cooper message type "matching records" with an action per record.
- **P-29 · Library row actions on hover.** Rename and Remove show on hover and focus (they are also reachable by Tab); there is no kit list row with hover actions outside `DataTable` / `DocumentRow`. Built from tokens. Proposal: a list row part with trailing actions.

### Checks (part 3b)

- axe (WCAG 2.2 A + AA), Dark and Light: the library, the remove dialog, the Cooper match, the search results: no findings.
- Flows: rename in the library (Enter) and Undo; remove, confirm, Undo; group selection → Cooper match → Open study; Study area → auto name → Save → top of the library; search "older than 40 years" → chips → Select results.

### Rail (owner's designer, Dec 18)

- The rail is **Assets** (`asset-structure`), **Study library** (`system-library`; with nothing saved it opens on its empty state, owner's designer Dec 18), a divider, then **Study** (`system-book`): the open study's lenses, which the app calls Study. Was Assets / Study library / Study with tree, lens and book icons and no divider.

## Map tools: Layers, Map display, Lasso and Select area (Flexy, Dec 18)

Checked against the Explore handover's Layers section (Map display: style, 2D / 3D, place labels, administrative boundaries, parcels, 3D buildings, relief and trees; Map layers: layer groups) and Draw / zone selection (lasso and box tools).

### Built

- **Layer groups** (Layers tool): Signal layers and Surface layers; each group with the number of layers it holds (never changes), a status line ("All layers on", "1/5 layers on", "0/1 layer on") and a switch. The switch turns every layer on or off and stays on while any layer is on; switching off and on again turns them all on. The row opens the group's layers beside it, whatever the group holds (a group of one too). Each layer: name, description, switch, and its own **opacity** (`Slider`, 0–100%; 0% is still on, and a layer switched off and on keeps its opacity). Closing the panel hides the controls, not the layers. The map key sits under the groups (rule 13.9). Here *Assets › Asset pins* shows or hides the pins and its opacity applies to them, and *Environmental › Flood zones* draws a flood band; the rest stand for the client's services.
- **Map display** (Map settings tool): **3D / 2D**; **map style** Standard, Satellite, Street (radio cards; the container's `data-base-map` follows: dark, imagery, light, so the map glass follows the base map); switches with descriptions for 3D buildings, 3D relief, 3D trees (disabled in 2D, "Switch to 3D to show it"), Location labels (group names on the map), Administrative boundaries (dashed outlines), Parcels & ownership.
- **Lasso:** "Start selecting" on the bar while the tool is on; the free-form path draws as you drag, and assets inside light up as you go ("3 assets inside"). On release the path goes, the area stays highlighted as a smooth shape with **edit points**: drag a point to reshape (the selection follows), and the **+** between two points adds one. "Analyzing selected area…", then the selected bar.
- **Select area (box):** the same with a rectangle and its four corner points.
- Only one panel per side: opening Layers or Map display closes the start panel, and the other way round (rule 13.1).

### Handover vs kit

- Titles in capitals ("LAYER GROUPS", "MAP DISPLAY", "OPACITY"): sentence case.
- The opacity popover over the map: the opacity slider opens under its layer, in the panel, so it never covers the map or another panel.
- Time-driven layers moving with the timeline: the layer list doesn't mark them; which layers are time-driven comes from the data (handover).

### Kit findings

- **P-31 · No layer-group part.** `card-layer-organism` (rule 14.16) is still not coded; the groups, status lines and the layer column are built from `Switch`, `Counter`, `Slider` and tokens. Proposal: code the layer card and a two-column layer panel.
- **P-32 · No map-draw overlay.** P-1 a/b stands: the lasso path, the area and its edit points are an SVG in map space built here with tokens (`--color-background-info-soft`, `--color-border-accent-blue`). The map library will draw the real ones; the kit needs a token spec for path, fill and points.
- **P-33 · The popover slot is one width.** The layer panel with its open group needs about 46rem; pattern CSS widens `.ifs-slot-popover`. Proposal: a wide popover slot.

### Checks

- axe (WCAG 2.2 A + AA), Dark and Light: Layer groups, an open group with opacity, Map display, a drawn selection: no new findings.
- Flows: group switch off (pins go, "0/5 layers on") and on ("All layers on"); open a group, change an opacity; Street and Satellite styles; 2D disables the 3D switches; lasso → live count → release → Analyzing → selected; drag an edit point; add a point.

## Trace report on the map (Flexy, Dec 18)

Checked against the Explore handover's Trace report section (panel behaviour with few and many panels, types, apply a solution, add my answer).

### Built

- The kit's **`ReadinessPanel variant="change"`** (Trace report and System confidence were folded into it, WF-P1, owner Dec 17), in the AppShell's docked panel: **the end edge at full height**, beside the map slots, so it never overlaps a floating panel and the map narrows. The map fits the network again when it docks.
- **No close.** It collapses to its rail and expands again; collapsing is remembered per user. It is on screen because the map has open items; once every item is resolved it leaves by itself, and the snackbar's **Reopen** brings it back (an item reopened). `~notrace` in the address starts without it.
- Blocking (3) and Warnings (2), the navigator (position, % resolved, arrows) in the detail view, the list view from **All** (no navigator row there; a row opens its item), solutions with Cooper's recommendation, **Add my answer**, Okay on warnings: all from the kit.
- Works together with the details panel (asset or group), the Assets panel and Cooper.

### Handover vs kit

- Title "TRACE REPORT": the kit names the panel by its entity, "Asset readiness" (WF-P1, owner Dec 17: "Asset readiness" on a map). Tabs "Open questions / Warnings" are the kit's "Blocking / Warnings".
- The handover's floating-panel rules (auto-collapse on zoom, stacking, moving panels) don't apply to it, and panels stay fixed anyway (P-3, Dec 18).

### Checks

- axe (WCAG 2.2 A + AA): the trace report open, its list view, with the details panel beside it: no new findings.
