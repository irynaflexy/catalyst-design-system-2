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
