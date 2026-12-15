# Activity, versions and Timeline · problems and open points

- **Pattern:** Activity, versions and Timeline (scope section "6. Activity, versions and Timeline")
- **Size:** Part of a screen
- **Screens covered:** framework library (`#library`), a framework on the map with the Activity panel (`#framework-fy27`, add `~activity` to open the panel), a version opened read-only (`#framework-fy27/<version>`), Compare with baseline (`#compare-fy27`), the Timeline page inside an investment (`#timeline`, `~approvals` for the Approval chain preset). Empty states: `#framework-cost` (no approval chain yet), `#framework-new` (no versions).
- **How to open:** `demo/patterns/activity/index.html`. Dark is the default; add `~light` to the address or use the gear in the nav bar (Display settings).

---

**P-1 · Activity panel, Versions with no versions · kit bug: empty list shows "No results for “”".**
With `versions={[]}` the panel shows the search no-result text with an empty query instead of an empty state. Why it matters: a new framework is the first thing every author sees. Options: (a) ActivityPanel shows a RegionState "No versions yet" when the list is empty and there is no query; (b) the pattern passes its own empty node. Suggestion: (a), in the kit.

**P-2 · Timeline page, Approval chain preset · approval stages as groups is not in the DS.**
Scope (Now, Partial) asks for stages grouped in the timeline, matching the approval table. ApprovalChain has no stage groups; the prototype uses one heading + one ApprovalChain per stage, in a "Not in DS" box. Why: the table (Workflow) has stages, the timeline doesn't, so the two disagree. Options: (a) `stages` prop on ApprovalChain, same shape as ApprovalChainTable; (b) keep headings in the page. Suggestion: (a).

**P-3 · ApprovalChain · no replaced-reviewer look.**
Scope asks for "replaced reviewer" in the history. Only ApprovalChainTable has `replaced`. Options: add `replaced` to ApprovalChain steps with the same avatar → avatar look. Suggestion: yes, same data shape as the table.

**P-4 · ApprovalChain · awaiting rows default to "Reject" / "Approve" buttons.**
Scope says no hard reject; the action words are Approve / Request revisions. The prototype sets `actions:false` (rule 14.9, display-only). Why: anyone reusing the default gets a "Reject" button. Suggestion: default to no actions; if actions stay, rename to Request revisions.

**P-5 · Restore and Duplicate · the design makes them the same.**
Both create a new framework from a version. The prototype follows that (Restore = "Restore as new draft"). Open question: should Restore make a new version of the same framework instead? Suggestion: Restore = new draft version of the same framework, Duplicate = new framework. Needs an owner decision.

**P-6 · Rename · message wording differs.**
The design says a *framework* with this name already exists; the kit says a *version*. Suggestion: the kit wording (it renames a version).

**P-7 · Compare with baseline · only designed for frameworks.**
Compare for an investment (the Timeline page) is not designed. The prototype only offers it from a framework. Open question for the owner.

**P-8 · Title ▾ · gallery and rule disagree.**
The gallery's framework map opens a menu from the title ▾; rule 12.1 says ▾ opens Activity directly. The prototype follows the rule. Suggestion: fix the gallery.

**P-9 · "Timeline page" · interpretation.**
Built as the Activity tab inside an investment, with Version history | Approval chain as the presets (SegmentedControl). Needs owner confirmation that this is the page meant.

**P-10 · Scope Now items not built.**
Activity panel tray colour (Partial) is left to the kit as is. Search works only inside the kit's ActivityPanel; the Timeline page has no search. Backlog items (load more, field-level diffs, export log) are not built.

**P-11 · Accessibility · to check by hand.**
(a) The version card ⋯ shows on hover; check it also shows on keyboard focus. (b) Check Esc and outside-click on the over panel return focus to the title ▾. (c) Relative times carry the full date in a tooltip; check it is reachable by keyboard.

**P-12 · Auto-reminders · timing contradicts itself (shared with Workflow).**
The design says once after 7 days in one place and days 3/5/7 in another; the approval chain notes say every N days, max 3. Needs one rule (tenant setting).

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · activity (demo/patterns/activity/index.html) · 2026-12-15
Ready to share: not yet (7 to fix)

1 Tokens         1 to fix · 6 layout sizes (fine)
2 Components     1 to fix · 2 gaps in the design system
3 Accessibility  0 to fix (axe on 7 screens/states, Dark and Light + keyboard walk + hand check)
4 Content        5 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#library`, `#framework-fy27`, `#framework-fy27/v3` (read-only version), `#compare-fy27`, `#timeline`, `#timeline~approvals`, `#framework-fy27~activity` (Activity panel open), each in Dark and Light. Keyboard: Tab walk in headless Chrome on 5 screens, plus the row ⋯ menu, the version "Open" modal and opening the Activity panel from the title ▾.

### To fix
- 1 · line 333 · `<strong>` in the "Not in DS" box has no text style → `className="t-label-l-medium"` (as in documents)
- 2 · lines 139–143, 316, 365 · Indicator `type` uses the old hue words (`green`, `orange`, `gray`) → `success`, `warning`, `neutral` (rule 1.1; `archive` is fine)
- 4 · line 171 · Risk coverage trend `${…} %` ("3 %") → a change in a percentage is in points: "3 pts" (rule 8.28; also no space before %)
- 4 · lines 177–178 · Sankey headers in ALL CAPS ("CURRENT", baseline names via `toUpperCase()`) → sentence case "Current", "Best in class" (rule 8.7: no ALL CAPS; the kit's "OBJ." / "MOD." abbreviations are its own convention)
- 4 · line 225 · "Published, archived and draft strategy frameworks" → "Published, archived, and draft strategy frameworks" (rule 8.40: Oxford comma)
- 4 · lines 172–173, 185–187 · money typed as strings ("$1.24B", "$1.27B", "2.5") → numbers formatted at render (rule 8.32)
- 4 · lines 105, 300 · sample comments start with "Please" ("Please check the capex split", "Please add the FY29 cost breakdown…"). They are people's own comments, so the rule doesn't strictly apply; still, keep sample data clean of words the rules list (rule 8.7) or leave as realistic user text (your call)

### Layout sizes (fine)
- `.timeline-col` `max-width: 40rem` (commented as layout)
- Node placement `calc(${i} * 15rem + var(--space-600))` with `insetInlineStart` (canvas geometry, logical)
- `CompareView height={520}`
- DataTable column widths 260 / 200 / 240
- `.page` max-width from `--layout-max-content-width(-wide)` (tokens)
- Sankey node `color: 'violet' | 'green'` (a kit prop value, api.md: `color?: violet|green`; check.mjs flags "green" as a colour name: false alarm)

### Gaps in the design system (tell the DS team)
- `#timeline~approvals` · approval stages as groups of the timeline: closest is ApprovalChain, which has no stages (P-2). Shown correctly as a dashed "Not in DS" box.
- ApprovalChain · no replaced-reviewer look (only ApprovalChainTable has `replaced`) (P-3).

### Kit findings for the DS team (not prototype fixes)
- Light · `#library` · SideNav section label "Library" (`.ifs-nav-subtitle__label`) 4.25:1, needs 4.5:1 (axe color-contrast, serious; WCAG 1.4.3). Same as table / app-shell / forms.
- Light · `#compare-fy27` · Sankey source bar label on the `violet` source (`#77517c`, black text) 3.25:1, needs 4.5:1 (axe color-contrast, serious; WCAG 1.4.3). Same on canvas `#flow`.
- ActivityPanel (`layout="overlay"`, role dialog): opening it from the title ▾ with Enter leaves focus on the trigger; the panel is rendered last, so Tab goes on through the page (Framework map, collaborators…) and reaches the panel only after the context bar. Rule 9.17 (focus its title on open); WCAG 2.4.3. Esc closes it and focus stays on the page (fine).
- Sankey (`#compare-fy27`): every node is its own tab stop (about 26 stops) → rule 9.15 (one tab stop per chart plot, arrows inside). Focus ring is visible on each.
- StageProgress (`#timeline`): truncated step labels "Long term planning", "Short term planning" are tab stops (span, for the tooltip). Intended by the kit; noting it.

### Hand checks
- Keyboard walk (Dark): order follows the screen on every screen: skip link → nav bar → side nav → page top → filter tabs → search → column filters → rows (each row and its ⋯ reachable, rule 9.20) → context bar. The skip link is the first stop (rule 9.16).
- Row ⋯ menu: Enter opens it with focus on the first item, arrows move (disabled Compare is skipped), Esc returns focus to "Row actions".
- Version "Open" (Timeline): Enter opens the modal with focus on its title (rule 9.17); Esc returns focus to the trigger.
- PROBLEMS.md P-11 answered: (a) the version ⋯ ("Version 3 actions") is in the tab order; (b) Esc closes the over panel, but focus doesn't return to the title ▾ because it never left it (see the ActivityPanel finding); (c) relative times are `<time>` tab stops with the date tooltip.
- NodeCards and the Smart search field showed no outline on the element itself; screenshots confirm the focus ring is drawn on the card / field wrapper. Fine.
- Colour alone: statuses carry words; the read-only version has "Read-only" in its status.
- Headings: stage headings on `#timeline~approvals` are h2 (styled h4) under the page h1: fine.
- Static check: 4 Title Case hits are record names ("FY26 Strategy framework", "North substation upgrade") or "Draft" as a status name: fine.
- Word list: "baseline" (Compare with a baseline) hits the "as requested" entry, but here it is the compare baseline, a different meaning: fine.


### PROBLEMS.md notes
- P-11 can be closed for (a) and (c); (b) becomes the ActivityPanel focus finding above.
- Add the two Light contrast findings (kit) to the accessibility section.

Fix the 7 items now?
