# Notifications: problems and open points

- **Size:** Small
- **Screens covered:** one investment page with inline notifications (info with Restore version, error "can't be submitted yet", warning "over the cap"), toasts (plain, Undo, avatar, error with Try again, warning), and the notification tray from the bell (tabs, grouped items, Cooper summary group, Mark all as read, empty state).
- **How to open:** `demo/patterns/notifications/index.html`; `#light` for Light. Use the "Try the messages" buttons; the bell opens the tray.

## Owner flags

- **P-1 · InlineNotification · Still closable by default in the kit (known fix CO-6).** The rule says inline notifications stay until the problem is fixed; the prototype passes `closable={false}` on every one. · Anyone who copies the kit default gets an × that hides a real problem. · Options: A) default `closable` to false; B) keep and document. · Suggestion: A (CO-6).
- **P-2 · Success messages · Success is a toast, never inline** (kit decision). Followed in the prototype: Save and Defer are snackbars (TOAST-P, Dec 17: your own action), the approval is a toast notification. Nothing to decide; listed so reviewers don't add inline success.

## Not in DS (shown as dashed boxes)

- **P-3 · Resolved (kit 2.1.1, F-5, owner Dec 16): "Run an optimization (progress)" starts a kit progress toast (counts up, Cancel works, result toast at the end).** Was: Toast · No progress toast for long jobs (what is running, how far, Cancel; rule 8.23 asks for one after 10 s). · Optimizations and imports have no feedback. · Suggestion: add a progress variant to IFS.toast.
- **P-4 · Resolved (kit 2.1.1, F-4, owner Dec 16): "Show 5 toasts at once" shows 3 and the kit's "+2 more".** Was: Toast stack · No limit on how many toasts show at once. Warning and error toasts stay until closed, so several can fill the screen edge. · Suggestion: cap at 3, older ones fold into "+n more".
- **P-5 · Tray filter · Resolved (Dec 16): built from kit parts, following the flow design (section 10).** One button opens one popover with Sort by (Newest first, Oldest first, Unread first), Date (Last 30 days, All time, This week, Today, or a custom period), Product area, Work items (searchable, grouped by work type), Read status and From. Filters combine with AND, apply at once, Clear all resets; defaults don't count. A group shows when one of its updates matches and lists only those. No matches: an empty state with Clear all. Built with `FilterPanel kind="fields"`, `Select`, `Chip`, `DatePicker range`, `MultiSelect searchable`.
- **P-6 · Backlog · Notification preferences link in the tray.**

## Figma vs kit

The kit won where they differ (logged here, nothing to build):
- **Toast timing:** the flow design says 8 s and one toast at a time in a queue, oldest first; the kit has 5 to 7 s (10 s with an action) and one stack, newest on top.
- **Applied filters as chips under the tabs** (with ✕ and Clear all): the kit says applied filters never show as chips (SR-4). The filter button's dot shows that filters are on; Clear all sits in the popover.
- **Work items and From start with everyone checked** ("All work items", "Anyone"): kit `MultiSelect` starts empty, so empty means all (said in the field's description).
- **Avatar menu → Notifications:** decided Dec 16 in Nav bar and app shell: the avatar opens Settings; there is no avatar menu.
- **Date range format dd.mm.yyyy:** the kit formats dates by locale (`IFS.format.date`).

## Skipped: needs a component change

Component changes are on hold this round (Dec 16). Logged, not worked around:
- P-1 (InlineNotification closable by default). P-3 and P-4: resolved (kit 2.1.1, F-5 / F-4, owner Dec 16).
- **P-9 · Resolved (kit 2.1.1, F-6, owner Dec 16): the FilterPanel goes in NotificationTray's `filter` prop (filterOpen / onFilterOpenChange); the hand placement is gone.** Was: Tray filter button · No anchor for a popover. `NotificationTray` takes `onFilter` but has no slot for the popover, so the prototype places `FilterPanel` under the button by hand and draws it inside the tray (otherwise a click in it closes the tray as an outside click). Suggestion: a `filter` prop (node) that the tray opens in its own Popover.

## Kit behaviour seen while building

- **P-7 · Toast over the tray · Resolved (Dec 16, from the flow design).** No toast while the tray is open: the new card lands on top, unread, and the bell gets no dot. In the prototype "Someone approves it in 3 s" lets you open the tray first.
- **P-8 · Disabled "Defer to FY29" · Resolved.** Both buttons pass `disabledReason="Already deferred to FY29"`, so a reason shows.

## Accessibility

- axe (WCAG 2.2 A + AA) on the first screen and `#light`, and with the tray and the sort & filter open in Dark and Light: nothing found.
- Not checked: screen reader announcements of toasts (IFS.toast uses a live region), focus return after a toast's action.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · notifications (demo/patterns/notifications/index.html) · 2026-12-15
Ready to share: not yet (4 to fix)

1 Tokens         0 to fix · 0 layout sizes
2 Components     0 to fix · 3 gaps in the design system
3 Accessibility  0 to fix (axe on 1 screen + 2 open states, Dark and Light + hand check)
4 Content        4 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). One screen; open states checked: notification tray open; all three inline notifications plus an error toast showing.

### To fix
- 4 · line 120 · "Submit for review" → "Send for approval" (words.md: Send for approval, never Submit; rule 8.11)
- 4 · lines 39–53, 105 · times typed as text and mixed 12 / 24 hour ("11:20", "8:45", "14:30") → keep a date-time and render with `IFS.format.time` / `relative` (en-US gives "2:30 PM"; rules 8.30, 8.32)
- 4 · lines 44, 68 · no Oxford comma: "Cost, timing and scope changed", "your work, mentions and follows" → "Cost, timing, and scope changed", "…mentions, and follows" (rule 8.40)
- 4 · lines 105, 114 · record names in messages without curly quotes: "Taylor Kim approved North substation upgrade", "Site survey.pdf wasn’t uploaded" → "…approved “North substation upgrade”", "“Site survey.pdf” wasn’t uploaded" (rule 8.33)

### Gaps in the design system (tell the DS team)
- Toast · progress toast for a long job (what is running, how far, Cancel): closest is IFS.toast, which has no progress variant (P-3).
- Toast stack · a limit on how many toasts show at once: IFS.toast has no cap (P-4).
- Notification tray · what the filter button opens: NotificationTray has `onFilter` but no filter content (P-5).
All three are shown correctly as dashed "Not in DS" boxes (`ifs-grid` / `ifs-span-4` used for layout only, allowed).

### Kit findings for the DS team (not prototype fixes)
- None new from axe on this page. Known: InlineNotification closable by default (P-1, CO-6); toast over the tray (P-7).

### Hand checks (by reading the code)
- Keyboard: all triggers are kit Buttons; toasts and the tray are kit components (Esc closes the newest toast; the tray returns focus to the bell). Not checked: screen-reader announcement of toasts (kit live region), focus return after a toast action (as PROBLEMS.md says).
- Colour alone: inline notifications and toasts have icon + title; the status Indicator in the header has a word.
- Headings: h1 (EntityHeader) → h2 "Try the messages" → h2 "Not in the DS yet". In order.
- Disabled "Defer to FY29" buttons have `disabledReason` (focusable, tooltip).
- Static check: 3 "Not in DS" placeholders (expected); 10 "Title Case" hits are people's names and "Opening Cooper" (fine). The "Try the messages" buttons ("Someone approves it", "An upload fails", …) are prototype controls, not product copy.


### PROBLEMS.md notes
- P-8 is out of date: both "Defer to FY29" buttons now pass `disabledReason="Already deferred to FY29"` (lines 119, 152), so a reason is shown.

### Fixed Dec 16
- "Submit for review" → "Send for approval" (and the error "can’t be sent for approval yet")
- Times are date-times through `IFS.format.time` / `date`
- Oxford commas in the Cooper group and the tray empty state
- Record and file names in messages in curly quotes
- axe on the first screen and `#light`: nothing found

### Applied Dec 16 (kit 2.1.1)
- F-5: progress toast (P-3). F-4: toast cap (P-4). F-6: tray `filter` prop (P-9). The "Not in the DS yet" section is gone.
- F-28: the EntityHeader title ▾ is a `titleMenu` (Activity, Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).
