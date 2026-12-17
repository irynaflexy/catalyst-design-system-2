# Workflow · problems and open points

- **Pattern:** Workflow (scope section "8. Workflow")
- **Size:** Part of a screen
- **Screens covered:** one framework through one flow. `#shape` Trace report after a change on the map (Undo). `#review` System confidence on the Review step, Evidence chain from the panel and from the summary, Send for approval (shows the first open item until all are done, then a confirm). `#reviewer` Readiness evaluation, Approval chain popover and full screen, Approve / Request revisions with Undo (`~blocked` = budget exceeded case). `#owner` Approval chain table as a pushed sidebar (notes, Remind, replaced reviewer), Publish gate, Schedule publish. `#side` the four surfaces side by side with a comparison table.
- **How to open:** `demo/patterns/workflow/index.html`. The "Prototype flow" strip above the app walks the steps and switches who you are (it is not product UI). Dark is the default; `~light` in the address or User settings in the initials menu.

---

**P-1 · System confidence, Trace report, Readiness evaluation, Evidence chain · OWNER FLAG**

> System confidence, Trace report, Readiness evaluation and Evidence chain overlap. The owner wants them aligned, simplified and combined where possible. Review them together before building each one.

The prototype shows them in one flow (steps 1–3) and side by side (`#side`) with the same findings. The wildfire weighting appears in all four.

| | Trace report | System confidence | Readiness evaluation | Evidence chain |
|---|---|---|---|---|
| Who | Author | Author | Reviewer | Anyone |
| When | Right after a change the system thinks is wrong | Review step, before sending | Approve step | On demand, on a value Cooper wrote |
| Where | Drawer over the canvas or a sidebar | Pushed side panel | Pushed side panel | Floating drawer (over) |
| Readiness % + gates | — | Yes, 4 gates | Yes, same 4 gates (set changes 40% → 100%) | — |
| Issue list, one at a time | Errors / Warnings / Notes | Open questions / Warnings | — (expandable fact sections) | — |
| Solutions + Cooper's pick | Yes | Yes, same cards | — | — |
| Its own % | — | Readiness | Readiness | Cooper's confidence, zones Reject / Review / Approve |
| Closes | Only when resolved, or Undo | Collapses | Collapses | ✕ / Esc |

**Where they overlap**
- System confidence and Readiness evaluation: same panel slot, same readiness % and gates header, same footer prompts. One is "fix it", the other "read it and decide".
- Trace report reuses System confidence's issue cards, solutions, counter and ‹ › walk; only the kinds differ (errors/notes vs questions) and the hide rule for the segmented control.
- The same finding changes name by surface: warning (trace) → open question (confidence) → flagged risk (readiness) → rationale (evidence).
- Two different percentages sit next to each other: readiness % (how many gates pass) and Evidence confidence % (how sure Cooper is). Evidence's zone words Reject / Review / Approve collide with the approval words.

**Options**
- **A · One "Readiness" panel with modes.** Author mode = walkthrough with solutions (today's System confidence). Reviewer mode = read and decide, with fact sections (today's Readiness). Trace report = the same panel opened by a change, with that change's items on top and Undo. Evidence stays a per-value drawer; its zones become Low / Medium / High confidence. Two surfaces instead of four.
- **B · Merge System confidence + Trace report only.** One issue list with kinds Errors / Questions / Warnings / Notes; keep Readiness for reviewers but share one gates header component. Evidence zones renamed. Three surfaces.
- **C · Keep four, align them.** One kind vocabulary, one hide rule, one gates header, one name per finding across surfaces, Evidence zones renamed. Least work, overlap stays.

**Suggestion:** A as the target, B as the first step (it is mostly a merge of two components that already share cards). Rename the Evidence zones now in any option.

---

**P-2 · Schedule publish · designed, never built.**
Scope: No, Now only if a launch screen needs it. The prototype puts it in the Publish split button and opens a "Not in DS" modal. Missing: a date + time form and a "Scheduled · date" status. Suggestion: keep out of launch; if needed, DatePicker + TimePicker in a Modal and a new status.

**P-3 · TableReview · no Load more in a long group.**
Scope (Partial): grouped from → to with Load more. Groups and from → to exist; Load more doesn't. Shown as a "Not in DS" box. Suggestion: a Load more row per group, same as the Table pattern.

**P-4 · Context bar height has no token.**
The Evidence chain opened from a side panel must end one float inset above the context bar; the prototype uses 2.5rem with a comment. Suggestion: `--layout-context-bar-height` in the kit.

**P-5 · Evidence chain from a side panel · placement not in the kit.**
EvidenceChainDrawer floats over the canvas; opened from System confidence or Readiness it should take the panel's place. The prototype positions it in the page. Suggestion: an `anchor="panel"` placement in the kit.

**P-6 · Wording · "Info requested" vs "Revisions requested".**
The design uses both. The prototype uses Request revisions / Revisions requested / Needs revision (scope wording). Suggestion: drop "Info requested".

**P-7 · Toast duration · 5 s in one design, 4 s in another.**
The prototype uses the kit default. Suggestion: one value, in the kit.

**P-8 · Approval chain filter · two filters.**
The design has filter chips and the kit table has the Person column filter (shown with more than 3 approvers). Suggestion: keep the column filter only.

**P-9 · Reminders · interval unclear.**
Remind once per 24 h works (kit). Auto-reminders (tenant setting) are described as every 7 days in one place and days 3/5/7 in another, and "every N days, max 3" in the notes. Not built. Needs one rule.

**P-10 · Readiness · gate set changes between states.**
At 40% the design shows "Budget envelope" as a gate; at 100% it shows "Risk balance". The prototype copies that. Gates should be the same list in every state. Open question for the owner.

**P-11 · Scope Now items not built.**
Auto-reminders (see P-9). Schedule publish (P-2, by scope). Backlog (delegate, due dates, bulk approve, withdraw, rate evidence) and Not needed (hard reject, routing conditions) are not built.

**P-12 · Accessibility · to check by hand.**
(a) Send for approval with open items moves focus to the first open item and announces the count; check with a screen reader. (b) Trace report can't be closed, only collapsed: check it never traps focus. (c) The approval chain popover: check Esc and focus return to the "Approval chain" button. (d) Evidence drawer from the panel returns focus to the panel's Evidence button (built); check in the summary too. (e) The SplitButton disabled reason must be reachable by keyboard.


## Open questions handed to the pattern team (Dec 16)

These are about how the pattern behaves or what it builds for launch, so the pattern team decides them. Each has the design system team's suggested answer as a starting point. If an answer needs a colour, token or component look to change, raise it as a proposal.

- **G12-A · End a long TableReview group with Load more instead of drawing every row?** Suggested: Yes: Secondary S, new rows announced politely.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · workflow (demo/patterns/workflow/index.html) · 2026-12-15
Ready to share: not yet (8 to fix)

1 Tokens         1 to fix · 6 layout sizes (fine)
2 Components     1 to fix · 4 gaps in the design system
3 Accessibility  1 to fix (axe on 6 screens + 2 open states, Dark and Light + keyboard walk + hand check)
4 Content        5 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#shape`, `#review`, `#reviewer`, `#reviewer~blocked`, `#owner`, `#side`; open states: Evidence chain from the summary (`#review`), Approval chain popover (`#reviewer`); each in Dark and Light. Keyboard: Tab walk on `#shape`, `#review`, `#reviewer`, `#owner`, plus Send for approval, the Evidence button, the Approval chain popover, the Approve split menu, a Trace report solution and the prototype strip tabs.

### To fix
- 1 · lines 197, 371 · `<strong>` in the "Not in DS" boxes has no text style → `className="t-label-l-medium"` (2 places)
- 2 · line 96 · Indicator `type` uses the old hue words (`gray`, `orange`, `red`, `blue`, `green`) → `neutral`, `warning`, `danger`, `info`, `success` (rule 1.1)
- 3 · line 394 · `#side` · the four panel titles ("1 · Trace report" …) are `<div className="t-heading-h4-semibold">`, styled as headings but not headings → `<h3>` under the "Four verdicts on one framework" h2 (rule 9.5; WCAG 1.3.1)
- 4 · lines 153, 173, 328 · UK spelling "programme" ("safety programme", "Grid hardening programme", placeholder "…wildfire programme") → "program" (rule 8.9: US spelling; "program" is the word-list term)
- 4 · lines 175–176 · changes "-$1.3M", "-$0.6M" use a hyphen → true minus "−$1.3M", best via `IFS.format.change` (rule 8.25)
- 4 · line 190 · "raises Reliability’s influence by 18%, lowers Safety’s by 7% and changes the value…" → "…by 7%, and changes…" (rule 8.40: Oxford comma); same on line 401 "align, simplify and combine" → "align, simplify, and combine"
- 4 · lines 128–140, 166–179 · money and counts typed as strings ("$2.24B", "$3.1M", "+$1.3M", "1,621") → numbers formatted at render (rule 8.32)
- 4 · lines 139, 168 · "Funding-tier changes" hits the word list ("tier" → "planning group"). If a funding tier is the same idea as a planning group, use that term; if not, confirm the term with the word-list owner (rule 8.43)

### Layout sizes (fine)
- `.panel-box` `height: 44rem` (commented: the four panels line up)
- `.strip-tabs` `flex: 1 1 30rem` (commented)
- `maxWidth: '72ch'` on the `#side` intro
- Node placement `calc(N * 18rem + var(--space-600))`, `${i} * 6rem` with `insetInlineStart` (canvas geometry, logical)
- `Table rowHeight={48}` (kit prop in px)
- `.evidence-over-panel` `bottom: calc(2.5rem + var(--layout-float-inset))`: 2.5rem is the context bar height, which has no token (gap below, P-4)

### Gaps in the design system (tell the DS team)
- `#review` · TableReview has groups and from → to but no Load more for a long group (P-3). Shown correctly as a dashed "Not in DS" box.
- `#owner` · Schedule publish: no date + time form or "Scheduled · date" status (P-2). Shown correctly as a "Not in DS" box in the modal.
- Evidence chain opened from a side panel: EvidenceChainDrawer has no "take the panel's place" placement, so the page positions it (P-5).
- No token for the context bar height (40); the prototype uses 2.5rem with a comment (P-4). Suggested `--layout-context-bar-height`.

### Kit findings for the DS team (not prototype fixes)
- ApprovalChainPanel `mode="popover"` (`#reviewer`): Enter on "Approval chain" opens it but focus stays on the button; the popover is rendered after the main content, so it is about 20 Tab stops away; Esc doesn't close it (tested with focus on the trigger and inside the popover). Rule 9.6 + 9.17; WCAG 2.1.1 / 2.4.3. Answers PROBLEMS.md P-12 (c): fails.
- TraceReport (`#shape`): pressing Enter on a solution card (div role=button) drops focus to the page body; the next Tab lands on the report's Cancel. WCAG 2.4.3 (focus lost).
- EvidenceChainDrawer: on open, focus goes to the drawer container, not its title (rule 9.17). Esc closes it and focus returns to the Evidence button (summary and panel both work: P-12 (d) answered).
- InvestmentValueImpact (`#review`, `#reviewer`, `#owner`): its 7 distribution segments are 7 tab stops (rule 9.15: one tab stop per chart plot).
- SystemConfidence: the gate counters ("0/1 0 of 1 resolved") are tab stops (span, for the tooltip). Intended by the kit; noting it.
- axe: 0 violations on all 16 runs (8 states × Dark / Light).

### Hand checks
- Keyboard walk: inside the app the order follows the screen: skip link → nav bar → header (back, title ▾, collaborators, comments, extra, primary) → main column (Evidence, tabs, chart, table groups) → side panel → context bar.
- The prototype strip comes before the skip link, so the skip link is not the first Tab stop (rule 9.16). The strip is labelled "not part of the product", so this is acceptable for a prototype; mention it if the pattern page reuses the layout.
- Send for approval with open items moves focus to the first open item's heading (h3) and announces the count (P-12 (a): works with the keyboard; screen reader not run).
- Approve split menu: Enter opens it with focus on "Request revisions"; Esc returns focus to "More actions".
- Publish split button disabled with `disabledReason`: the button is still a tab stop (P-12 (e): reachable).
- Trace report can't be closed, only collapsed; it never traps focus (P-12 (b)).
- Strip tabs: arrow keys move between steps, Enter switches the screen.
- NodeCards showed no outline on the element itself; the focus ring is on the card wrapper (checked in screenshots on the same component in activity / canvas).
- Colour alone: statuses carry words; readiness checks carry "Passed" / "Exceeded".
- Static check: the "clickable div" on line 241 is a wrapper around a kit Button (false alarm); "!" on line 434 is code; Title Case hits are names (Cooper, Community engagement, Alex Rivera) or the strip's step names.


### PROBLEMS.md notes
- P-12 can be updated: (a), (b), (d), (e) work with the keyboard; (c) fails (kit finding above).


### Applied Dec 16 (kit 2.1.1)
- F-28: the EntityHeader title ▾ is a `titleMenu` (Activity, Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).

## Decided (Dec 17)

Built as the rules and the scope say (the kit and `guide/rules.md` win over Figma; Figma decides behaviour where the rules are silent). Component changes are on hold this round, so nothing here changes a component.

**P-1 · Four surfaces · Kept as four, sent as a proposal.** The scope marks Readiness evaluation, System confidence and Trace report "Built, Now, Decided", and the DS component page shows all of them as one `Drawer` with three kinds (informative: close only; actionable: collapse and close; blocking: neither until done). Merging them is a component change, so the prototype keeps four and the options A / B / C go to the DS team as a proposal (A as the target, B as the first step, rename the Evidence zones in any case).

**P-6 · Wording · Resolved (scope).** The flow's Readiness "Blocked view" says "Request more info" and "Revision required"; the scope says Request revisions. Kept: Request revisions / Revisions requested / Needs revision. Drop "Info requested" and "Request more info".

**P-8 · Approval chain filter · Resolved (kit).** Kept the kit's Person column filter (more than 3 approvers, decided); the flow's chips are not built.

**P-10 · Readiness gates · Resolved (design).** The flow note: "the panel is assembled not according to a fixed template, but based on data from the specific case": the system reads which gates exist for that framework. So the set can differ between frameworks; the 40% and 100% states are two cases, and the prototype keeps them.

**P-9 and Activity P-12 · Reminder timing · Proposal.** Manual Remind once per 24 h works (kit). Auto-reminders are "after 7 days" in one note, "day 3, 5, 7, then stop" in another, and "every N days, max 3" in a third. Not built; one rule is needed (suggestion: a tenant setting "every N days, at most 3", default 3).

**P-7 · Toast time · Proposal.** The flows say 4 s in Widget builder and 5 s here. The prototype uses the kit default. One value, in the kit.

## Fixed from the Alloy check (Dec 17)

All eight "To fix" items: the "Not in DS" titles have `t-label-l-medium`; Indicator types `neutral` / `warning` / `danger` / `info` / `success`; the `#side` panel titles are `<h3>`; "program" instead of "programme" (4 places); changes and money through `IFS.format` (true minus: "−$1.3M"); Oxford commas (2 places); money, counts and ratios formatted at render; "Funding-tier changes" → "Planning group changes" (word list, rule 8.43), also on the Investment value impact card through its `metrics` prop; "357 gained, 519 lost, 745 unchanged" without the middle dot.

Static check, still flagged and fine: `height: 44rem` on `.panel-box` (commented geometry); the clickable div on line 244 wraps a kit Button; the two "Not in DS" boxes are flagged gaps; Title Case hits are names (Cooper, Social, Corridor 7, Community engagement, Alex Rivera) or the prototype strip.

## Kit findings (Dec 17)

- **Tabs · page scrolls sideways on narrow screens.** `.ifs-tabs__measure` (the hidden copy Tabs uses to measure) is not clipped: at 600 the page is 1,026 wide, at 375 it is 1,018 (`#review`, `#owner`). With it hidden the page is exactly the viewport. WCAG 1.4.10, rule 3.23. Skipped (component).
- **InvestmentValueImpact defaults.** The default metrics say "Funding-tier changes" (word list: planning group) and "-3.1%" with a hyphen (rule 8.25: true minus). The prototype passes its own `metrics`.
- The Dec 15 findings stand (ApprovalChainPanel popover focus and Esc, TraceReport focus lost after a solution, EvidenceChainDrawer focus on open, InvestmentValueImpact tab stops).

## Figma check (Dec 17)

Flows (System confidence: segmented control states and empty states, question card views, sidebar collapsed / expanded, open questions slider and list, warnings, select a solution with Undo, My answer, file upload, ready to send; Trace report: drawer and sidebar types, errors, warnings, notes, empty states; Readiness evaluation: approved and blocked views, 100% and 40% states with their sections) and the DS component page "Drawer".

- Matches the kit: the segmented control hides when a kind is missing (System confidence) or when only one kind is left (Trace report); the "1 / 2 (0% resolved)" line with ‹ › and the All list; solution cards with Cooper's pick, then "Applied" with Undo; Trace report can't be closed, only collapsed, and closes itself when everything is resolved; Readiness sections (portfolio impact, investments re-scored, planning group changes, flagged risks, reviewer notes) and the blocked view; Send for approval with open items goes to the first open item and says how many are left.
- Figma vs kit (kit wins, noted): "Request more info" / "Revision required" (P-6); filter chips on the approval chain (P-8); the Trace report on the canvas floats in the end slot (rule 13.1), on a page it is the sidebar, as the flow says.

Checked Dec 17: axe (WCAG 2.2 A + AA) 0 issues on `#shape`, `#review`, `#reviewer`, `#reviewer~blocked`, `#owner`, `#side` in Dark and on four of them in Light; at 600 and 375 the page scrolls sideways (Tabs finding above). Flows: Trace report solution and Undo, Send for approval with open items, Approve with its confirm, owner notes and the publish gate. `node tools/color-lint.mjs` and `node tools/check-direction.mjs` clean.


## Settled by the owner's decisions (Dec 17, applied after the merge)

- **P-1 · Settled (WF-P1, owner's own option close to A).** System confidence, Trace report and Readiness evaluation are one kit component, `ReadinessPanel`, with variants `check` (author, was System confidence), `change` (author, after a change, was Trace report) and `review` (reviewer, was Readiness evaluation). The title names the entity: here "Framework readiness". One word for a finding: a question, with a severity blocking / warning / gap. The Evidence chain stays its own surface; its zones are Low / Medium / High confidence. The prototype uses `ReadinessPanel` on every screen and in `#side`; the old names warn in the kit until 3.0.
- **P-7 · Answered (TOAST-P).** Results of the person's own action (approved, revisions requested, change undone, reminder sent, sent for approval, published, duplicated) are `IFS.snackbar` with the kit's one timing; notes about the prototype stay toasts.
- **WF-P1b · Done.** Separate pattern pages: `guide/patterns/readiness-panel.md` and `guide/patterns/evidence-chain.md`; `workflow.md` keeps the flow and links to both.
