# Table: problems and open points (head start, Dec 15)

- **Pattern:** Table (pattern scope tab: section "4. Table")
- **Size:** part of a screen
- **Status:** first prototype for the pattern team to review and continue. Not reviewed yet.
- **Open it:** `demo/patterns/table/index.html` (open the file in a browser, or serve the repo root and open that path). Screens by address:
  - `#library` Value › Value frameworks: library table (standard order, tabs with counts in the page header, Cooper search, column filters, sort on date and number columns, rename by double-click, ⋯ menu, follow, row selection + batch bar with Export / Archive + Undo, Columns drawer with Cooper suggestions)
  - `#ideas` Build › Idea Pad: ranked table (pins, drag to re-rank, segmented filter with counts, collaboration badges, preview in a push panel, progressive loading of 22 rows, 12 at a time)
  - `#investment` Plan › one investment: Relationships tab (two fixed-height 600 cards with Show more, collapsible, search), Program tab (expandable rows, one level, sticky header), Budget tab (editable currency cells, F-11)
  - `#approvals` grouped table (approval stages: one folded, one open, one locked)
  - `#states` loading, error + Try again, empty, no results, no filter matches
  - Display settings (User settings in the initials menu): Dark / Light and the three densities. `~light` or `~compact` in the address also work.

## 1. Scope "Now" items not built

**P-1 · Resolved (kit 2.1.1, F-11, owner Dec 16): the Budget tab is a DataTable with `editable` currency columns; the "Not in DS" box is gone.** Was: Budget tab · Editable table is not in the kit. Decided Dec 14 (DD-12, Carbon behaviour: no ✓ / ✕ in the cell), scope Now, kit Partial. There is no editable cell, no keyboard cell navigation (scope: Now, editable table only) and no cell value status. Why it matters: Plan finance and system settings tables need it; it is the one Now item with no code. Options: (a) an `editable` column option on `Table` (cell becomes its kit field on Enter / double-click, Enter or leaving saves, Esc cancels, arrows move between cells, grid role); (b) a separate `EditableTable`. Suggestion: (a), so filters, sort and density stay one component.

**P-2 · Resolved (kit 2.1.1, K4, owner Dec 15): DataTable passes them through; the Program tab keeps the bare `Table` (it works; switching is optional).** Was: DataTable · Expandable rows, sticky header and groups exist only on the bare `Table`. `DataTable` does not pass `expandable`, `stickyHeader`, `groupBy` / `groupInfo` or `rowHeight` to the `Table` inside it. So a library list cannot have child rows, a sticky header or groups together with search, filters and tabs. The prototype uses a bare `Table` on the Program tab and `ApprovalChainTable` for groups. Why it matters: scope lists expandable rows, sticky header and grouped rows as Built / Now for tables in general. Suggestion: pass these props through `DataTable`.

**P-3 · Name column · Collapses to 120 when other columns take their type widths.** With no `width` on the number, date and user columns (rule 3.22, DD-10), the library table at 1440 gave Models 159, Created by 223 and the name column only 120, although rule 3.22 says the name column is at least 240 (`--layout-table-col-primary-min` exists). Names were cut to "Value fram…". Why it matters: the name is the column people read first. The prototype sets explicit widths to work around it. Suggestion: the kit gives the primary column its min before the ranged columns grow.

**P-4 · Resolved (kit 2.1.1, F-12, owner Dec 16): the column width tokens add room for the header buttons (kit change, nothing to change here).** Was: Column headers · Short columns cut their own title. "Last modified" at the date width (136) and "Cost" / "Value" at 104 showed "Last …" and "C…", because the sort and filter buttons take about 48. Why it matters: a header people can't read; the cut header has no tooltip. Options: (a) the width tokens add room for the header controls; (b) headers wrap to two lines; (c) the full title in a tooltip. Suggestion: (a) plus (c).

**P-5 · Resolved (kit 2.1.1, F-13, owner Dec 16): `#states` Empty passes `empty` (heading, one-line body, "Create idea"; Create, not Add: an idea is a standalone record, rule 8.12); the headers drop sort and filter.** Was: Empty table · `emptyText` sets only a heading. No body, no first action ("Create value framework"), and the column filter buttons still show over an empty table. Why it matters: rule for empty states asks for what to do next. Suggestion: `empty` takes `RegionState` props (cause first-run / empty-container, body, primaryAction) and hides header controls when there are no rows.

**P-6 · Resolved (kit 2.1.1, F-14, owner Dec 16): Cost, Value, Spend and the Budget years use `kind: 'currency'` (amounts in dollars, `format` { unit: 'M', decimals: 1 } where shown in millions).** Was: Number and currency cells · Alignment is manual. Every custom money render needed `align: 'end'` by hand (scope: "Document number and currency alignment"). Suggestion: a `kind: 'currency'` (or `format: 'money'`) column that formats with `IFS.format.money`, uses tabular figures and aligns to the end.

**P-7 · Truncation modes · Only "end" is shown.** Rule 12 of the pattern makes truncation a per-tenant setting (end, middle, start, wrap, segment). The prototype shows end only; the pattern team may want one table per mode on the pattern page.

**P-16 · Columns drawer · Removed (owner Dec 16).** The table configuration button (filter-settings icon next to the search) and its Columns drawer are not in the product designs (Strategy Framework handover, Value frameworks library), and the icon reads as a second filter. Both tables drop `configurable`. Scope change for the DS team: "Column show/hide and reorder (Columns drawer)" moves from Now to Backlog.

## Skipped: needs a component change

Component changes are on hold this round (Dec 16). Logged, not worked around: P-1 (editable table), P-2 (DataTable props), P-3 (name column min with type widths; the prototype keeps explicit widths), P-4 (header titles cut by their buttons), P-5 (empty state), P-6 (currency column kind), P-10 (row buttons named per row), P-11 (table titles as headings), P-12 (Cooper prompts over a push panel). P-7 (truncation modes) stays as end only for now.

## 2. Figma vs kit

**P-8 · Figma "Table cell: System settings" (DS file, Data display).** Draws extra cells for settings tables: text, chips, approval chain, badges, status, strength, counter, link, switch, dropdown; each with Default, Hover, Selected, Info open, Edit and Lock states, and a value status (Set here, Pending, Overridden, Rejected, Revoked, Expired) plus an "above limit" warning. Its Edit state shows ✓ / ✕ buttons in the cell, which DD-12 rules out. Kit wins (no ✓ / ✕). None of these cells is in the kit; they belong with P-1.

**P-9 · Figma "Table" section (Patterns file).** Filter by name / status / horizon / modified / collaboration / created by / range, sorting, search, table configuration (Cooper column search, hide, drag, add from suggestions), rename, row actions with preview, pins and ranking, collaboration badge, name display, library table type and empty states: all match the kit's `DataTable`. Row selection + batch bar has no Figma frame yet (DD-A5).

## 3. Accessibility

**P-10 · Resolved (kit 2.1.1, K6, owner Dec 15): rows now say "Preview {name}" and "More actions for {name}" (checked on `#ideas`).** Was: Row buttons · Same name on every row. Each row has "Open preview" and "Row actions" with no record name, so a screen-reader button list shows 12 identical buttons (WCAG 2.4.6, 1.3.1). Suggestion: "Preview {name}", "More actions for {name}", as the row checkbox already does ("Select {name}").

**P-11 · Table card titles · Not headings.** On the Relationships tab "Dependencies" and "Assets affected" are not headings (the page has only the `EntityHeader` h1), so screen-reader users can't jump between tables (WCAG 1.3.1, 2.4.6). Suggestion: `DataTable title` renders a heading with a `headingLevel` prop.

**P-12 · Resolved (kit 2.1.1, F-15, owner Dec 16): with the preview panel open only the orb stays (checked on `#ideas`).** Was: Idea Pad · Cooper prompts float over the preview panel. With the push panel open, the floating prompts and orb sit over the bottom of `RecordPreview`. Why it matters: they can cover panel content. Suggestion: the floating Cooper moves to the start of an open push panel or above it.

axe-core (WCAG 2.2 A + AA) found nothing on the five screens. Not checked by hand yet: the full Tab order through a ranked table (pin, drag handle, keyboard re-rank announcements), sort announcements, the narrow Select that replaces the segmented filter below 600, and 400% zoom.

## 4. Open questions

**P-13 · Density · Resolved (owner Dec 16).** Density stays a user setting, switched live in Display settings (User settings in the initials menu); the pattern page doesn't show three tables side by side.

**P-14 · Narrow · Resolved (Dec 16).** As the Table base rules in the DS file say (the name column fills the rest, at least 240; the table scrolls sideways without losing the header) and rule 3.22 (owner Dec 15, K5): measured at 600 and 375, the name column keeps 240 and the table scrolls sideways. Columns folding under the row stays in Backlog.

**P-15 · Batch delete · Resolved (owner Dec 16): Undo, no confirmation.** Delete in the batch bar removes the rows at once; the toast says how many were deleted and offers Undo (rule 14.12).

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · table (demo/patterns/table/index.html) · 2026-12-15
Ready to share: not yet (8 to fix)

1 Tokens         0 to fix · 3 layout sizes (fine)
2 Components     1 to fix · 4 gaps in the design system
3 Accessibility  0 to fix (axe on 5 screens + 4 open states, Dark and Light + hand check)
4 Content        7 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#library`, `#ideas`, `#investment`, `#approvals`, `#states`; open states checked: Idea Pad preview panel, a selected row (batch bar), the Program tab, the Budget tab.

### To fix
- 2 · Indicator `type` uses the old hue words, about 12 places (lines 82–88, 97, 210, 213–220, 234, 301: green, orange, gray, blue, purple, red) → the status words `success`, `warning`, `neutral`, `info`, `danger` (purple has no status word: `accent` looks like its match, confirm in api.md) (rule 1.1: hue words are only aliases)
- 4 · line 304 · prompt "Summarise the notes" → "Summarize the notes" (US spelling, rule 8.9)
- 4 · lines 86, 94, 208 · sample names in UK spelling: "Decarbonisation targets", "Harbour road pole line rebuild" → "Decarbonization targets", "Harbor road …" (rule 8.9; global search already uses "Harbor")
- 4 · lines 104–105 · request times "2h ago", "1h ago" → "2 hours ago", "1 hour ago" via `IFS.format.relative` (rule 8.30; the compact form is only for countdowns)
- 4 · line 146 · "Published, archived and draft value frameworks" → "Published, archived, and draft value frameworks" (Oxford comma, rule 8.40)
- 4 · line 236 · header button "Dismiss" → name what is dismissed (rule 8.10; the object isn't clear from the header)
- 4 · line 275 · on-screen text "Decided Dec 14 (DD-12, Carbon behaviour)" → drop the internal decision id and the outside-system reference from screen copy, or move them to PROBLEMS.md (rule 8.34: no internal abbreviations; "behaviour" is UK spelling)
- 4 · line 277 · Budget rows typed as strings ("$1.2M") → numbers formatted at render with `IFS.format.money` (rule 8.32)

### Layout sizes (fine)
- Column widths in every `columns` list (220, 160, 104, 136, 180, 200, 140, 150, 128, 120)
- `Table maxHeight={420}` (Program tab) and `rowHeight={48}` (kit prop in px)
- Risk-score caret `Icon size={12}`

### Gaps in the design system (tell the DS team)
- Budget tab · editable table (cell turns into its field, Enter / Esc, arrow keys, cell value status): closest is Table, which has no editable cell (P-1). Shown correctly as a dashed "Not in DS" box.
- DataTable · expandable rows, sticky header and groups only exist on the bare Table (P-2).
- DataTable · `emptyText` sets only a heading; no RegionState body or action (P-5).
- Column · no currency kind (format + tabular figures + end alignment) (P-6).

### Kit findings for the DS team (not prototype fixes)
- `#ideas` · CollaborationBadge: aria-label ("View reply from Jordan Lee") doesn't contain the badge's visible text (axe label-content-name-mismatch, serious, both themes; WCAG 2.5.3).
- Light · SideNav section labels ("Library", "Prototype screens") 4.25:1, needs 4.5:1 (`--color-text-group-title`; WCAG 1.4.3). Same on app-shell and forms.
- Row buttons "Open preview" / "Row actions" have the same name on every row (P-10) and DataTable titles are not headings (P-11): already in PROBLEMS.md. Heading run confirmed: `#investment` has only the h1; "Dependencies" and "Assets affected" are not headings.

### Hand checks (by reading the code)
- Keyboard: every control is a kit component; no own clickable elements. Not checked here: the full Tab path through the ranked table (pin, drag handle, re-rank announcements), as PROBLEMS.md says.
- Colour alone: risk scores are coloured, but the Status column next to them carries the word; statuses are Indicators with words.
- Headings: h1 → h2 in order on every screen (RecordPreview title is an h2 under the "Build" h1; Program / Budget tab sections are h2).
- Static check: 1 "Not in DS" placeholder (expected); "Idea Pad" and "Add with Cooper" are names (fine); the `<title>` "Table – Pattern prototype" is Title Case, but AppShell replaces the document title at run time.


### PROBLEMS.md notes
- Says axe found nothing on the five screens; this run finds the CollaborationBadge label on `#ideas` (both themes) and the side-nav label contrast in Light on `#library` and `#states` (both kit).

### Fixed Dec 16
- Status Indicators use the status words (success, warning, neutral, info, danger; info for Shaping and Refining, the in-progress statuses (accent is not a status, rule 1.2; same choice as Documents and Canvas)); avatar colours keep their hue names (they are Avatar types, not statuses)
- "Summarize the notes", "Decarbonization targets", "Harbor road…"
- Request times through `IFS.format.relative` ("2 hours ago")
- Oxford comma in the library description
- Header button "Dismiss" → "Dismiss investment" (toast "Investment dismissed")
- Internal decision id removed from the Budget note on screen
- Budget amounts are numbers, formatted with `IFS.format.money` and end-aligned
- axe on all five screens in Dark, and #library and #ideas in Light: only the kit's SideNav label contrast in Light (known)

### Applied Dec 16 (kit 2.1.1)
- F-11 editable Budget table (P-1), F-14 currency columns (P-6), F-13 empty state (P-5); K4 (P-2), F-12 (P-4), K6 (P-10) and F-15 (P-12) came with the kit.
- F-28: both EntityHeaders use `titleMenu` (Activity, Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).
- Still open: P-3 (the prototype keeps its explicit widths; K5 now holds the name column at 240, so they could go, not changed), P-11 (card titles not headings).
