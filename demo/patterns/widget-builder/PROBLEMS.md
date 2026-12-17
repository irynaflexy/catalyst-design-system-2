# Widget builder — head-start problems

- **Pattern:** Widget builder (dashboards and reports built from widgets).
- **Size:** whole screen.
- **Screens covered:**
  - `#dashboard` (default): an investment overview with:
    - a metrics block;
    - a 3-column board in Draft;
    - the Widgets drawer (Add, or drag in);
    - the ⋮⋮ drag, and the ⋯ menu Move / Resize / Share / Remove with Undo;
    - resize handles;
    - Edit with Cooper;
    - one widget in the error state, then loading, then loaded.

    Publish makes the board read-only, with an info strip and "Create draft".
  - `#report`: a report with titled sections and a side nav that jumps to each section, in Draft and Published.
  - `#empty`: the empty board (RegionState first-run → Add widgets).
- **How to open:** serve the kit root, for example `python3 -m http.server`, and open `demo/patterns/widget-builder/index.html`. Theme: Settings (cog), or `?theme=light`.
- **Sample data:** made up.
- **Built from:** the kit rules and the gallery stories "Widget builder — Investment overview" and "Report widgets — resize, drag & drop rules". Figma was not needed.

## Problems

**P-1 · Narrow screens · No one-column reflow (scope 7: No)**
- **What's wrong:** below about 900 wide the board keeps 3 columns and squeezes. At 600 the key–value widget wraps one word per line. The prototype shows a dashed "Not in DS" note.
- **Suggestion:** below the md breakpoint, every widget is 3/3 in DOM order, and drag is off (⋯ Move stays).

**P-2 · Drag from the whole header · Decided, but the code still drags from ⋮⋮ (scope: Partial)**
- **Why it matters:** the decided target is bigger and easier to grab.
- **Suggestion:** move `grabProps` to the header, and keep ⋮⋮ only as the visual hint.

**P-3 · Widget controls only show on hover**
- **What's wrong:** ⋮⋮, Edit with Cooper and ⋯ appear on hover. The accessibility tree showed only "Ask Cooper about this widget" until the pointer was over the widget.
- **Not checked:** whether keyboard focus inside the widget reveals them (focus-within). If it doesn't, keyboard moves (⋯ → Move) are not reachable, which fails WCAG 2.1.1.
- **Suggestion:** check, and always show ⋯ in Draft.

**P-4 · The ⋯ submenu caret points to the start side in LTR**
- **What's wrong:** "Move ◂" and "Resize ◂" in the widget menu at the end of the row. The submenu flips to open toward the start, but the caret looks like "back".
- **Suggestion:** keep the caret pointing to the end, or show a chevron that follows the open side.

**P-5 · Toasts collide with page actions and the drawer**
- **What's wrong:** the Undo toast sits at the top end:
  - it covers the "Widgets" button and the start of the stat row;
  - with the drawer open it sits under the drawer, so the Undo can't be reached until the drawer closes.
- **Why it matters:** rule 14.12 says every remove or add has Undo, and here it is hidden.
- **Suggestion:** raise the toast layer above drawers, and move toasts to the bottom start while a drawer is open.

**P-6 · Widgets drawer · Esc does nothing**
- **What's wrong:** the drawer has a close button but does not close on Esc (rule 9.6). The prototype adds its own Esc handler.
- **Suggestion:** add Esc to WidgetsDrawer, or to the Overlay it comes with.

**P-7 · Widgets drawer · The previews don't match the widget**
- **What's wrong:** `WidgetCard preview` only takes the four Figma pictures (strategic-objectives, framework-coverage, portfolio, investment-value). Their titles stay fixed: "Value share" previews as "Framework coverage by measure type".
- **Suggestion:** render a small live preview, or a neutral preview per chart type (column, bar, donut, table, text).

**P-8 · Edit with Cooper · Not wired (scope: Partial)**
- **What happens:** the button sends a request to the chat. The kit has no flow where Cooper changes the widget and the user confirms (rule 8.60).
- **Suggestion:** Cooper proposes the changed widget inline as a ghost with Keep / Discard. Mark it as Cooper's work.

**P-9 · Widget states · Loading / error / empty inside a widget (scope: Partial)**
- **What happens:** the prototype uses RegionState `size="section"` and Skeleton inside the frame. That works, but no rule says which one a widget uses, or whether the widget keeps its height while loading.
- **Suggestion:** loading keeps the row height (Skeleton), error uses RegionState section with Try again, and empty data says "No data for this period".

**P-10 · Empty board · No board-level empty state in WidgetBoard**
- **What happens:** with no rows, WidgetBoard renders nothing. The page has to switch to RegionState first-run itself.
- **Open:** should the metrics block be there from the start? The prototype starts empty.
- **Suggestion:** add an `empty` slot to WidgetBoard, with one empty section per report section.

**P-11 · Draft-only edit · Wording and entry**
- **What happens:** read-only mode hides the handles, menus and the Widgets button. The prototype adds an info strip "You can change the layout only in a draft" with "Create draft". The kit has no rule for that message.
- **Suggestion:** add it to the rule, or use a quieter hint next to the title.

**P-12 · Accessibility · What I could and couldn't check**
- **Checked:**
  - ⋯ Move left/right/up/down announces the result (kit).
  - The remove toast has Undo.
  - Blocked drops show a tooltip (kit).
  - Charts carry value labels, so colour is not the only signal.
- **Not checked:**
  - drag and drop with a screen reader;
  - resize handles by keyboard (the kit has ⋯ Resize S/M/L as the route);
  - focus after Undo;
  - the focus order after the drawer closes.


## Open questions handed to the pattern team (Dec 16)

These are about how the pattern behaves or what it builds for launch, so the pattern team decides them. Each has the design system team's suggested answer as a starting point. If an answer needs a colour, token or component look to change, raise it as a proposal.

- **WF-U2 · Does the moving chip keep the widget's view switch while dragging?** Suggested: Title only.
- **G12-B · Let a screen add its own widget menu items (for example Configure), placed before Remove?** Suggested: Yes.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · widget-builder (demo/patterns/widget-builder/index.html) · 2026-12-15
Ready to share: not yet (7 to fix)

1 Tokens         1 to fix · 5 layout sizes (fine)
2 Components     1 to fix · 3 gaps in the design system
3 Accessibility  0 to fix (axe on 3 screens + 1 open state, Dark and Light + keyboard walk + hand check)
4 Content        5 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#dashboard`, `#empty`, `#report`; open state: the Widgets drawer; each in Dark and Light (theme is read from "dark"/"light" anywhere in the address: `?dark` / `?light`, also `?theme=light`). Keyboard: Tab walk on `#dashboard`, plus the Widgets drawer.

### To fix
- 1 · line 71 · PieChart slices get the pre-2.0.6 family names (`muted-purple`, `teal`, `steel-blue`, `deep-green`, `rose`) → leave `color` out (slices take the categorical slots in displayed order, rule 10.7) or use slots 1–5 (api.md: family names "still work" as legacy)
- 2 · lines 158, 208 · Draft shown with Indicator `purple` (= `accent`) → `neutral` (rule 1.1: draft is neutral; rule 1.2: accent is not a status). Documents / activity / canvas use grey for Draft
- 4 · line 62 · "FY27–28 distribution capital" → "FY27–FY28 distribution capital" (rule 8.31: never "FY27-31")
- 4 · lines 150, 160, 174, 209 · toast titles of two sentences ("Investment published. The layout is now read-only.", "Draft created. You can change the layout.", "Report published. …") → title 2–5 words, past tense, object first ("Investment published"), the rest as `description` (rule 8.20)
- 4 · lines 169, 176 · "Key numbers, spend and value for this investment", "Add charts, tables and notes." → Oxford comma: "spend, and value", "tables, and notes" (rule 8.40)
- 4 · line 190 · Cooper answer "…is not built yet…" → "isn’t built yet" (rule 8.4: short forms)
- 4 · lines 43–46, 82–84 · stat values typed as strings ("$6.5M", "1,284") → numbers formatted at render (rule 8.32); "Tier changes" (line 83) hits the word list ("tier" → "planning group"): confirm the term (rule 8.43)

### Layout sizes (fine)
- Chart heights 180 / 200 / 220 and BarChart `labelWidth={120}`
- `Skeleton height={200}` (keeps the chart's place while loading)
- Drag ghost `w: 368, h: 200` (commented as layout geometry)
- `WidgetsDrawer style={{ blockSize: '100%' }}`
- `.nids` uses `--radius-control` while the other prototypes' "Not in DS" boxes use `--radius-card` (token, fine; align for consistency)

### Gaps in the design system (tell the DS team)
- `#dashboard` · one-column reflow of the board on narrow screens (P-1). Shown correctly as a dashed "Not in DS" note.
- WidgetsDrawer · no Esc and no focus handling of its own; the prototype composes `Overlay` + `WidgetsDrawer` and adds its own Esc listener (P-6).
- WidgetBoard · no board-level empty state; the page switches to RegionState itself (P-10).

### Kit findings for the DS team (not prototype fixes)
- WidgetBoard (`#dashboard`, Draft): each widget's ⋯ "Widget actions" (Move / Resize / Share / Remove) and "Edit with Cooper" are `display: none` until the pointer or focus is inside the widget, and they come before the widget's only focusable control ("Ask Cooper about this widget"). Tabbing forward lands on that button, the ⋯ appears, and the next Tab goes to the next widget: forward Tab never reaches ⋯; only Shift+Tab does. WCAG 2.4.3 (and 2.1.1 in practice: the keyboard path for moving, resizing and removing widgets is hidden). Confirms PROBLEMS.md P-3.
- WidgetsDrawer + Overlay (scrim): Enter on "Widgets" opens the drawer but focus stays on the button; Tab goes on to the widgets behind the scrim; nothing is inert. Rule 9.17 (focus the drawer) and 9.18 (a drawer with a scrim traps Tab and makes the page inert); WCAG 2.4.3 / 2.4.11.
- "Ask Cooper about this widget" has the same name on every widget → name the widget ("Ask Cooper about Yearly forecast") (rule 9.21; WCAG 2.4.6).
- axe: 0 violations on all 8 runs (4 states × Dark / Light).

### Hand checks
- Keyboard walk: skip link → nav bar → side nav → header (back, Publish) → Widgets → widget controls (see the WidgetBoard finding) → "Try again" in the failed widget → context bar. Order follows the screen otherwise.
- The drawer's drag-in (`grab`) is pointer only; the drawer's Add is the keyboard path (fine).
- Colour alone: charts carry value labels; statuses carry words.
- Headings: "Investment overview" is an h2 styled h1 under the page h1 (fine).
- Display settings (lines 223–231) offers Theme only; the other pattern prototypes also offer Density. Not a rule break; align if the patterns should share one Display settings.
- Static check: the "clickable div" on line 185 is `IFS.Overlay` with `onClick` (a kit component, false alarm). 1 "Not in DS" note (expected).


### PROBLEMS.md notes
- P-3 is confirmed (forward Tab never reaches ⋯) and can move from "not checked" to a known fail.
- P-12 "focus order after the drawer closes": focus never enters the drawer, so add the drawer focus finding above.

## Decided (Dec 17)

Built as the rules and the design say (the kit and `guide/rules.md` win over Figma; Figma decides behaviour where the rules are silent).

**P-8 · Edit with Cooper · Built at pattern level (design).** The flow "Edit widget": Cooper's chat opens on the widget ("Edit “Yearly forecast”"), Cooper changes the widget on the board, and the toast "Cooper updated the “Yearly forecast” widget" offers Undo, which puts the old widget back. In the prototype Yearly forecast splits into capital and opex, and Investment value by measure keeps the top 3; other widgets get Cooper's question ("the data, the chart type, or the period?"). No Keep / Discard step: the design applies the change and offers Undo. Rule 8.60 asks for a confirm before Cooper changes data or reaches people; here the person asked for this exact change with Edit with Cooper, and it changes only how the widget shows the data, so it follows the rule's "after acting" part: one line in the chat and a toast with Undo. For the DS team to confirm. The flow's copper ring on the changed widget for 5 s is not built: see P-15.

**P-11 · Draft-only edit · Kept.** Read-only shows the info strip "This investment is active" with Create draft; the flow has no other wording.

**P-2 · Drag from the whole header · Skipped (component).** Rule 10.x (Nov 25) decides the whole header; the flow (older) says only ⋮⋮ starts a drag; the `WidgetFrame` code drags from ⋮⋮. Needs `grabProps` on the header: component change, on hold.

## Fixed from the Alloy check (Dec 17)

All "To fix" items above: pie slices take the categorical slots (no family names); Draft is a neutral Indicator; "FY27–FY28"; toast titles are 2–5 words with the rest as description ("Investment published" + "The layout is read-only now."); Oxford commas; "isn’t"; stat values formatted at render with `IFS.format`; "Tier changes" → "Planning group changes" (word list, rule 8.43); "301 gained, 402 lost" without the middle dot.

## Skipped: needs a component change

Component changes are on hold this round. Logged, not worked around: P-1 (one-column reflow below md; shown as a "Not in DS" note), P-2 (drag from the whole header), P-3 and the WidgetBoard tab-order finding (⋯ unreachable by forward Tab), P-4 (submenu caret), P-5 (toast over the Widgets button and under the drawer), P-6 (drawer Esc; the prototype adds its own), P-7 (drawer previews), P-9 (no rule for widget states), P-10 (no board-level empty slot), the drawer focus finding, and "Ask Cooper about this widget" with the same name on every widget.

**P-13 · Share · Backlog (scope).** The flow opens "Share layout with users" (people list with checkboxes, Cancel / Share); the kit's ⋯ Share copies a link. Sharing is Backlog in the scope ("Personal or several saved dashboards; sharing"), so the kit behaviour stays.

**P-14 · Toast timing.** The flow: toasts close after 4 s, the timer pauses on hover, and after that a change is undone through Activity › Revert. For the DS team to confirm against the kit's toast timing.

**P-15 · Cooper ring on a changed widget (component).** The flow marks a widget Cooper created or changed with the copper ring for 5 s. `WidgetFrame` has no `cooper` prop and `WidgetBoard` passes none, so the pattern can't show it. Suggestion: a `cooper` flag per widget in `widgets`, passed to the frame and drawn as the Cooper ring (`--border-width-emphasis`, the border-width table in rules.md).

## Figma check (Dec 17)

Flows (Widgets modal with search, hover, drag and add; widget actions: resize S/M/L and by drag, change position, remove, share; generate a widget and edit a widget with Cooper, by text and voice) and the "Widget resize, drag&drop — rules & states" board; the DS component page "Dashboard building" (widget library card, preview, Widgets drawer, resize list).

- Matches the kit: the Widgets drawer (title, "Find a suitable widget by description" search, cards with title, description, preview and Add; drag in); ⋮⋮, Edit with Cooper and ⋯ on widget hover; ⋯ Resize S/M/L, Share, Remove; remove with Undo ("“Yearly forecast” widget removed"); the grid rules (3 columns, 1/3 · 1/2 · 2/3 · 3/3, rows of 1–3, Auto widths, last widget fills, same height in a row, charts never 1/3, metrics 3/3, blocked drops with a reason (kit: "Row is full: 3 widgets at most"; flow: "Row is full — max 3 widgets"), "Minimum / Maximum width reached", Esc cancels, insert line then drop zone after ~300 ms, Undo after a move). The kit's `WidgetBoard` implements this board.
- Figma vs kit (kit wins, noted): drag only from ⋮⋮ (rule: whole header, P-2); widget titles in capitals (kit: sentence case, H4, rule 2.9); Share opens a people dialog (kit: copy link, P-13); the copper ring after Cooper (not in the kit, P-15).
- Generate widget (Cooper adds a new widget from a prompt, with voice) is covered by the same Cooper chat; the prompt "Suggest a chart for the risk drivers" answers with a suggestion and points to Widgets.

Checked Dec 17: axe (WCAG 2.2 A + AA) 0 issues on `#dashboard`, `#report`, `#empty` in Dark and Light, `#dashboard` at 600 and `#report` at 375, no sideways page scroll. Flows: Widgets › Add (toast with Undo), Esc closes the drawer, Edit with Cooper (change + Undo), Publish (read-only, no handles). `node tools/color-lint.mjs` and `node tools/check-direction.mjs` clean.


## Settled by the owner's decisions (Dec 17, applied after the merge)

- **P-8 · Settled (WB-P8 A).** Edit with Cooper applies the view-only change the person asked for, says so in one chat line, and offers Undo; rule 8.60 has the line. The result is now an `IFS.snackbar` with Undo (TOAST-P).
- **P-15 · Settled (WB-P15 A).** The widget Cooper changed shows the Cooper ring for 5 s: the prototype sets `cooper` on that widget; `WidgetBoard` now passes a widget's `cooper` on to `WidgetFrame` (small kit change with this merge).
- **P-14 · Answered (TOAST-P).** Results of the person's own action (added, removed, moved, Cooper's change, published, draft created) are snackbars with the kit's one timing; after it closes, Undo stays in Activity › Revert.
- **P-13 · Share = copy link · Fine (owner Dec 17).**
