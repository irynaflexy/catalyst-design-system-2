# Workflow: approval, readiness, evidence

- **Eyebrow:** Patterns · Records
- **What it's for:** getting a framework or an investment from draft to approved, and showing why the system and Cooper reached each verdict.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/workflow/index.html` (one framework through one flow: `#shape` Trace report, `#review` System confidence, `#reviewer` Readiness evaluation and the approval chain, `~blocked` for the budget case, `#owner` approval chain table and publish, `#side` the four surfaces side by side; `~light` for Light, or the gear)

## 1. When to use

Use it on every record that needs approval before it counts: a value framework, an investment. It covers four moments:

- the author changes something the system thinks is wrong (**Trace report**);
- the author checks the record before sending it (**System confidence**);
- a reviewer decides (**Readiness evaluation** and the **approval chain**);
- anyone asks why Cooper wrote a value (**Evidence chain**).

Don't use it for comments on a record (use Comments), for the record's history (use Activity, versions and Timeline: the approval history is its preset), or for messages about other people's work (use Notifications).

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**. The strip above the app walks the steps and switches who you are; it is not product UI.

## 3. Parts

1. **Page header** (`EntityHeader` with `StageProgress`): Input, Shape, Review, Approve; the status (Draft, Pending approval, Needs revision, Ready to publish, Active); the primary action for this person and stage (Review, Send for approval, Approve, Publish).
2. **Trace report** (`TraceReport`). Opens by itself after a change the system thinks is wrong. Errors, Warnings and Notes behind a segmented control; one issue at a time with "1 / 2 (0% resolved)" and ‹ ›, or the whole list (All); solution cards with Cooper's pick; Undo for the change.
3. **System confidence** (`SystemConfidence`, pushed side panel). Approval readiness % and its gates, Open questions and Warnings, the same issue cards and solutions; My answer and Upload file where a question needs a person.
4. **Readiness evaluation** (`ReadinessEvaluation`, pushed side panel, reviewer). Readiness % and gates, a short verdict, then sections that open: portfolio impact, investments re-scored, planning group changes, flagged risks, reviewer notes.
5. **Review content** (main column): executive summary with its Evidence button, stat cards, the investment value impact chart and the review table grouped from → to.
6. **Approval chain.** As a popover or full screen for the reviewer (`ApprovalChainPanel`); as a pushed sidebar for the owner with notes, Remind and the replaced reviewer (`ApprovalChainTable`).
7. **Evidence chain** (`EvidenceButton` and `EvidenceChainDrawer`). On every value Cooper wrote: strength, rationale, peer benchmark, sources.
8. **Publish gate** (Publish split button): enabled when every reviewer has approved, with the reason when it isn't.

## 4. Kinds

| Surface | Who | When | Where | Closes |
|---|---|---|---|---|
| Trace report | Author | Right after a change the system thinks is wrong | Floating in the end slot on a canvas or map; the side panel on a page | Only when everything is resolved, or Undo; it collapses |
| System confidence | Author | Review stage, before sending | Pushed side panel | Collapses |
| Readiness evaluation | Reviewer | Approve stage | Pushed side panel | Collapses |
| Evidence chain | Anyone | On demand, on a value Cooper wrote | Floating drawer | ✕ or Esc |

All four are the DS `Drawer`: informative (close only), actionable (collapse and close) or blocking (neither until the task is done).

## 5. How it works

1. **A change goes wrong (Shape).** The author adds an objective; the weights go above 100%. The Trace report opens with the errors first. Choosing a solution applies it ("Applied", with Undo); when every error is resolved the report closes. Undo on the report takes the change back.
2. **Check before sending (Review).** System confidence shows readiness and what is still open. Each question has solutions, or My answer / Upload file. Send for approval with open items doesn't send: it goes to the first open item and says how many are left. With none left, it asks to confirm.
3. **Decide (Approve, reviewer).** Readiness evaluation says whether the framework is ready and why. Approve asks to confirm and then offers Undo. Request revisions takes a note; the author sees it in the approval chain and the activity log, and the status becomes Needs revision.
4. **Follow the chain (owner).** Stages go in order; reviewers in one stage work in parallel. Remind sends a reminder at most once per 24 h. A replaced reviewer shows next to the person who took over, with an info hint "This reviewer was replaced by another stakeholder."
5. **Publish.** Publish is enabled when every reviewer has approved ("Publishes when every reviewer approves (0 of 4 so far)" until then).
6. **Ask why.** The Evidence button on a value opens the Evidence chain; Esc or ✕ closes it and focus goes back to the button.

## 6. States

- **Trace report:** errors, warnings, notes; one kind only (no segmented control); everything resolved (closes).
- **System confidence:** open questions and warnings; no warnings or no questions (no segmented control); all resolved, ready to send.
- **Readiness evaluation:** ready to approve (100%); blocked (40%, budget envelope exceeded).
- **Approval chain:** not started, awaiting, approved, revisions requested, replaced reviewer.
- **Publish:** waiting for approvals (disabled with a reason), ready to publish.
- Every state in Dark and Light.

## 7. Narrow screens

- The side panels open over the content below 1024 (rule 3.19); the review table scrolls sideways inside its card (rule 3.22).
- Known kit issue: on a page with Tabs the page itself scrolls sideways at 600 and below (the Tabs measuring copy isn't clipped; logged in `PROBLEMS.md`).

## 8. Accessibility

- Send for approval with open items moves focus to the first open item's heading and announces the count.
- The Trace report never traps focus; it collapses instead of closing.
- Esc closes the Evidence chain and focus goes back to its Evidence button; the approve menu returns focus to More actions.
- The Publish button keeps its reason for being disabled and stays a tab stop.
- Statuses and checks carry words ("Passed", "Exceeded"), never colour alone.
- Known kit issues (logged): the approval chain popover keeps focus on its button and Esc doesn't close it; choosing a Trace report solution drops focus to the page; the Evidence chain focuses its container, not its title; the impact chart's bars are seven tab stops.

## 9. Writing

- Issue titles say what is wrong in a few words: "Weighting is no longer balanced", "Wildfire risk over-weighted".
- Solutions start with a verb and say the effect: "Cap the wildfire weight at 28%", "Keeps this year's strategic alignment".
- One word per outcome: Approve / Approved; Request revisions / Revisions requested / Needs revision. Never "Reject", "Info requested" or "Request more info".
- The Publish reason says what is missing and how much: "Publishes when every reviewer approves (0 of 4 so far)".
- Money, counts and changes are formatted at render ("$2.24B", "1,621", "−$1.3M").

## 10. Do and don't

- **Do** send people to the first open item when they try to send too early. **Don't** disable Send for approval without a reason.
- **Do** ask before Approve and offer Undo after it. **Don't** offer a hard reject: there are two outcomes, approve or revisions.
- **Do** keep the Trace report open until its errors are resolved. **Don't** let people dismiss an error the system raised.
- **Do** put the Evidence button on every value Cooper wrote. **Don't** put it on values people typed.

## 11. Rules

- 12.10 (one right panel at a time), 13.1 (panels on a canvas or map go in slots), 3.19 (panels over the content below 1024), 3.22 (tables scroll inside their card)
- 14.9 (`ApprovalChainTable` is the chain people act on; `ApprovalChain` is display-only history)
- 8.24 (confirm what can't be undone), 8.25 (true minus), 8.32 (numbers formatted at render), 8.40 (Oxford comma), 8.43 (word list: planning group), 8.60 (Cooper suggests, people confirm)
- 9.6 (Esc closes drawers and popovers), 9.17 (focus on open and close)

## 12. Related and later

- **Related:** Activity, versions and Timeline (approval history), Canvas (Shape), Notifications (reminders), Comments, Documents (Cooper's sources).
- **Later (Backlog):** delegate or reassign, due dates and overdue, bulk approve, withdraw a version under approval, rate Cooper's evidence. Schedule publish only if a launch screen needs it (shown as "Not in DS").
