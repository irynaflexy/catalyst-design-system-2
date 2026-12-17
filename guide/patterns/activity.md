# Activity, versions and Timeline

- **Eyebrow:** Patterns · Records
- **What it's for:** a record's history: its saved versions and its approval chain, and what you can do with an older version.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/activity/index.html` (`#library`, `#framework-fy27` with `~activity` for the panel, `#framework-fy27/v3` for a version opened read-only, `#compare-fy27`, `#timeline` with `~approvals` for the Approval chain preset; empty states `#framework-new` and `#framework-cost`; `~light` for Light, or User settings in the initials menu)

## 1. When to use

Use it on every record that keeps versions (a strategy framework, an investment): people check what changed, who changed it and who approved it, and go back to an older version.

There are two ways in, both showing the same history:

- the **Activity panel** (`ActivityPanel`), a docked panel 380 wide (the page shrinks beside it; ACT-DOCK, owner Dec 17), from the title ▾ in the record's header or from a row's ⋯ › Activity in a library table;
- the **Timeline page**, the Activity tab inside a record, with two presets: Version history and Approval chain.

Don't use it for the notifications of the whole product (use Notifications), for comments on one item (use Comments), or for the approval chain people act on, with Push and notes (that is `ApprovalChainTable`, Workflow pattern). Here the approval chain is display-only history (rule 14.9).

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**.

## 3. Parts

1. **Entry points.** The title ▾ in `EntityHeader` (opens the title menu, Activity first; Activity opens the panel, rule 12.1, F-28) and the row ⋯ menu in a library `DataTable` (Activity, Compare, Duplicate, Rename).
2. **Activity panel** (`ActivityPanel`, `layout="docked"` in the AppShell `panel` slot: a push panel, the content shrinks and reflows beside it, rule 3.18; ACT-DOCK, owner Dec 17). Same fill as the notification tray, slides in, ✕ closes. Header "Activity" and ✕, the view switch, the Cooper search, then the list. One right panel at a time (rule 3.18).
3. **View switch** (`SegmentedControl` M: Version history | Approval chain). Only when the record has both: a record with no approval chain (a study) opens straight on Version history with no switch.
4. **Cooper search** (`Search cooper`). Filters the list in place: by author, date, status or what changed. The result is the same list with fewer items, not a chat answer.
5. **Version entry** (`VersionEntry`). Title and the Current badge, the change note, the person who made the last change, the time; the caret opens the version's full activity log; ⋯ holds Compare, Duplicate, Rename and Restore.
6. **Activity log** (`Timeline` items in the entry). One row per event: person or Cooper, the event type (Comment, Action, Auto-action), role, text, time.
7. **Approval chain** (`ApprovalChain`, `actions: false`). One row per reviewer: avatar, name, role, state (approved, awaiting, rejected with the comment, not started), date. Display-only.
8. **Compare view** (`CompareView`). The version against a baseline: stat cards with the change, then the flow from goals to measures.

## 4. Kinds

| Where | Shows |
|---|---|
| Activity panel, from a library row or the title ▾ | Version history and Approval chain behind the switch, with search |
| Activity panel, record with no approval chain | Version history only, no switch |
| Timeline page (Activity tab in a record) | The same history on the page: Version history or Approval chain preset, approval stages as headings |
| Version opened read-only | The record as it was saved, with "Read-only" in its status; Restore to change it |
| Compare with a baseline | The current version against an older version, best in class or the peer average |

## 5. How it works

1. **Open a version.** Click the card or its name: the version opens read-only. No confirmation: opening changes nothing.
2. **See what happened in a version.** The caret on the card opens its activity log, newest first.
3. **Compare.** ⋯ › Compare: a non-current version is compared with the current one; the current version is compared with the one before it.
4. **Duplicate.** ⋯ › Duplicate makes a new framework in Draft from that version: a new record, not a new version. The toast names it.
5. **Restore.** ⋯ › Restore asks first ("Restore this version?"), then makes a new draft version of the same framework from that version, which goes through approval again (F-25). The original history doesn't change; nothing is rolled back in place.
6. **Rename.** ⋯ › Rename (or double-click the title) turns the name into a field with ✕ and ✓. Enter or ✓ saves, Esc or ✕ cancels. A name that already exists keeps the field open: red field, ✓ disabled, and the message "A version with this name already exists". After saving, the toast offers Undo, which puts the old name back. Rename changes only the version's name, never the framework's.
7. **Search.** Type or ask by voice in the panel's search; the list keeps only the matches. No match shows "No results for “query”" with suggested questions.

## 6. States

- **No versions yet** (a new framework, `#framework-new`): the panel shows "No versions yet" with no search (K9, kit 2.1.1).
- **No approval chain yet** (`#framework-cost`): "No approval chain yet", approvers appear after the framework is sent for approval.
- **Approval chain:** no one has approved yet, in progress, rejected (with the reviewer's comment), all approved.
- **Search:** results, and no results with suggested questions.
- **Read-only:** a version opened from the history, and Active or Archived records (Download stays).
- Every state in Dark and Light.

## 7. Narrow screens

- The Activity panel is 380 wide and docked: from md (1024) up the content shrinks beside it. Below md it does what every push panel does (rule 3.18): it sits over the end of the content, never wider than the content area.
- The Timeline page column is at most 640 wide (a readable list) and fills the width below that.
- At 375 the library table scrolls sideways inside its card (rule 3.22); the page doesn't.

## 8. Accessibility

- The ▾ and the row ⋯ › Activity are buttons; Esc and ✕ close the panel.
- On each version card the title is the one button that opens it (named "Open Version 3 (read-only)"); the caret ("Show activity of Version 3") and ⋯ ("Version 3 actions") are their own tab stops and show on keyboard focus, not only on hover.
- Times are `<time>` elements with the exact date in a tooltip that keyboard focus opens too.
- States never rely on colour alone: approved, awaiting and rejected have their words, and the read-only version says "Read-only".
- The approval stages on the Timeline page are h2 headings under the page h1.
- Known kit issue: opening the panel from the ▾ leaves focus on the ▾, so keyboard users reach the panel only after the context bar (rule 9.17; logged in `PROBLEMS.md`).

## 9. Writing

- Version names say what changed: "Grid resilience pass", not "New version".
- Change notes are one sentence, past tense: "Adjusted the reliability KPI thresholds."
- Relative time up to a week ("3 hours ago", "6 days ago"), then the date ("Dec 2, 2026"); the exact time is in the tooltip.
- Restore and Duplicate say what they make: "Version 2 restored as a new draft", "Duplicated as “Copy of FY27 Strategy framework”".
- Rename error: "A version with this name already exists".
- Empty approval chain: "No approval chain yet" and what happens next.

## 10. Do and don't

- **Do** open a version straight away on click. **Don't** ask "Open Version 2?": opening changes nothing (rule 8.24).
- **Do** offer Undo after Rename. **Don't** confirm a rename: it is easy to undo.
- **Do** ask before Restore. **Don't** restore in place: Restore makes a new draft, so the history stays true.
- **Do** keep the approval chain in the panel display-only. **Don't** add Push or Approve here: people act on the chain in `ApprovalChainTable` (rule 14.9).
- **Do** hide the view switch when a record has no approval chain. **Don't** show an Approval chain view that can never fill up.

## 11. Rules

- 12.1 (the title ▾ opens the title menu; its Activity item opens the Activity panel), 3.18 (one right panel at a time)
- 14.9 (`ApprovalChain` is display-only history; the chain people act on is `ApprovalChainTable`)
- 3.18 (push panels; one right panel at a time), 9.17 (focus on open), 8.24 (confirm only what can't be undone), 8.28 (percentage changes in points), 8.32 (numbers formatted at render), 8.40 (Oxford comma), 2.9 (sentence case)

## 12. Related and later

- **Related:** Table (library rows and their ⋯ menu), Workflow (the approval chain people act on, Push and reminders), Comments, Notifications, Documents.
- **Later (Backlog):** load more for long logs, field-level differences inside a version, export of the activity log. Compare for an investment is not designed yet.
