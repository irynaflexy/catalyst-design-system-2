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

Fix the 7 items now?
