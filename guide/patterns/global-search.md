# Global search

- **Eyebrow:** Patterns · Records
- **What it's for:** finding any record from anywhere: assets, investments, portfolios, scenarios, studies, value frameworks, value models and locations.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/global-search/index.html` (press `/` or the search button; `#open`, `#light`, `#slow`, `#error`, `#first`, combined with `~`)

## 1. When to use

Use it to jump to a record you know, or to find records across the whole product. It opens from the search button in the nav bar or `/` on any screen.

Don't use it to search inside one table, the map or a drawer: that search stays with its own pattern. Search never answers questions with AI: "Ask Cooper" hands the query to Cooper.

## 2. The pattern

Live at real size under the nav bar, with **Open full screen**.

## 3. Parts

1. **Search field** (`Search`). Widens in the nav bar; holds the type pill and the query. Clear resets the text, the type and the filters.
2. **Type chips** (`ChipRow`). All, then each type with its result count. Only types with results keep a chip; the row scrolls sideways.
3. **Sort & filter** (`FilterButton` + `FilterPanel`). Sort on top, then the filters of the chosen type. All has only the shared filters, Updated and Owner.
4. **Match** (`Select`, quiet). Any field, Name or ID code.
5. **Results** (`SearchModal`). All types: top 3 per type with "Show all n". One type: every result, loading as you scroll, and "View all in …" in the header. Each row: the type icon (every asset shows the one generic asset icon, `asset-structure`; I = C, owner Dec 17), the name with the typed words semibold (`query`, F2 A, owner Dec 17), the ID, the detail line and the status. The groups are one listbox (`SearchModal group`, each group a `role="group"`).
6. **Your searches and Recently opened**. The empty field shows the last 5 queries and the last 6 opened items.
7. **Ask Cooper**. Removed for now (owner Dec 16: the row sat cut off under the list); it comes back as the last row once its place is decided.
8. **Keyboard hints** at the bottom.

## 4. Kinds

| State | What shows |
|---|---|
| Empty field | Your searches (All only) and Recently opened |
| First visit | One line on what will appear; no type chips |
| Typing | Results replace the recent items; earlier results stay until the new ones arrive |
| Best match | An exact code or name match, already selected: one Enter opens it |
| One type | Every result, a count, and "View all in …" |
| No results | What was searched, "Widen the search" options with counts (only those that find something), Ask Cooper |

## 5. How it works

1. **Open.** The search button or `/`. Focus goes to the field.
2. **Type.** Results come after a short pause (250 ms). Small typos still find results, and the header says what was searched instead.
3. **Move and open.** ↑↓ moves through rows and wraps; Enter opens; ⌘Enter or Ctrl+Enter opens in a new tab.
4. **Limit to one type.** Click a chip, or type a prefix such as `asset:` or `inv:`. The type shows as a pill in the field; ✕ or Backspace in an empty field removes it.
5. **Filter.** The filter button. Filters apply at once; the button gets a dot and the count. Switching type clears that type's filters and a line says so; the query and Match stay.
6. **Filled from the query.** A word that names exactly one value (an area) leaves the text and fills the filter, with Undo. A word that names several values (two owners called Maria) stays in the text and is offered under "Narrow with".
7. **Close.** Esc clears the text, then the filters, then closes, with focus back on the search button.

## 6. States

- **Loading:** 3 skeleton rows; chips, filters and hints stay real.
- **Error:** the message keeps the query and offers Try again; type and filters stay. The failed query is saved to Your searches.
- **No results** and **first visit:** see Kinds.
- Every state shows in Dark and Light.

## 7. Narrow screens

Below 600 the field covers the whole nav bar while search is open. A narrow layout is not designed yet.

## 8. Accessibility

- **Keyboard path:** the field, Clear, Filters, the type chips, Match, Show all, then Try again, Ask Cooper and Undo when they show. Tab never switches types. The result rows are not tab stops.
- **Combobox pattern** (F3F4 A, owner Dec 17; WAI-ARIA combobox): the field is the `combobox`; ↑↓ in it moves the active row (`aria-activedescendant`), wrapping; it is announced with its type and position; Enter opens it. One tab stop for the whole result list.
- No Alt shortcuts (dropped Dec 17: Alt+F and Alt+1–3 clash with browser menus on Windows): the filter button and the Match menu do it.
- `/` opens search only when focus is not in a text field, and people can turn single-key shortcuts off (rule 9.18).

## 9. Writing

- Placeholder: "Search assets, investments, portfolios, and more".
- No results: say what was searched, in order: the text, the type, the match and the filters.
- The error offers "Try again", never "Retry".

## 10. Do and don't

- **Do** keep Ask Cooper as the last row when it comes back. **Don't** put an AI answer above real results.
- **Do** keep earlier results on screen while a refined query runs. **Don't** clear the list or show "Searching…".
- **Do** let Tab move focus. **Don't** use Tab to switch types.
- **Do** offer "Widen the search" only for options that find something. **Don't** send no-results to Explore.

## 11. Rules

8.18, 8.40, 9.6, 9.18, 14.5, 14.6.

## 12. Related and later

**Related:** Nav bar and app shell, Table, Cooper. Components: `Search`, `ChipRow`, `SearchModal`, `FilterPanel`, `RegionState`.

**Later (Backlog):** a Cooper answer above results, searching people, help and settings, saved searches and alerts.
