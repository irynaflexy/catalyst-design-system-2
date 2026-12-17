# Table

- **Eyebrow:** Patterns · Records
- **What it's for:** every list of records: find, sort, filter, select and act on rows.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/table/index.html` (screens `#library`, `#ideas`, `#investment`, `#approvals`, `#states`; `~light` for Light, `~compact` for Compact)

## 1. When to use

Use a table for any list of records people scan, compare or act on (rule 14.7). Tables never paginate: they scroll, and tabs with counts filter them (rule 14.6).

Don't use a table to compare 2 to 4 alternatives side by side: use Card columns. Don't use a card or grid view instead of a table.

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**.

## 3. Parts

1. **Table card** (`DataTable`, or `Table` inside a page). Fills the content width; never narrower.
2. **Title and tabs with counts** (`PageHeader` tabs on a library page, `SegmentedControl` M inside a card). The main filter.
3. **Search** (Cooper search on library tables, plain search elsewhere).
4. **Header row**. One header per column, sticky. Sort on date and number columns, one column at a time; column filters apply at once (rule 14.5).
5. **Rows**. One cell per column. The name column fills the rest and is at least 240; numbers and money are end-aligned with their header.
6. **Row actions**. Preview, ⋯ menu, follow, on the end of the row.
7. **Batch bar**. Shows when rows are selected: Export, Archive, Delete, each with Undo.

## 4. Kinds

| Kind | Where | What it adds |
|---|---|---|
| Library table | Value › Value frameworks (`#library`) | Tabs with counts, Cooper search, column filters, rename, ⋯ menu, selection and batch bar |
| Ranked table | Build › Idea Pad (`#ideas`) | Pins, drag to re-rank (and keyboard), collaboration badges, preview in a push panel, rows load as you scroll |
| Static tables in a record | Plan › one investment (`#investment`) | Fixed-height 600 cards with Show more; expandable rows one level deep |
| Grouped table | Approvals (`#approvals`) | Groups open, folded or locked |
| Editable table | Budget tab | `editable` columns (2.1.1, F-11; DD-12: no ✓ / ✕ in the cell) |
| Currency column | Budget, Cost, Value | `kind: 'currency'` (2.1.1, F-14) |

## 5. How it works

1. **Filter.** Pick a tab, type in search, or open a column filter. Filters apply at once; the counts update.
2. **Sort.** Select a date or number header. One column at a time; the header says its direction.
3. **Select and act.** Tick rows; the batch bar shows how many. Archive and Delete happen at once, with Undo in the toast. No confirmation dialog for actions Undo can reverse.
4. **Open.** Select a row, or Preview to open it in a push panel.
5. **Load more.** Long lists load as you scroll; there are no pages.

## 6. States

`#states` shows each: loading (skeleton rows), error with Try again, empty (first run), no results for a search, and no rows for the filters. Every state in Dark and Light.

## 7. Narrow screens

- Columns keep their widths; the name column stays at least 240 and the table scrolls sideways without losing its header (rule 3.22).
- Below 600 the tabs become a Select.
- Folding columns under the row is in the Backlog.

## 8. Accessibility

- Table semantics: header cells name their columns; the sorted column says its direction (`aria-sort`).
- Sort, filter, selection and row actions work by keyboard; the focus ring shows on headers, filters and row actions.
- Status in cells is never shown by colour alone: every status has its word.
- Row checkboxes are named for their row ("Select Cost focus 2027").

## 9. Writing

- Batch results: past tense, count first ("2 value frameworks deleted").
- Column titles are short nouns; dates as "Jan 15, 2026"; money through `IFS.format.money`.

## 10. Do and don't

- **Do** let the table scroll. **Don't** add pagination.
- **Do** end-align numbers and their headers. **Don't** centre them.
- **Do** offer Undo for archive and delete. **Don't** ask for confirmation first.
- **Do** keep the name column at least 240. **Don't** squeeze it to fit more columns.

## 11. Rules

3.22, 3.23, 8.32, 14.5, 14.6, 14.7, 14.12.

## 12. Related and later

**Related:** Global search, Activity. Components: `DataTable`, `Table`, `TableToolbar`, `ColumnFilter`, `RecordPreview`.

**Later (Backlog):** the Columns popover under the columns button (show, hide and reorder columns; DRAWER-STD, owner Dec 17: a popover, not a drawer; built in `DataTable configurable`), column resize, a pinned first column, a totals row, export to CSV or Excel, virtual scrolling, saved views, columns folding under the row on narrow screens.
