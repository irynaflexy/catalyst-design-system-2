# Workflow: approval

- **Eyebrow:** Patterns · Records
- **What it's for:** getting a framework or an investment from draft to approved: the steps, the review content, the approval chain, and which panel opens when. The panels have their own pages: the Readiness panel (`guide/patterns/readiness-panel.md`) and the Evidence chain (`guide/patterns/evidence-chain.md`).
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/workflow/index.html` (one framework through one flow: `#shape` Readiness panel after a change, `#review` Readiness panel check, `#reviewer` Readiness panel review and the approval chain, `~blocked` for the budget case, `#owner` approval chain table and publish, `#side` the three Readiness panel variants and the Evidence chain side by side; `~light` for Light, or the gear)

## 1. When to use

Use it on every record that needs approval before it counts: a value framework, an investment. It covers four moments, and the panel each one opens:

- the author changes something the system thinks is wrong: the **Readiness panel**, variant `change`;
- the author checks the record before sending it: the **Readiness panel**, variant `check`;
- a reviewer decides: the **Readiness panel**, variant `review`, and the **approval chain**;
- anyone asks why Cooper wrote a value: the **Evidence chain**.

How each panel looks and behaves is on its own page: [Readiness panel](readiness-panel.md), [Evidence chain](evidence-chain.md). This page is the flow.

Don't use it for comments on a record (use Comments), for the record's history (use Activity, versions and Timeline: the approval history is its preset), or for messages about other people's work (use Notifications).

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**. The strip above the app walks the steps and switches who you are; it is not product UI.

## 3. Parts

1. **Page header** (`EntityHeader` with `StageProgress`): Input, Shape, Review, Approve; the status (Draft, Pending approval, Needs revision, Ready to publish, Active); the primary action for this person and stage (Review, Send for approval, Approve, Publish).
2. **Readiness panel, after a change** (`ReadinessPanel variant="change"`). Opens by itself after a change the system thinks is wrong; Undo takes the change back. See [Readiness panel](readiness-panel.md).
3. **Readiness panel, check** (`ReadinessPanel variant="check"`, pushed side panel). Readiness % and gates, then the questions to answer before sending.
4. **Readiness panel, review** (`ReadinessPanel variant="review"`, pushed side panel, reviewer). The same summary, a short verdict, then sections that open: portfolio impact, investments re-scored, planning group changes, flagged risks, reviewer notes.
5. **Review content** (main column): executive summary with its Evidence button, stat cards, the investment value impact chart and the review table grouped from → to.
6. **Approval chain.** As a popover or full screen for the reviewer (`ApprovalChainPanel`); as a pushed sidebar for the owner with notes, Remind and the replaced reviewer (`ApprovalChainTable`).
7. **Evidence chain** (`EvidenceButton` and `EvidenceChainPanel`; on the map and canvas `EvidenceChainDrawer`). On every value Cooper wrote: confidence, rationale, peer benchmark, sources. See [Evidence chain](evidence-chain.md).
8. **Publish gate** (Publish split button): enabled when every reviewer has approved, with the reason when it isn't.

## 4. Kinds

Which panel opens when:

| Panel | Who | When | Where | Closes |
|---|---|---|---|---|
| Readiness panel, `change` | Author | Right after a change the system thinks is wrong (Shape) | The docked side panel (`AppShell panel`), on a canvas or map too (DRAWER-STD, owner Dec 17) | Only when everything is resolved, or Undo; it collapses |
| Readiness panel, `check` | Author | Review stage, before sending | Pushed side panel | Collapses |
| Readiness panel, `review` | Reviewer | Approve stage | Pushed side panel | Collapses |
| Evidence chain | Anyone | On demand, on a value Cooper wrote | The docked panel, in the place of the open panel; the drawer only on the map and canvas | ✕ or Esc |

The title names the entity: here "Framework readiness" (WF-P1, owner Dec 17).

## 5. How it works

1. **A change goes wrong (Shape).** The author adds an objective; the weights go above 100%. The Readiness panel (change) opens with the blocking questions first. Choosing a solution applies it ("Applied", with Undo); when every blocking question is answered the panel closes. Undo on the panel takes the change back.
2. **Check before sending (Review).** The Readiness panel (check) shows readiness and what is still open. Each question has solutions, or My answer / Upload file. Send for approval with open items doesn't send: it goes to the first open item and says how many are left. With none left, it asks to confirm.
3. **Decide (Approve, reviewer).** The Readiness panel (review) says whether the framework is ready and why. Approve asks to confirm and then offers Undo in a snackbar. Request revisions takes a note; the author sees it in the approval chain and the activity log, and the status becomes Needs revision.
4. **Follow the chain (owner).** Stages go in order; reviewers in one stage work in parallel. Remind sends a reminder at most once per 24 h. A replaced reviewer shows next to the person who took over, with an info hint "This reviewer was replaced by another stakeholder."
5. **Publish.** Publish is enabled when every reviewer has approved ("Publishes when every reviewer approves (0 of 4 so far)" until then).
6. **Ask why.** The Evidence button on a value opens the Evidence chain; Esc or ✕ closes it and focus goes back to the button.

## 6. States

- **Readiness panel:** the states of each variant are on its page; here the flow shows change (blocking, warnings, gaps; closes when resolved), check (all answered, ready to send) and review (ready to approve at 100%; blocked at 40%, budget envelope exceeded).
- **Approval chain:** not started, awaiting, approved, revisions requested, replaced reviewer.
- **Publish:** waiting for approvals (disabled with a reason), ready to publish.
- Every state in Dark and Light.

## 7. Narrow screens

- The side panels open over the content below 1024 (rule 3.19); the review table scrolls sideways inside its card (rule 3.22).
- Known kit issue: on a page with Tabs the page itself scrolls sideways at 600 and below (the Tabs measuring copy isn't clipped; logged in `PROBLEMS.md`).

## 8. Accessibility

- Send for approval with open items moves focus to the first open item's heading and announces the count.
- The Readiness panel never traps focus; the change variant collapses instead of closing.
- Esc closes the Evidence chain and focus goes back to its Evidence button; the approve menu returns focus to More actions.
- The Publish button keeps its reason for being disabled and stays a tab stop.
- Statuses and checks carry words ("Passed", "Exceeded"), never colour alone.
- Known kit issues (logged): the approval chain popover keeps focus on its button and Esc doesn't close it; choosing a solution in the Readiness panel (change) drops focus to the page; the Evidence chain focuses its container, not its title; the impact chart's bars are seven tab stops.

## 9. Writing

- Question titles say what is wrong in a few words: "Weighting is no longer balanced", "Wildfire risk over-weighted". One word for a finding: "question" (blocking / warning / gap).
- Solutions start with a verb and say the effect: "Cap the wildfire weight at 28%", "Keeps this year's strategic alignment".
- One word per outcome: Approve / Approved; Request revisions / Revisions requested / Needs revision. Never "Reject", "Info requested" or "Request more info".
- The Publish reason says what is missing and how much: "Publishes when every reviewer approves (0 of 4 so far)".
- Money, counts and changes are formatted at render ("$2.24B", "1,621", "−$1.3M").

## 10. Do and don't

- **Do** send people to the first open item when they try to send too early. **Don't** disable Send for approval without a reason.
- **Do** ask before Approve and offer Undo after it. **Don't** offer a hard reject: there are two outcomes, approve or revisions.
- **Do** keep the Readiness panel (change) open until its blocking questions are answered. **Don't** let people dismiss a question the system raised.
- **Do** put the Evidence button on every value Cooper wrote. **Don't** put it on values people typed.

## 11. Rules

- 12.10 (one right panel at a time), 13.1 (panels on a canvas or map go in slots), 3.19 (panels over the content below 1024), 3.22 (tables scroll inside their card)
- 14.9 (`ApprovalChainTable` is the chain people act on; `ApprovalChain` is display-only history)
- 8.24 (confirm what can't be undone), 8.25 (true minus), 8.32 (numbers formatted at render), 8.40 (Oxford comma), 8.43 (word list: planning group), 8.60 (Cooper suggests, people confirm)
- 9.6 (Esc closes drawers and popovers), 9.17 (focus on open and close)

## 12. Related and later

- **Related:** [Readiness panel](readiness-panel.md), [Evidence chain](evidence-chain.md), Activity, versions and Timeline (approval history), Canvas (Shape), Notifications (reminders), Comments, Documents (Cooper's sources).
- **Later (Backlog):** delegate or reassign, due dates and overdue, bulk approve, withdraw a version under approval, rate Cooper's evidence. Schedule publish only if a launch screen needs it (shown as "Not in DS").
