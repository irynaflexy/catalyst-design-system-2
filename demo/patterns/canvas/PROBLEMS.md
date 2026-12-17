Pattern team: please add the Figma links for Canvas (to your own notes, never the repo); only three handover pages were available for this head start.

# Canvas: problems and open points

- **Pattern:** Canvas (9. Canvas in the scope). Node map, capital flow (Sankey) and investment schedule (Gantt).
- **Size:** whole screen
- **Screens:** `#framework` (Value: framework map), `#build` (Build: editing with the Add nodes panel), `#flow` (Value: capital flow, Sankey + table), `#schedule` (Plan: cost and schedule, TimelineChart + table), `#new` (empty framework). Add `~light` for Light, or User settings in the initials menu.
- **Open:** serve the kit folder over http (e.g. `python3 -m http.server` in the repo root) and open `demo/patterns/canvas/index.html#framework`.
- **Built:** CanvasBackground (pan, zoom, fit), CanvasColumns, NodeCard (all types, skeleton loading, select, multi-select with checkboxes, rename, delete with Undo, expand/collapse sub-nodes, isolate path, Cooper ring, keyboard move), CanvasConnector (highlighted on the focus path), FloatingBar for the selection, ValueMapButton, ToolGroup zoom, SidebarNodeCard drag or Enter to add, DropZone, AddNodeButton, LiveCursors, CommentPin, Sankey with a table view, TimelineChart with phase menu, change-dates and add-phase modals.

## Known fails (accessibility)

P-1 · CanvasConnector · Connectors are under 3:1 contrast against the canvas in both themes. · WCAG 1.4.11: the links carry meaning (what feeds what). · a) raise the connector colour to a 3:1 role; b) keep thin lines but add the links in text (each node's summary lists "feeds X"). · a, and b for screen readers.

P-2 · NodeCard type subnode · Sub-node targets are under 24 px in places (the hover actions and the grip on a sub-node row). · WCAG 2.5.8 target size. · a) make the sub-node row 40 tall with 24 px actions; b) move actions into the FloatingBar only. · a.

## Behaviour the kit lacks or that differs from the handovers

P-3 · CanvasColumns · The column strip splits the content width equally and does not follow pan or zoom; with a push panel open the strip stays full width while the canvas narrows. The prototype measures the strip and lays columns out to match at zoom 1 only. · Users zoom or pan and the headings no longer sit over their nodes. · a) CanvasColumns takes `view` and offsets/scales with the canvas; b) columns live inside the world. · a.

P-4 · NodeCard keyboard move · Keyboard move steps by 24 px; columns are ~250+ wide, so it never reaches another column and does not snap to rows. The prototype treats a move as a reorder inside the column and says "stays in its column" for sideways moves. · Keyboard and pointer moves end in different places. · a) move by slot (row / column), not by px; b) keep px but snap on drop. · a. Open: may a node change column at all? (A value model in Measures makes no sense; columns are types.)

P-5 · Canvas focus order · Every node is its own Tab stop (24+ stops before the tools). The prototype adds arrow keys between nodes, but the kit has no roving tabindex for the canvas. · Keyboard users tab through the whole map. · a) one Tab stop for the canvas, arrows inside (roving tabindex) in the kit; b) skip link to the tools. · a.

P-6 · TimelineChart · No milestones, no cost per period under the bars, no totals row with cumulative cost, no Year / Quarter / Month scale, no warning markers on gaps. The handover shows all of these; shown as Not in DS. · The schedule can't show cost, which is the point of the Plan view. · Add `milestones`, `costs` per slot, a `totals` row and `scale` to TimelineChart. · Add in this order: costs + totals, scale, milestones.

P-7 · TimelineChart · Every phase's "More actions" and "Add task" buttons share the same name, and they are only visible on hover (visibility hidden, so they can't be reached by Tab at all). · WCAG 2.4.6 / 2.1.1: keyboard users can't change or delete a phase in Gantt view; the prototype's Table view is the keyboard path. · Name them "More actions for {phase}" and show them on focus-within. · Both.

P-8 · Gantt editing · The handover shows bulk actions (adjust by %, shift dates, distribute, set to), copy and paste, a formula row and editing with Cooper. Scope says editing is form-first; the prototype edits through a modal with a DatePicker range. · Open: which of the bulk actions are Now? · Confirm with the scope owner.

P-9 · Sankey · The handover has Accumulated vs Standard views, a "Compare to" select, hover/pressed states and a skeleton loading state. The kit Sankey has none of the view switch, compare, or loading. · The flow can't be compared across periods except by the fixed two sources. · Add `loading` and a `mode` prop; Compare to is a page control (Select) above the chart. · Add loading first.

P-10 · Sankey node labels · In the source column the labels ("FY26 framework") run into the first link band at 1440 wide. · Readability. · Kit fix: keep source labels inside the bar or above it. · Kit fix.

P-11 · Empty canvas · `#new` puts a RegionState (first run) in the centre of the canvas overlay. Rule 13.12 forbids overlays on a working map; it says nothing about canvases. · Open: is a centred first-run state allowed on an empty canvas? · Allow it while the canvas is empty; remove on the first node.

P-12 · Formula builder · The value model hover action "Open formula" has nowhere to go (not in DS); the prototype shows a toast. · Open: is it Now? · Confirm scope.

## Smaller notes

P-13 · Narrow widths (~600) · Columns keep a 220 minimum so the canvas is wider than the strip and starts panned; the strip's headings are cut ("Enterpri…"). · Small screens are out of scope for Build, but the header should not cut text. · Strip shows abbreviations under a width. · Kit decision.

P-14 · check.mjs · The check flags the map slot classes (`ifs-slots`, `ifs-slot-top`, `ifs-slot-tools-bottom`) as "kit class used by hand", but they are the kit's documented layout API (demo screens use them). · False alarm on every canvas prototype. · Allow-list the slot classes in check.mjs. · Allow-list.


## Open questions handed to the pattern team (Dec 16)

These are about how the pattern behaves or what it builds for launch, so the pattern team decides them. Each has the design system team's suggested answer as a starting point. If an answer needs a colour, token or component look to change, raise it as a proposal.

- **TL-E · How does someone change a phase's dates on the timeline?** Suggested: A form for now (works with the keyboard and screen readers); dragging later, once the design draws its states.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · canvas (demo/patterns/canvas/index.html) · 2026-12-15
Ready to share: not yet (8 to fix)

1 Tokens         1 to fix · 6 layout sizes (fine)
2 Components     3 to fix · 2 gaps in the design system
3 Accessibility  1 to fix (axe on 5 screens, Dark and Light + hand check)
4 Content        3 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#framework`, `#flow`, `#build`, `#schedule`, `#new`, each in Dark and Light (`~dark` / `~light`). Keyboard: arrow-key move between nodes tried on `#framework` (works); no full Tab walk (not asked for this one; PROBLEMS.md P-5 / P-7 already cover the canvas and Gantt focus problems).

### To fix
- 1 · lines 328, 330, 340, 342, 345, 358, 524, 525 · canvas positions use physical `left` / `top` without the `/* ltr: reason */` comment → keep them physical (canvas coordinates must not mirror) and add the comment, as rule 11.4 asks (line 93 says "layout geometry" but not `ltr:`)
- 2 · lines 147, 403 · Indicator `type="gray"` → `neutral` (rule 1.1: hue words are only aliases)
- 2 · line 463 · "Refining" shown with `info`. Blue is info only (rule 1.1); Refining is also the stage in StageProgress (rule 2.10). Documents uses `purple` (accent) for the same status: decide one status word for Refining across patterns (probably `neutral`), or ask the DS team
- 2 · lines 407, 465 · `CollaboratorsButton` and `CommentButton` on `#flow` and `#schedule` have no `onClick`: they are tab stops that do nothing → give them the same toast as on `#framework` (lines 279–280)
- 3 · lines 450–453 · Add / change phase: a missing date range is reported only in a toast ("Pick a start and an end date"), and validation stops at the first problem → show every error at its field on submit (`DatePicker error="Enter a start and end date"`) and focus the first invalid field (rule 14.4, rule 14.21; WCAG 3.3.1)
- 4 · lines 380–385, 435–439, 481–483 · money typed as strings ("$412M", "$1.2B", cost "$2.3M") and a Table column `type: 'number'` filled with those strings → numbers formatted at render (rule 8.32); missing cost "—" typed by hand (lines 422, 455) → `IFS.format.empty()` (rule 8.25)
- 4 · line 417 · toast "Fitted to the view" on Fit → drop it: the screen already shows the result (rule 8.20)
- 4 · line 355 · toast "The formula builder is not in the DS (rule 14.16)" → "isn’t" (rule 8.4), and keep internal rule numbers out of on-screen text (rule 8.34) or move the note to PROBLEMS.md

### Layout sizes (fine)
- Canvas world geometry `NW = 200, NH = 64, SH = 40, GAP = 24, SGAP = 8, TOP = 32` (commented as layout geometry)
- Offsets on the canvas: `+ 8`, `88 : 8` (drop zone / add button under a column), pin `- 12`, Cooper chip `+ 6`
- Column width `Math.max(220, …)` and default 280
- Sankey height `Math.max(320, el.clientHeight - 120)`, default 480
- `minZoom={0.4} maxZoom={1.6}`
- `.ifs-slots`, `.ifs-slot-top`, `.ifs-slot-tools-bottom` are the kit's documented slot API (rules 13.1–13.2); check.mjs flags them as "kit class used by hand": false alarm (P-14)

### Gaps in the design system (tell the DS team)
- `#schedule` · TimelineChart has no milestones, no cost per period, no totals row and no Year / Quarter / Month scale (P-6). Shown correctly as a dashed "Not in DS" box.
- Value model hover action "Open formula": the formula builder is not in the DS (rule 14.16, P-12); the prototype shows a toast.

### Kit findings for the DS team (not prototype fixes)
- LiveCursors (`#framework`, `#build`): `aria-label` on a `div` with no role (axe aria-prohibited-attr, serious, both themes; WCAG 4.1.2).
- CommentPin (`#framework`): the accessible name ("Comment by Jamie Tan on Cost of failure model", passed as `label` as api.md says) doesn't contain the pin's visible text (axe label-content-name-mismatch, serious, both themes; WCAG 2.5.3). Same kind of finding as CollaborationBadge on table.
- Light · LiveCursors name pills: dark text on the user colour, 3.42:1 (`--u10`, blue) and 1.09:1 (`--u9`, dark red); needs 4.5:1 (axe color-contrast, serious; WCAG 1.4.3). The prototype only passes `avatar: { type }`.
- Light · `#flow` · Sankey source bar label on the `violet` source 3.25:1 (axe color-contrast, serious). Same as activity `#compare-fy27`.
- Already in PROBLEMS.md and still true: connectors under 3:1 (P-1), sub-node targets under 24 (P-2), every node its own Tab stop (P-5), Gantt row buttons hidden from Tab and sharing one name (P-7).

### Hand checks (by reading the code)
- Keyboard: arrow keys move focus between nodes (up / down in a column, start / end along the links, RTL-aware); tried on `#framework`, focus moved from Reliability to Outage risk model with a visible ring. NodeCard keyboard move reorders within the column. SidebarNodeCard has Add (Enter) as the keyboard path for drag. The Table view is the keyboard path for the Gantt (P-7).
- Phase ⋯ menu and the Add phase modal are kit components; Esc closes the modal.
- Colour alone: the Gantt's behind-schedule phase has the "6 weeks behind" badge and a warning notification with text.
- Headings: `h2` per screen under the page h1; Add nodes panel groups use `h3` (styled label): fine.
- Static check: the "!" and Title Case hits on line 265 are code; "Draft with Cooper", "Add to Enterprise goals" contain names (Cooper, a column name): fine; "colour name green" on line 379 is the Sankey `color` prop value (false alarm).
- Undo toasts use `primaryAction` without the `arrow-back-up` icon, while the other prototypes use `secondaryAction` + icon (api.md allows both; align for consistency).


### PROBLEMS.md notes
- P-1, P-2, P-5, P-7 still stand. Add the four axe findings above (kit) to "Known fails".
- P-14 (check.mjs false alarm on slot classes) still stands.

Fix the 8 items now?

### Applied Dec 16 (kit 2.1.1)
- F-28: the EntityHeader title ▾ is a `titleMenu` (Activity, Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).

## Decided (the pattern team, Dec 17)

Checked against the framework map flows and the DS canvas header, canvas background and node card. The kit and the rules win over the drawings; the flows decide behaviour. Component changes are on hold, so anything that needs one is listed under Skipped.

- **Level overview (from the flows).** The Value map opens as the level overview: one node per column with its count (`NodeCard` with `counter`, type of the column), and a column with one node shows that node (the framework). Selecting a level node, or its Expand hover action, opens the column. Expand all opens every column and every sub-node; Collapse all goes back to the overview. Build opens with every column open (editing). Difference from the drawings: the flows keep the level node as a hub beside its children; columns hold one node type each here, so the column's nodes take the level node's place, and one column closes again only with Collapse all (P-15).
- **Hover and focus show the path (from the flows).** The node under the pointer, or with keyboard focus, highlights its path (connectors `highlighted`) and dims the rest (`outOfFocus`); with nothing hovered, the selected node's path stays lit. Focus does what hover does, so keyboard users get the same view.
- **Isolate path hides the rest (from the flows "path hover / isolated / restored").** Isolate path (the menu under the node, or the details panel) shows only the path, with the sub-objectives of every node on it, and the camera pulls back so the whole path fits the screen on one row, the strip showing every column. "Exit isolation" (secondary button, `.ifs-slot-exit`, with `.has-exit`) puts the map back as it was, open columns and camera included, and focus back on the node. The FloatingBar is kept for checked nodes only.
- **Selecting a node opens its details (from the flows).** One node selected opens the details `Panel` (push, the right slot): type and caption, a description, Isolate path, Rename and Delete, then Sub-objectives, Comes from and Feeds as buttons that select that node. The panel's evidence button opens `EvidenceChainDrawer`. One right panel at a time: in Build the details panel takes the Add nodes panel's place and gives it back on close.
- **Recommendation in the header (from the DS canvas header).** `CooperChip` "1 recommendation" is first in the header actions, as drawn. It opens Value models, selects Asset health model and announces the suggestion; the chip under the node stays as the in-context marker. Accepting or declining is the Cooper pattern.
- **Node colours.** The flows draw goals magenta, the framework red-brown, objectives blue, models violet, measures green. The kit's order (framework violet, goal indigo, objective azure, measure teal, model terracotta) was decided by the owner on Dec 16 (components.md, Node colours) and is kept.
- **Hover menus by node type (from the flows, user review Dec 17).** Level node: Expand. Strategic objectives and measures: Isolate path. Value models: Isolate path and Open formula. Enterprise goals, the framework and sub-objectives: no menu, hover only lights the path. Sub-objectives show whenever their column is open (the flows have no expand on a single objective), so objectives no longer carry a count.
- **Column names** are in sentence case (rule 2.9), not capitals as drawn.
- **P-4.** A node never changes column (columns are types; the flows never move one across). Pointer and keyboard moves reorder inside the column; a sideways move says "stays in Value models". Moving by slot instead of px needs a kit change (Skipped).
- **P-8 and TL-E.** Now: add a phase, change its dates with a form (`DatePicker` range), delete with Undo. Bulk actions, copy and paste, the formula row, editing with Cooper and dragging bars stay Backlog, as the scope says (form first).
- **P-11.** The first-run state stays centred on an empty canvas and goes away with the first node (already so in `#new`).
- **P-12.** "Open formula" stays in the value model's hover menu (it is in the flows) and says the formula builder isn't part of this prototype. The formula builder isn't in the pattern scope: a question for the scope owner, not built.

- **P-3 and the camera (from the flows; user review Dec 17).** The canvas moves as the flows show it: the column strip follows pan and zoom (zoomed in, it shows only the columns on screen, each over its nodes; a column cut by the canvas edge keeps its name in the middle of the part you see, and the strip ends where the canvas ends when a panel is open), built from the kit's own slot (`CanvasColumns` with `CanvasColumn` children sized to the column's width on screen and moved by the pan; columns are a fixed 280 world px). Opening or closing columns and isolating a path fit the map to the screen, never past 100%. The recommendation zooms into its section (130%), a link in the details panel and the arrow keys bring the node into view. Build stays at 100% so drag handles keep their 24 px target (WCAG 2.5.8). Camera moves made by the screen glide (`--motion-duration-300`, `--motion-ease-standard`; dragging and wheel zoom stay direct), selecting a node centres it in the space next to the details panel when the panel opens (rule 13.10), and a fitted map is fitted again when a panel opens or closes, until someone moves it. The recommendation marker sits above the node's end corner so the node menu under the card never covers it. Review fixes, Dec 17: headings of slivers at the canvas edge pushed the others off their columns (now left out), a map fitted while a panel was closing stayed off centre. Kit suggestion stays: a `view` prop on `CanvasColumns` so screens don't size the columns themselves.

## Alloy fixes (Dec 17)

All 8 "to fix" items from the Dec 15 check:
- `/* ltr: canvas coordinates don't mirror */` on every physical `left` on the canvas (rule 11.4).
- Indicator `gray` → `neutral` (two places).
- Refining → `neutral`. One word for the stage status across patterns; blue stays for info (rule 1.1). Documents should follow.
- `CollaboratorsButton` and `CommentButton` on `#flow` and `#schedule` now do what they do on `#framework`.
- Add / change phase: every problem shows at its field on submit ("Enter a name for the phase", "Enter a start and end date") and focus goes to the first one (rule 14.21, WCAG 3.3.1).
- Money as numbers, formatted at render: Sankey values with `IFS.format.money`, model change with `IFS.format.change(…, 'percent')`, the Cost column as `type: 'currency'`; missing values `IFS.format.empty()` (rules 8.25, 8.32).
- No "Fitted to the view" toast.
- "isn’t", and no rule number on screen.
- Also: Undo toasts use `secondaryAction` with `arrow-back-up`, as in the other prototypes.

## Skipped (need a component or tool change, on hold)

P-1 connector contrast, P-2 sub-node targets, P-4 move by slot, P-5 roving tabindex, P-6 TimelineChart costs, totals, scale and milestones, P-7 phase buttons, P-9 Sankey loading and mode, P-10 Sankey source labels, P-13 narrow strip, P-14 check.mjs allow-list.

## Kit findings (Dec 17)

P-15 · Level overview · The flows show each column's level node as a hub with its nodes beside it, and Collapse on that hub. `NodeCard` and the column layout have no hub or "collapse this column". · Users can't close one column again without Collapse all. · a) a level-node kind of `NodeCard` with expand / collapse and a layout helper; b) keep replacing the level node. · b for now; a when Canvas is next in the kit.

P-16 · Details panel · The flows put Details and Evidence chain as two tabs inside the panel, with Rationale, Activity and Usage. The kit `Panel` has the evidence button, which opens `EvidenceChainDrawer` (Rationale and Peer benchmark). · Two ways to show the same thing. · Keep the kit: the evidence button and the drawer; Activity is its own pattern. · Kit as is; tell the design team.

P-17 · LiveCursors · Still `aria-label` on a `div` with no role (axe aria-prohibited-attr, serious; on `#framework` and `#build`, Dark and Light). Same as Dec 15.

P-18 · NodeCard hover menu placement · The flows open a node's hover menu under the card, lined up with its start (Figma "node-action", 5 px below the card, on every hover screen); the kit opens it beside the card, where it covers the link to the next column and is cut at the canvas edge. · The menu sits where the design doesn't put it. · A proposal branch (node menu below) (one line in canvas.css: `top: calc(100% + var(--space-100)); inset-inline-start: 0`). Until it is taken, the prototype places the menu the same way in its own layout CSS, and the hovered node is lifted so its menu stays above the next node. · Take the proposal.

P-19 · CanvasBackground · Focusing a node under the push panel scrolls the canvas element (`scrollLeft` 48), so nodes slide out from under the column strip. The prototype puts the scroll back on every scroll event; the kit's own pan then keeps the node in view. · Strip and nodes disagree. · `overflow: clip` on the canvas, or reset the scroll in the kit. · Kit fix.

P-20 · CanvasBackground props · `{...rest}` is spread after the canvas's own pointer handlers, so a screen that passes `onPointerDown` (the head start did, to clear the selection) silently turns off panning by drag. Fixed in the prototype (the click is listened to on the wrapper). · The canvas can't be dragged and nothing says why. · Chain the screen's handlers after the kit's, or spread `rest` first. · Kit fix.

P-21 · ToolGroup tooltip · In the vertical zoom group the "Zoom out" tooltip opens above its button and covers "Zoom in" (the tooltip takes the pointer so it can be hovered, WCAG 1.4.13), so moving up from − to + hits the tooltip instead of the button. · Zooming in right after zooming out needs a second try. · Open tooltips of a vertical ToolGroup to the side (inline-end), as the ValueMapButton's do. · Kit fix.

## Figma check (Dec 17)

Read: the DS canvas header, canvas background and node card component pages, and the framework map flows (Level overview; Enterprise goals, Strategic objectives, Value models, Measures and Value framework nodes; Base actions). Matches the kit and the prototype: column strip with ruler, dotted ground, Fit / Expand all / Collapse all, node card states (hover, select, Cooper, out of focus, edit, checkbox, loading, disabled, focus), hover actions (Isolate path; Isolate path and Open formula on value models), Cooper's context bar with prompts. The flows' Documents and Cooper steps (Base actions) belong to the Documents and Cooper patterns.

## Checks (Dec 17)

- `node tools/color-lint.mjs` and `node tools/check-direction.mjs`: clean.
- axe on `#framework`, `#build`, `#flow`, `#schedule`, `#new` in Dark and Light, `#framework@600` and `#schedule@375`: 0 issues except the LiveCursors kit finding (P-17). No sideways page scroll.
- Flows: drag to pan, wheel to scroll, Ctrl + wheel to zoom, the strip following; open a column from its level node; hover and focus light the path; select → details panel → Isolate path → Exit isolation (focus back on the node); recommendation chip; Build details with the evidence drawer; Add phase with both fields empty shows both errors and focuses Name; Table view shows Cost as money.

## Settled by the owner's decisions (Dec 17, applied after the merge)

- **P-15 · Settled (CV-P15 C refined).** Every column that folds (more than one node) has one toggle on its heading, in the same place: Expand while closed, Collapse while open, with the Expand all / Collapse all icons. Kit `CanvasColumn expanded` / `onExpandedChange`; the prototype passes them on `#framework` (not in Build, where every column stays open). The level node's own Expand and Collapse all / Expand all stay.
- **P-16 · Settled (CV-P16 B).** The kit's way stays: Details in the node panel, the evidence button opens `EvidenceChainDrawer` beside it. The flows' Details / Evidence tabs aren't used. The prototype already worked this way; no change.
- **P-18 · Settled (CV-P18).** The kit opens the node menu under the card, aligned to its start. The prototype's own CSS override is removed.
- **P-12 · Settled (SCOPE).** The formula builder is out of the design system for now (Catalyst-specific). "Open formula" is gone from the value model's hover menu (value models now have Isolate path only); one line in the guide page says so.
- **P-8 · Answered (SCOPE).** Gantt bulk edits, copy and paste and dragging bars are wanted; the pattern team adds them after Forms. The formula row goes with the formula builder (out). Left as is here.
- **Comments on the canvas · Built (CM-P12, SCOPE).** The comment button switches comment mode: on `#framework` `CanvasBackground commentMode` (comment cursor, click or Enter on a node places a pin, Esc leaves); on `#schedule` and `#flow` the page area is a `CommentLayer`, so comments act the same as on the canvas.
- **Toasts → snackbars (TOAST-P).** Results of the person's own action (deleted with Undo, added, stays in its column, dates changed, duplicated) are `IFS.snackbar`; notes about the prototype and Cooper's message stay toasts.
- **P-19, P-20, P-21 · Fixed in the kit** (overflow clip on the canvas, chained pointer handlers, vertical ToolGroup tooltips beside). The prototype's P-19 / P-20 workarounds still work and can go when the pattern team next touches the file.
