# Nav bar and app shell, including page headers: problems and open points

- **Size:** Whole screen
- **Screens covered:** broad list page (Value › Strategy frameworks, PageHeader + DataTable), Plan folder page (PageHeader with tabs and search), inside a record (thin EntityHeader with back, title menu, status, stage progress, push and over panels, context bar), Explore map (EntityHeader variant="map", over panel, MapBar). Side nav folding, narrow nav (stages menu below 800), skip link, Display settings (theme, density, keyboard shortcuts), notification tray, Cooper orb vs context bar.
- **How to open:** `demo/patterns/app-shell/index.html`, screens by hash: `#list`, `#plan`, `#record`, `#map`. Add `~w760` (any width) to narrow the frame, `~light` for Light. Example: `#record~w760~light`.

## Owner flags

- **P-1 · Avatar (nav bar end) · Changed (M4, owner Dec 17): the initials open a user menu, User settings (the Settings page) then Sign out; the gear is gone.** Before (owner Dec 16): No account menu: the avatar is a button that opens the Settings page (side nav: Profile, Language and locale, Display and accessibility, Notifications, Cooper, Security and sessions). Built as `#settings`; Profile and Display and accessibility are filled in, the other pages show an empty state.
- **P-2 · Avatar as a trigger · Resolved with P-1.** With no menu there is no aria-expanded to carry: the kit Avatar with onClick is a real button named "Settings". No component change needed.
- **P-3 · Record page, panels · Resolved (owner Dec 16).** One right panel at a time: opening a panel closes the one that is open (Activity closes System confidence and back). A Drawer doesn't count: it can open over a right panel.

- **P-12 · Nav bar end · Settings (gear) and the Settings page · Changed (M4, owner Dec 17): the gear is no longer in the design; Display and accessibility is on the Settings page (User settings in the initials menu).** Before (owner Dec 16, keep as is): The gear stays and opens Display settings; the Settings page opens from the avatar. Both are already in use.

- **P-13 · Resolved (kit 2.1.1, F-1, owner Dec 16): the expanded side nav over the content is on the glass (--blur-glass; checked at 900 on `#record`).** Was: Below 1024, side nav expanded over the content · The content shows through it. The expanded rail is `--color-surface-elevation-1` (85% black) with no blur: the rule A13 glass in navigation.css covers over panels only, not the side nav. Text under it is readable through the nav (every screen, Dark). · Fix in the kit: give `.ifs-app-shell--nav-overlay .ifs-app-shell__side > :not(.ifs-sidenav--collapsed)` the same `backdrop-filter: blur(var(--blur-glass))` as over panels, or a solid fill. · Skipped this round: component change.

## Skipped: needs a component change

Component changes are on hold this round (owner Dec 16). Items that can only be fixed in a component are skipped, not worked around: P-7, P-10, P-13, and the Light contrast of SideNav section labels (kit finding below).

## Scope items not built

- **P-4 · Reflow at 320 · Checked (Dec 16).** `#list`, `#record`, `#settings` at 320: no sideways page scroll, axe clean. The table scrolls sideways (allowed, rule 3.23). The folded breadcrumb and the context bar are cut at 320: component behaviour, skipped with P-10.
- **P-5 · Utility order (settings, bell, avatar, search) · Documented in the kit only, nothing to decide here.**
- **P-6 · Backlog · Help menu, product switcher, shortcut overlay, global banner** are not in the kit and not in this prototype.

## Kit behaviour seen while building

- **P-7 · Partly resolved (kit 2.1.1, F-2, owner Dec 16): the fold point is now 1196, so a header with back, title, ID, status and the primary keeps its steps at 1440 with the side nav open; this `#record` header also has System confidence (needs about 1,365), so it still folds, as F-2 measured. Nothing to change here.** Was: EntityHeader at 1440 with the side nav open · StageProgress folds into "Progress: show steps". The header is under 1100 wide. · Most people on a laptop never see the steps. · Options: A) fold the record side nav by default on records; B) lower the fold point; C) accept. · Suggestion: ask the owner.
- **P-8 · Stat cards with the push panel open · They wrap 3 + 1.** · Fine, but the push panel squeezes the grid. · Suggestion: accept; note for page templates.
- **P-9 · Notification tray vs Cooper floating prompts · Resolved (Dec 16).** The floating prompts hide while the tray is open (AppShell `cooper.showPrompts`); the orb stays. Pattern-level, no component change.
- **P-10 · Resolved (kit 2.1.1, F-3, owner Dec 16): the folded trail has no fill or edge; "…" is a ghost S button (checked on `#record`).** Was: Breadcrumb in the record · draws a bordered box when it folds. · Looks heavier than the header. · Suggestion: check with the kit team.
- **P-11 · Global search · the nav bar's search button only shows a toast here.** The full pattern is in `../global-search/`.

## Accessibility

- axe (WCAG 2.2 A + AA) on `#list`, `#plan`, `#record`, `#map`, `#settings`, each in Dark and Light, and `#list`, `#record`, `#settings` at 320 wide: nothing found except one kit finding (SideNav section labels in Light, below).
- Keyboard: Skip to content, then the stages, search, settings, notifications, the avatar (Alex Rivera), then the side nav and the page. Enter on the avatar opens Settings; the tab title changes to "Profile – Settings – IFS Copperleaf".
- Not checked: a full screen reader pass, Windows high contrast.

## Alloy check (Dec 16)

```
Alloy check · app-shell (demo/patterns/app-shell/index.html) · 2026-12-16
Ready to share: yes

1 Tokens         0 to fix · 4 layout sizes (fine)
2 Components     0 to fix · 0 gaps (the account menu gap closed with P-1)
3 Accessibility  0 to fix (axe on 5 screens, Dark and Light, plus 320 + keyboard)
4 Content        0 to fix
```

### Fixed since Dec 15
- "Submit for review" → "Send for approval", toast "Sent for approval" (words.md)
- "Summarise" → "Summarize" (US spelling)
- Oxford commas in the tray empty state and the list description
- "It is" → "It’s" in the search toast
- Times are date-times formatted with `IFS.format.time` / `date`; spend and start are numbers and dates formatted with `IFS.format.money` / `date`, spend end-aligned
- The avatar is a plain kit button with the person's name (P-1, P-2)

### Word decision
- Resolved (owner Dec 16): the page is "Settings", not "Settings" (rule 8.9). The avatar keeps the kit's default name, the person's name, so it doesn't clash with the gear ("Settings").

### Layout sizes (fine)
- Table column widths and `rowHeight={52}`; map pin positions; the `~wNNN` frame width.

### Kit findings for the DS team (not prototype fixes; component changes are on hold)
- Light · SideNav section labels ("Library", "Ad hoc plans") below 4.5:1 (axe color-contrast, `.ifs-nav-subtitle__label`).
- `#record` · the folded StageProgress button's name doesn't contain its visible text (P-7).
- `#map` · `EntityHeader variant="map"` has no page title (h1).

### Lint
- `node tools/color-lint.mjs`: primitive 0, element 0, deprecated 0, role 0, raw 0 (1 held item is in another pattern's file).
- `node tools/check-direction.mjs`: 0 physical left / right declarations.

### Applied Dec 16 (kit 2.1.1)
- F-28: the record's EntityHeader uses `titleMenu` (Activity opens the Activity panel and closes System confidence, then Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).
- F-1 (P-13), F-3 (P-10) came with the kit; F-2 (P-7) partly, see above. The NavBar logo now links to Home by itself (kit, owner Dec 16; nothing to change here).
- F-14: the `#plan` table's Total spend uses `kind: 'currency'` instead of its own render. Resolved (kit 2.1.1, F-14, owner Dec 16).
- F-6: the tray's filter button no longer says tray filters aren't in the DS; it points to the Notifications pattern, which uses the kit's `filter` prop. Resolved (kit 2.1.1, F-6, owner Dec 16).
