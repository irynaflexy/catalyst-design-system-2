# Readiness panel

- **Eyebrow:** Patterns · Records
- **What it's for:** the system's verdict on one entity: is it ready to move on, and can it be trusted? One panel with three variants, for the author and for the reviewer.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/workflow/index.html` (`#shape` variant change, `#review` variant check, `#reviewer` variant review, `~blocked` for the budget case, `#side` all three side by side with the Evidence chain; `~light` for Light). The flow around it is the Workflow pattern (`guide/patterns/workflow.md`).

## 1. When to use

Use it on any entity that has to pass checks before it moves on: a value framework, an investment, a plan (portfolio), an asset on the map. The title names the entity, not the step: "Framework readiness", "Investment readiness", "Plan readiness", "Asset readiness". The next step (approval, optimization) is content inside the panel, not a variant.

Don't use it to explain one value Cooper wrote (use the Evidence chain, `guide/patterns/evidence-chain.md`), for a standing audit of everything (it is about this entity, now), for the record's history (use Activity), or for messages about other people's work (use Notifications).

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**: each variant on the screen it belongs to, and the three side by side (`#side`).

## 3. Parts

1. **Panel** (`ReadinessPanel`). The right-hand panel (pushed side panel, rule 3.18), every variant (DRAWER-STD, owner Dec 17: the change variant was a floating drawer over a canvas). Title "{Entity} readiness" (`entity`, or `title` to override). Collapses to the rail; never closes while blocking questions are open.
2. **Readiness summary** (check and review). The readiness % (`ProgressRing`) and one row per gate (`ConfidenceGates`: a `Status kind="readiness"` per gate with XS `Indicator`s and tooltips). Shared by both variants; the label defaults to "Readiness" (`readinessLabel`).
3. **Severity switch** (`IssueKindSwitch`, `SegmentedControl` M with counters). Blocking, Warnings, Gaps; a severity with no questions hides.
4. **Question card** (`IssueNavigator`). One question at a time with ‹ › and "1 / 2 (0% resolved)", or the whole list (All). Title (H3) and description, then the answers the case needs: solutions (`IssueSolution`, Cooper's pick first), My answer and Upload file (`IssueAnswerField`), or **Mark as reviewed**.
5. **Review sections** (review). A short verdict, then sections that open one at a time (`ReadinessSection`, `ReadinessFacts`): impact, re-scored items, flagged risks, reviewer notes (`SourceCard type="user"`).
6. **Undo** (change). Tertiary L in the footer: takes the change back.
7. **Evidence button** (check and review, `onEvidence`). Opens the Evidence chain in the panel's place.
8. **State** (`useIssueReport({ issues, gates, kinds, onResolvedAll })`). One controller per panel; `READINESS_KINDS` is the default severity list.

## 4. Kinds

| Variant | Who | When | Shows | Closes |
|---|---|---|---|---|
| `check` | Author | On a work step, before sending (Review) | Readiness summary, then the questions to answer to move on | Collapses |
| `change` | Author | Right after a change the system thinks is wrong | No summary: the questions the change raised, with Undo. A docked panel in `AppShell panel`, on a canvas too (the canvas narrows); `type="drawer"` (the old floating drawer) works until 3.0 and warns once | Only when everything is resolved, or Undo; collapses to its rail |
| `review` | Reviewer | On the approval step | The same readiness summary, then impact, Cooper's recommendation and the decision | Collapses |

One word for a finding on every variant: a **question**, with a severity: **blocking** (must be answered to move on), **warning** (should be checked), **gap** (missing information). The old names `SystemConfidence`, `TraceReport` and `ReadinessEvaluation` still work until 3.0 and warn once.

## 5. How it works

1. **A change goes wrong (change).** The author changes something; the panel opens by itself with the blocking questions first. Choosing a solution applies it ("Applied", with Undo on the card); when every blocking question is answered the panel closes. Undo in the footer takes the change back.
2. **Check before sending (check).** The summary shows readiness by gate and what is still open. Each question has solutions, My answer or Upload file, or Mark as reviewed. Send for approval always works (rule 14.4): with questions still open it goes to the first one and announces how many are left; at 100% every gate is Passed and it sends.
3. **Decide (review).** The reviewer reads the verdict and the sections, then approves or requests revisions in the page header (Workflow pattern). The panel is built from the case's data: no fixed template.
4. **Answering a question.** Pick a solution ("Applied"), save My answer or upload a file (a skeleton row, then "Answered"), or select Mark as reviewed. Blocking questions count as "resolved", warnings and gaps as "reviewed". An answered question gets a check; its gate turns Passed when all its questions are answered; the % and the counters update. Undo on an Applied / Answered card (on hover) reopens it.
5. **Ask why.** The evidence button opens the Evidence chain in the panel's place; ✕ or Esc closes it and focus goes back to the button.

## 6. States

- **Check:** blocking questions and warnings; one severity only (no switch); all answered, ready to send (100%, every gate Passed).
- **Change:** blocking, warnings and gaps; one severity left (the switch hides); everything resolved (closes).
- **Review:** ready (for example 100%, "Ready to approve"); blocked (for example 40%, "Budget envelope exceeded", a red gate and an extra section).
- **Collapsed:** the rail, with a status dot (`dot`): red while blocking questions are open, none when all is OK.
- Every state in Dark and Light.

## 7. Narrow screens

- Below 1024 the panel opens over the content (rule 3.19).
- The question card's solutions stack; the ‹ › pager stays on one line.

## 8. Accessibility

- The panel never traps focus; the change variant collapses instead of closing.
- Send for approval with open questions moves focus to the first open question's heading and announces the count.
- The severity switch is one tab stop with arrow keys; ‹ › are disabled at the ends.
- Severities and gates carry words ("Blocking", "Passed", "Exceeded"), never colour alone (WCAG 1.4.1).
- Known kit issue (logged in the Workflow PROBLEMS.md): choosing a solution in the change variant drops focus to the page.

## 9. Writing

- Title: "{Entity} readiness", never the step ("Approval readiness" only fits investments).
- Question titles say what is wrong in a few words: "Weighting is no longer balanced", "Wildfire risk over-weighted".
- Solutions start with a verb and say the effect: "Cap the wildfire weight at 28%", "Keeps this year's strategic alignment".
- One word for a finding: "question". Never "issue", "error" or "finding" on screen.

## 10. Do and don't

- **Do** name the entity in the title. **Don't** name the step or the next action.
- **Do** keep the change variant open until its blocking questions are answered. **Don't** let people dismiss a question the system raised.
- **Do** show only the gates, checks and metrics that exist for this case. **Don't** pad the panel with a fixed template.
- **Do** use the review variant for someone deciding on another person's work. **Don't** give a reviewer the check variant, or use the change variant as a standing audit.

## 11. Rules

- 3.18 (one right panel at a time; where panels open), 3.19 (panels over the content below 1024), 13.1 (panels on a canvas or map go in slots)
- 14.4 (Send for approval always works), 9.10 (show only the controls the case needs), 9.17 (focus on open and close)
- 1.1 (status colours: danger = blocking, warning = warnings, neutral = gaps), 8.60 (Cooper suggests, people confirm)

## 12. Related and later

- **Related:** Workflow (the flow around it: compare, review table, which panel opens when), Evidence chain (why Cooper wrote a value), Canvas (the change variant over the map), Activity (what happened).
- **Later:** not planned yet.
