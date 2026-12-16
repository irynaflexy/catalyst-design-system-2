# Nav bar and app shell, including page headers: problems and open points

- **Size:** Whole screen
- **Screens covered:** broad list page (Value › Strategy frameworks, PageHeader + DataTable), Plan folder page (PageHeader with tabs and search), inside a record (thin EntityHeader with back, title menu, status, stage progress, push and over panels, context bar), Explore map (EntityHeader variant="map", over panel, MapBar). Side nav folding, narrow nav (stages menu below 800), skip link, Display settings (theme, density, keyboard shortcuts), notification tray, Cooper orb vs context bar.
- **How to open:** `demo/patterns/app-shell/index.html`, screens by hash: `#list`, `#plan`, `#record`, `#map`. Add `~w760` (any width) to narrow the frame, `~light` for Light. Example: `#record~w760~light`.

## Owner flags

- **P-1 · Avatar (nav bar end) · Resolved (owner Dec 16).** No account menu: the avatar is a button that opens the User settings page (side nav: Profile, Language and locale, Display and accessibility, Notifications, Cooper, Security and sessions). Built as `#settings`; Profile and Display and accessibility are filled in, the other pages show an empty state.
- **P-2 · Avatar as a trigger · Resolved with P-1.** With no menu there is no aria-expanded to carry: the kit Avatar with onClick is a real button named "User settings". No component change needed.
- **P-3 · Record page, panels · Resolved (owner Dec 16).** One right panel at a time: opening a panel closes the one that is open (Activity closes System confidence and back). A Drawer doesn't count: it can open over a right panel.

- **P-12 · Nav bar end · Settings (gear) and User settings overlap.** The gear opens a Display settings dialog (theme, density, shortcuts); the same options now live in User settings › Display and accessibility, and the Figma nav bar shows no gear. · Options: A) the gear opens system settings (admin), Display moves to User settings only; B) remove the gear; C) keep both. · Skipped this round (owner Dec 16): any option needs a NavBar component change, and component changes are on hold. The gear stays as it is.

## Skipped: needs a component change

Component changes are on hold this round (owner Dec 16). Items that can only be fixed in a component are skipped, not worked around: P-7, P-10, P-12.

## Scope items not built

- **P-4 · Reflow at 320 (scope: Partial) · Not checked below 600.** The nav folds to the Menu below 800 and pages reflow at 600; 320 was not tested. · Suggestion: test with the kit team.
- **P-5 · Utility order (settings, bell, avatar, search) · Documented in the kit only, nothing to decide here.**
- **P-6 · Backlog · Help menu, product switcher, shortcut overlay, global banner** are not in the kit and not in this prototype.

## Kit behaviour seen while building

- **P-7 · EntityHeader at 1440 with the side nav open · StageProgress folds into "Progress: show steps".** The header is under 1100 wide. · Most people on a laptop never see the steps. · Options: A) fold the record side nav by default on records; B) lower the fold point; C) accept. · Suggestion: ask the owner.
- **P-8 · Stat cards with the push panel open · They wrap 3 + 1.** · Fine, but the push panel squeezes the grid. · Suggestion: accept; note for page templates.
- **P-9 · Notification tray vs Cooper floating prompts · The tray covers the Cooper prompts.** · Suggestion: hide the floating prompts while a right overlay is open.
- **P-10 · Breadcrumb in the record · draws a bordered box when it folds.** · Looks heavier than the header. · Suggestion: check with the kit team.
- **P-11 · Global search · the nav bar's search button only shows a toast here.** The full pattern is in `../global-search/`.

## Accessibility

- axe (WCAG 2.2 A + AA) on `#list`, `#record`, `#map~light`: nothing found.
- Not checked: screen reader pass, 320 reflow, Windows high contrast. P-2 is a known issue.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · app-shell (demo/patterns/app-shell/index.html) · 2026-12-15
Ready to share: not yet (7 to fix)

1 Tokens         0 to fix · 4 layout sizes (fine)
2 Components     0 to fix · 1 gap in the design system
3 Accessibility  1 to fix (axe on 4 screens + 3 open states, Dark and Light + hand check)
4 Content        6 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#list`, `#plan`, `#record`, `#map`; open states checked: notification tray, account placeholder, System confidence push panel.

### To fix
- 3 · line 106 · the avatar's `label="Account: Alex Rivera"` does not contain its visible text "AR" (axe label-content-name-mismatch, serious, every screen, both themes; WCAG 2.5.3 Label in Name) → drop the custom `label`, or pass the person through `NavBar user={USER}` as the other prototypes do (their avatars pass axe). Belongs with P-1 / P-2.
- 4 · line 246 + toast · "Submit for review" / "Submitted for review" → "Send for approval" / "Sent for approval" (words.md: Send for approval, never Submit; rule 8.11)
- 4 · line 165 · prompt "Summarise the FY28 draft" → "Summarize the FY28 draft" (US spelling, rule 8.9)
- 4 · lines 87, 168 · no Oxford comma: "your work, mentions and follows", "Published, draft and archived" → "…mentions, and follows", "Published, draft, and archived" (rule 8.40)
- 4 · lines 76–78, 226–229 · times typed as text ("11:20", "9:40", "Today, 11:20") → keep a date-time and render with `IFS.format.time` / `relative` (en-US gives "11:20 AM"; rules 8.30, 8.32)
- 4 · lines 189–192 · sample spend and start typed as strings ("$2.6M", "Jul 2027") → numbers and dates formatted at render with `IFS.format.money` / `date` (rule 8.32)
- 4 · line 118 · toast description "It is its own pattern: Global search." → "It’s its own pattern: Global search." (short forms, voice)

### Layout sizes (fine)
- Table column widths (200, 136, 120, 160) in DataTable / Table `columns`
- Table `rowHeight={52}` (kit prop in px)
- Map pin positions `left: p.x, top: p.y` (data coordinates on the canvas)
- `~wNNN` frame width (`IFS.remOf(w)`), prototype control

### Gaps in the design system (tell the DS team)
- Nav bar end · account menu on the avatar (name and role, theme, density, shortcuts, sign out): closest is Menu / Popover, but the Avatar can't be their trigger (P-1, P-2). Shown correctly as a dashed "Not in DS" box.

### Kit findings for the DS team (not prototype fixes)
- Light · SideNav section labels ("Library", "Ad hoc plans") 4.25:1 on the side nav surface, needs 4.5:1 (axe color-contrast; `.ifs-nav-subtitle__label` uses `--color-text-group-title`, 12px bold uppercase). WCAG 1.4.3. Same on table and forms.
- `#record` · EntityHeader folded StageProgress button: aria-label "Progress: show steps" doesn't contain its visible text (axe label-content-name-mismatch, both themes; WCAG 2.5.3). Happens at 1440 with the side nav open (P-7).
- `#map` · no h1: EntityHeader `variant="map"` renders no page title, so the screen's only heading is the panel's h2 "Assets" (CHECK: one page title). Needs a title (visible or visually hidden) in the map header.
- Avatar as a trigger can't carry aria-expanded (P-2, WCAG 4.1.2): already in PROBLEMS.md.

### Hand checks (by reading the code)
- Keyboard: every control is a kit component; the account placeholder closes on Esc and returns focus to the avatar. Order follows the screen.
- Icon-only buttons: kit NavBar / SideNav / IconButton supply names and tooltips; the section "+" actions have labels.
- Colour alone: statuses are Indicators with words; map pins carry "High / Medium / Low risk" in their label and in the tree.
- Headings: SideNav title (h2) comes before the page h1 on list pages (kit order); `#map` has no h1 (above).
- Static check: 1 "Not in DS" placeholder (expected); 3 "Title Case" hits are people's names (fine).


### PROBLEMS.md notes
- Says axe found nothing on `#list`, `#record`, `#map~light`; this run finds the avatar label (prototype) plus the two kit items above. Update the Accessibility section.

Fix the 7 items now?
