# Global search: problems and open points

- **Size:** Part of a screen
- **Screens covered:** search layer over Home: empty state with Your searches + Recently opened, first visit, typing with grouped results (top 3 per type, Show all n), type chips with counts, type pill (chip or prefix `asset:` / `inv:`), one type with "View all in …" and load on scroll, Best match, typo ("Showing results for"), Narrow with, filled-from-query filter with Undo, type switch clearing filters, Sort and filter (per type), Match Any / Name / ID code, no results with Widen the search + Ask Cooper, skeleton loading, error with Retry, keyboard, narrow width.
- **How to open:** `demo/patterns/global-search/index.html`, press `/` or the search button. Hash switches: `#open`, `#light`, `#slow` (skeleton), `#error`, `#first`; combine with `~` (e.g. `#first~error`). Try: substation, SUB-2210, asset: coastal substation, harbor pump station, substaton, maria, zzz.

## Owner flags

- **P-1 · Opening shortcut · Resolved (owner Dec 16): `/` and the search button only (rule 9.18).** Ctrl+K / ⌘K stays with the browser. The flow design names ⌘K too; the kit rule wins.
- **P-2 · Result row · No result-row component in the DS** (type icon, title + ID, subtitle, status). SearchCard holds one line, so the prototype puts title, ID and detail on one line and truncates. Two lines overlapped. · Suggestion: add a search result row (two lines) to SearchModal.
- **P-3 · Keyboard · SearchCard options have no ids,** so the field can't point at the active row with aria-activedescendant. The prototype announces the active row through IFS.announce instead. · Screen reader users hear it, but not the standard way (WCAG 4.1.2). · Suggestion: SearchModal gives each option an id and exposes it.
- **P-4 · Popup · No global search component.** The prototype composes Search + Popover inline + ChipRow + SearchModal + FilterPanel + RegionState in a fixed layer it places itself. · Suggestion: a GlobalSearch pattern component owning placement, focus and Esc.

- **P-15 · Tab · Resolved (owner Dec 16).** Tab and Shift+Tab move focus as usual, out of the field to Clear, Filters, the type chips, Match, the rows, Show all, Try again, Ask Cooper and Undo. The type is picked with a chip, a click, or a prefix (asset:, inv:). The flow design uses Tab to switch types; that trapped focus in the field (WCAG 2.1.1, rule 9.18), so it was dropped and the "Tab Type" hint removed.

## Figma behaviour the kit lacks

- **P-5 · Your searches chips** need both re-run (click) and remove (✕ per chip). No chip kind does both; the prototype uses suggestion chips (re-run) + Clear all, no per-chip ✕.
- **P-6 · Keyboard-selected vs hovered row** should look different (Figma). SearchModal uses the same highlight for both.
- **P-7 · Match highlight** in Figma is text primary + semibold. The prototype follows the kit (matched part in text colour, rest soft, no bold, rule 2.8). Figma vs kit: the kit wins.
- **P-8 · Popup height** Figma grows to 804 then scrolls; the kit has no token for it. The prototype uses a 560 scroll area (layout value in a comment) so it fits 900 high screens.
- **P-9 · SearchModal inline · Resolved in the pattern (owner Dec 16: follow the designs).** The kit's inline SearchModal is a 462-wide box with its own frame, so each result group sat as a box in the popup, cut off at the end. As in the flow design, the groups now sit straight in the popup: the prototype passes `style` (width 100%, no frame, fill or glass blur). This styles a kit component from outside, so it goes to the DS team as a proposal: an inline SearchModal with no frame that fills its container.
- **P-10 · Sort options** Figma has Relevance, Name A–Z, Last edited, Created date; the prototype leaves Created date out (no data).
- **P-11 · Search is not AI.** A Cooper short answer above results is an open question in Figma; not built. Ask Cooper is always the last row.

## Skipped: needs a component change

Component changes are on hold this round (Dec 16). Logged, not worked around: P-2 (two-line result row), P-3 (option ids for aria-activedescendant), P-4 (a GlobalSearch component), P-5 (a chip that re-runs and removes), P-6 (selected vs hovered row), P-12 (selected chip counter contrast).

## Kit behaviour seen while building

- **P-12 · Selected chip counter** (All 26 on the white selected chip) has low contrast in Dark. · Check with the kit team.
- **P-13 · Narrow (600) · The field covers the whole nav bar** (brand, menu, bell). Fine while open, but there's no mobile layout in Figma. · Open question.
- **P-14 · Esc order** follows Figma: clear text, then filters / type / match, then close with focus back on the search button. The kit's Search clears on Esc too; the prototype stops it from also closing other layers.

## Accessibility

- axe (WCAG 2.2 A + AA) on `#open` and `#open~light`: nothing found. check.mjs flags two divs as clickable: false positives (they hold kit Buttons).
- Not checked: a real screen reader pass (P-3), 320 reflow, typing speed against the 250 ms debounce with assistive tech.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · global-search (demo/patterns/global-search/index.html) · 2026-12-15
Ready to share: not yet (4 to fix)

1 Tokens         0 to fix · 5 layout sizes (fine)
2 Components     0 to fix · 4 gaps in the design system
3 Accessibility  1 to fix (axe on 2 screens + 3 typed states, Dark and Light + keyboard run + hand check)
4 Content        3 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#open`, `#open~first`; typed states checked: "substation" (grouped results), "zzz" (no results), `#open~error` + "substation" (error with Retry), "maria" (Narrow with).

### To fix
- 3 · line 290 · Tab and Shift+Tab never leave the search field: whenever there is text, an error, or recent items (the default state), Tab switches the type chip instead. Measured in headless Chrome with real key presses: 4 Tabs from the field went All → Assets → Investments → Portfolios → Scenarios, focus stayed in the input. So Retry, Ask Cooper, Match, Clear all, Your searches chips, Narrow with chips, Undo, Show all, the field's filter button and every Sort and filter control can't be reached by keyboard (Alt+F only opens the panel). WCAG 2.1.1 Keyboard; rule 9.18 (popovers never trap). Fix: let Tab move focus normally and switch types with another key (for example Alt+← / Alt+→ or Ctrl+Tab inside the field), or only take over Tab while focus is on a result row, and update the "Tab Type" hint.
- 4 · line 367 · button "Retry" → "Try again" (words.md: Try again, never Retry; rule 8.18)
- 4 · lines 326, 360 · no Oxford comma: placeholder "Search assets, investments, portfolios and more", body "Search by name, ID code or any detail." → "…portfolios, and more", "…ID code, or any detail." (rule 8.40)
- 4 · line 394 · hint "Ctrl+Enter" is shown on every platform → "⌘Enter" on Mac, "Ctrl+Enter" on Windows (rule 8.41)

### Layout sizes (fine)
- Line 23 · `inset-inline-end: calc(var(--space-300) + 6.5rem)`: the offset that clears settings, bell and avatar (commented)
- Line 24 · `width: clamp(20rem, calc(100vw - 46rem), 37.5rem)`: the field width (commented; 20rem and 37.5rem equal `--layout-popover-width` and `--layout-large-panel-width` in value, but those mean other things, so leaving it raw is right)
- Line 38 · `@media (max-width: 53.75rem)`: the stage-tabs collapse point (no breakpoint token fits; media queries can't read tokens)
- Line 351 · `ScrollArea maxHeight={560}`: popup scroll height (P-8; Figma 804 has no token)
- Lines 362–363 · Skeleton shape sizes (24, 14, 12, 64)

### Gaps in the design system (tell the DS team)
- Result row (type icon, title + ID, second line, status): closest is SearchCard inside SearchModal, which holds one line only. The prototype builds `Row` from Icon + text + Indicator and hand-builds skeleton rows for it (rule 7.2 wants skeletons inside the owning component, which doesn't exist yet) (P-2).
- Global search layer (placement, focus, Esc, keyboard model): composed from Search + Popover inline + ChipRow + SearchModal + FilterPanel + RegionState (P-4). The Tab problem above is a reason for the kit to own this.
- Options with ids for aria-activedescendant: SearchModal options have none, so the active row is announced with IFS.announce (P-3, WCAG 4.1.2 risk).
- "Your searches" chip that both re-runs and removes: no Chip kind does both (P-5).

### Kit findings for the DS team (not prototype fixes)
- Selected type chip counter ("All 26") contrast 1.6:1 in Dark (#ccc on #fff) and 3.58:1 in Light, needs 4.5:1 (axe color-contrast on every typed state; `.is-selected > .ifs-selection-counter`). WCAG 1.4.3. PROBLEMS.md P-12 noted it for Dark only; it fails in Light too.

### Hand checks (by reading the code)
- Keyboard: see the Tab finding. Arrows move through rows, Enter opens, Esc clears text, then filters, then closes and returns focus to the nav bar's search button (works). With `#first` (no recent items) Tab works normally.
- Hover vs focus: keyboard-active and hovered rows look the same (P-6, kit).
- Colour alone: the matched part of a result is marked by colour only (text vs soft), as the kit's SearchCard does; it is extra, not essential information.
- Headings: one h1 "Your priorities"; the layer uses SearchModal titles. Fine.
- Static check: the 2 "clickable div" hits (lines 345, 379) are false positives: the onClick sits on a kit Button inside the div. "Ask Cooper", "Opening Cooper", "Condition: Poor" are names / filter values (fine).

### Fixed Dec 16
- Tab no longer switches types (P-15): every control is reachable by keyboard
- "Retry" → "Try again"
- Oxford commas in the placeholder and the first-visit text
- The new-tab hint shows ⌘Enter on Mac and Ctrl+Enter elsewhere
