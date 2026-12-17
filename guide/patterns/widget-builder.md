# Widget builder

- **Eyebrow:** Patterns · Data
- **What it's for:** dashboards and reports that people build from widgets: add, move, resize, remove and change widgets while the page is in Draft.
- **Status:** Not reviewed yet
- **Size:** Whole screen
- **Prototype:** `demo/patterns/widget-builder/index.html` (`#dashboard` in Draft; `#report` with titled sections; `#empty` for a new board; `light` anywhere in the address for Light, or the gear)

## 1. When to use

Use it when people put together their own view of a record or a period: an investment overview, an edition report. The layout is shared: everyone sees the same widgets in the same places.

Don't use it for a fixed page that nobody arranges (use a page with cards), for a single chart (use the chart card), or for a free canvas where items can go anywhere (use Canvas).

## 2. The pattern

Live at full size inside the app frame, with **Open full screen**.

## 3. Parts

1. **Page header.** `EntityHeader` with the Draft or Active status; Publish in Draft, Create draft when published.
2. **Page title and Widgets button.** The title and one line under it; Widgets (secondary, only in Draft) opens the Widgets panel.
3. **Board** (`WidgetBoard`). Widgets on a 3-column grid, in rows of 1 to 3. A dashboard is one untitled section; a report has titled sections with a side nav that jumps to each.
4. **Widget** (`WidgetFrame`, inside the board). Title (H4, sentence case), the body (a kit chart, table, text or key–value list), and on hover or focus in Draft: ⋮⋮, Edit with Cooper and ⋯ (Move, Resize S / M / L, Share, Remove). The Cooper evidence button is always there.
5. **Metrics block.** 1 to 3 stat cards (M, description inline), always the full width, no frame, can't be resized or dragged.
6. **Widgets panel** (`WidgetsPanel` in `AppShell panel`; DRAWER-STD, owner Dec 17: a docked push panel, the board reflows beside it; was `WidgetsDrawer` with `Overlay`). Title, "Find a suitable widget by description" search, and one card per widget: title, description, preview and Add. Drag a card onto the board, or press Add.
7. **Read-only strip.** When the page is published: an info notification "This investment is active" with Create draft.
8. **Cooper chat.** Edit with Cooper and the context bar prompts open it on the page.

## 4. Kinds

| Kind | What it holds |
|---|---|
| Dashboard | One untitled section of widgets (an investment overview) |
| Report | Titled sections (Summary, Performance, Spend); widgets move between sections |
| Empty board | A new board: the first-run empty state with Add widgets |
| Read-only | A published board: no handles, menus or Widgets button |

## 5. How it works

1. **Add a widget.** Widgets › Add puts the widget in a new row at the end; or drag its card onto the board, where an insert line shows the place and a drop zone opens after a moment. The snackbar "“Capital and opex by year” widget added" has Undo.
2. **Move a widget.** Drag it by the header, or ⋯ › Move left / right / up / down from the keyboard. A horizontal line between rows makes a new row; a vertical line next to a widget puts it in that row. A full row doesn't open ("Row is full: 3 widgets at most"; "Row is full: 2 widgets at most with a chart"). Esc cancels. The toast "“Yearly forecast” widget moved" has Undo.
3. **Resize a widget.** Drag the edge below the header, or ⋯ › Resize S / M / L. Widths are 1/3, 1/2, 2/3 and 3/3; the last widget in a row fills it, and all widgets in a row are as tall as the tallest. Text is 1/3 to 3/3; a chart is never 1/3, alone it is always the full width; metrics are always the full width. Past a limit: "Minimum width reached" or "Maximum width reached".
4. **Remove a widget.** ⋯ › Remove. No confirmation: the snackbar "“Yearly forecast” widget removed" has Undo, and the widget goes back to the Widgets panel.
5. **Change a widget with Cooper.** Edit with Cooper opens Cooper's chat on that widget. Ask for the change ("show capital and opex separately"); Cooper changes the widget on the board, says so in one line, and the snackbar "Cooper updated the “Yearly forecast” widget" has Undo (WB-P8 A: the person asked for this view-only change, so Cooper applies it; rule 8.60); the widget shows the Cooper ring for 5 s (`WidgetFrame cooper`, WB-P15 A). Undo puts the old widget back. If the ask isn't clear, Cooper asks what to change: the data, the chart type, or the period.
6. **Publish.** Publish makes the board read-only for everyone; Create draft makes it editable again.

## 6. States

- **Empty board:** "Build this overview from widgets" with Add widgets (first-run state).
- **Widget loading:** a skeleton the height of the widget; the row keeps its height.
- **Widget error:** "This chart didn't load" with Try again, inside the widget only; the rest of the board works.
- **Draft and read-only;** dragging (the raised ghost card follows the pointer, the source is faded); a blocked drop (tooltip with the reason).
- Every state in Dark and Light.

## 7. Narrow screens

- The board keeps its 3-column grid; below about 900 wide the widgets squeeze. The one-column reflow (every widget full width, drag off, ⋯ Move stays) is not in the kit yet (shown in the prototype as a "Not in DS" note).
- The Widgets panel is 380 wide and docks beside the board; below 1024 it opens over the content (rule 3.19).
- At 375 the page doesn't scroll sideways.

## 8. Accessibility

- Every drag has a keyboard route: ⋯ › Move left / right / up / down and ⋯ › Resize S / M / L; the result is announced.
- The panel's Add is the keyboard path for adding (dragging a card in is pointer only).
- ✕ closes the Widgets panel; Esc cancels a drag or a resize.
- Charts carry value labels, so colour is never the only signal; statuses carry words.
- Known kit issues (logged in `PROBLEMS.md`): ⋯ shows only on hover and forward Tab doesn't reach it; focus doesn't move into the Widgets panel when it opens; "Ask Cooper about this widget" has the same name on every widget.

## 9. Writing

- Widget titles name what they show: "Yearly forecast", "Investment value by measure". Sentence case, no capitals.
- Snackbars (the result of your own action, TOAST-P) are one line, past tense, object first: "“Yearly forecast” widget removed", "Investment published: the layout is read-only now".
- Blocked drops say why: "Row is full: 3 widgets at most", "Metrics take the whole row".
- Cooper's line after a change says what changed and where Undo is.
- Numbers and money are formatted at render ("$6.5M", "1,284").

## 10. Do and don't

- **Do** let people remove and move widgets straight away with Undo. **Don't** ask "Remove this widget?".
- **Do** apply the change people asked Cooper for and offer Undo. **Don't** let Cooper change other widgets than the one people opened it on.
- **Do** keep widths to 1/3, 1/2, 2/3 and 3/3. **Don't** add free widths or hand-set heights.
- **Do** show the edit controls only in Draft. **Don't** let people change a published layout.
- **Do** put a chart straight in the widget. **Don't** put a chart card inside a widget card (rule 10.14).

## 11. Rules

- 10.2 (the chart card, moving from the header), 10.3 (card heights), 10.14 (never a chart inside another card)
- 14.12 (snackbars with Undo), 8.20 (snackbar text), 8.60 (Cooper acts on a confirm; a view-only change the person asked for is applied, then a chat line and a snackbar with Undo)
- 3.18 (one right panel at a time, push), 9.17 (focus on open and close), 3.23 (reflow)
- 2.6 (stat cards M), 2.9 (sentence case), 8.32 (numbers formatted at render), 8.40 (Oxford comma)

## 12. Related and later

- **Related:** Activity, versions and Timeline (Revert a change after the snackbar is gone), Cooper interaction (the chat), Documents (Cooper's context), Canvas.
- **Later (Backlog):** manual widget settings, dashboard filters and time range, full-screen widget, drill-down, personal and shared dashboards (with the share dialog), export as PDF or PNG.
