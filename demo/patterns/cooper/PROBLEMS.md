# Cooper — head-start problems

- **Pattern:** Cooper (the assistant across Catalyst).
- **Size:** whole screen.
- **Screens covered:**
  - `#record` (default): a page inside one entity. It has the side nav, an EntityHeader with a CooperChip, and a ContextBar with two prompts and the orb. It shows:
    - the recommendations walkthrough with confirm-before-acting and Undo;
    - Cooper drafting into a TextArea;
    - the chat in bar, compact and full sizes, with streaming steps, Stop / Try again / Regenerate, sources, follow-ups and the history dock.
  - `#home`: a page with no entity. It has a PageHeader and a Table; the orb and two prompts float (AppShell `cooper`).
  - Settings (cog in the nav bar): Theme, and a "Cooper suggestions" switch that hides the prompts and the chip.
- **How to open:** serve the kit root, for example `python3 -m http.server`, and open `demo/patterns/cooper/index.html`. The hotkey Ctrl+. / ⌘. opens the bar.
- **Sample data:** made up.

## Problems

**P-1 · Rating answers (rule 8.67) · Not in the kit**
- **What's wrong:** the scope has thumbs up/down as Now, but CooperMessage has no rating actions. It is shown as a dashed box.
- **Why it matters:** this is the main feedback signal for answer quality.
- **Suggestion:** add `onRate` to CooperMessage, then a toast "Thanks — this helps Cooper improve".

**P-2 · First-open card (8.66), "Ask Cooper to explain" on selected text, jump to latest · Not in the kit**
- **What's wrong:** all three are Now in the scope and none has a part. They are shown as dashed boxes.
- **Also missing:** a polite live region for each new Cooper message. The chat scrolls, but screen readers are not told an answer arrived (WCAG 4.1.3).
- **Suggestion:** do the live region first, because it is an accessibility gap.

**P-3 · Floating orb · Stays visible while the chat is open on a no-entity page**
- **What's wrong:** on `#home` (AppShell `cooper`, CooperFloat) the orb stays visible under the open chat. The prompts do hide, because the page passes `showPrompts`.
- **Kit behaviour:** `html[data-cooper-chat]` hides the orb in ContextBar but not in `.ifs-cooper-corner`. C4 says the orb turns into the chat.
- **Suggestion:** extend the C4 CSS rule to `.ifs-cooper-corner`.

**P-4 · After acting · The chat line only appears if the chat is open**
- **What's wrong:** rule 8.60 asks for "a chat line plus a toast with Undo" after Cooper acts. The prototype adds the line to the chat messages, but the walkthrough runs in its own window and the chat is closed, so the user only sees the toast.
- **Also:** the toast covers the top of the recommendations window.
- **Options:**
  - (a) CooperRecommendations shows the line inside its own window.
  - (b) Keep the line in the chat history only.
- **Suggestion:** (a). Also move toasts below the float, or to the bottom start, while a Cooper window is open.

**P-5 · Undo of Cooper's actions (scope: Partial)**
- **What happens:** the prototype undoes by restoring the earlier state. CooperRecommendations has no `onUndo` and doesn't put an undone recommendation back in its queue on its own; the page has to do it.
- **Suggestion:** add `restore(rec)` to the helper.

**P-6 · "Cooper suggestions" setting (rule 8.70) · No hook in the kit**
- **What's wrong:** the switch here is prototype-only and hides the prompts and the chip by props. There is no shared setting and no `IFS.getSetting`.
- **Suggestion:** document it as a user setting (USER-SETTINGS list) and give AppShell / ContextBar one prop to read.

**P-7 · Walkthrough resume / start over · Not in the kit**
- **What's wrong:** closing the recommendations window mid-walkthrough loses the place.
- **Suggestion:** keep the index in the helper's state, and show "Resume (2 of 3)" and "Start over" in the list.

**P-8 · Writing into a field · No "Draft with Cooper" trigger part**
- **What's wrong:** `TextArea cooperWriting` / `cooper` / `cooperDoneLabel` work well. The trigger is a plain `Button type="cooper"` placed by the page, and the rules don't say where it goes (under the field, in the label row, or as a field action).
- **Suggestion:** decide the place and add a `cooperAction` prop to TextField / TextArea.

**P-9 · Handover behaviour not in the kit**
- Edit a table cell with Cooper.
- Bulk-edit a table with Cooper.
- Edit a card with the Cooper button.
- "Generate widget / add node / add stage" from the chat.
- Drag and drop into the chat. This is in the kit for files only; dragging page objects in is not.
- **Suggestion:** list these as Later, per pattern, for Table, Canvas and Widget builder.

**P-10 · Errors and offline**
- **What happens:** Stop, Try again and Regenerate are shown. A failed answer and the offline state are built into CooperChat, but the prototype can't force them, because there is no prop to simulate a failure.
- **Suggestion:** add `answer(q)` returning `{ status: 'error' }` as a documented path.

**P-11 · Accessibility · What I could and couldn't check**
- **Checked:**
  - Every entry point is a named button.
  - Ctrl+. / ⌘. opens the bar.
  - Esc closes the windows (kit).
  - The Cooper mark on a field is a ring plus text, not colour alone.
  - The field is read-only while Cooper writes, and `cooperDoneLabel` is announced.
- **Not checked:** voice mode with a real microphone; focus return after the recommendations window closes; contrast of the Cooper gradient button in Light.

**P-12 · Open question · Chip and chat together**
- **What happens:** opening the chat closes the recommendations window and the reverse, as the kit says. On a narrow screen the chip still shows in the header while the chat covers the page.
- **Question:** should the chip hide while the chat is open?

**P-13 · Kit API · Cooper windows need hand-written classes**
- **What's wrong:** to show the recommendations window and the history dock, the page has to write `.ifs-cooper-float ifs-cooper-fade` and `.ifs-cooper-dock ifs-cooper-surface` itself, which is the same as the gallery. check.mjs flags them.
- **Also:** where the full chat sits depends on its offsetParent, so each page has to give it a positioned host.
- **Suggestion:**
  - Give CooperRecommendations an `open` prop and its own float.
  - Give CooperChat a `history` prop that renders the dock.


## Decided (Dec 17, the pattern team)

Built from the Patterns "Chat" flows and the DS Cooper page. The kit and the rules win where they differ from Figma.

- **Chat sizes.** Bar, floating window and sidebar, as in the flows ("Expand to sidebar", "Collapse to floating window", the collapsed bar). These are CooperChat's own sizes; the page only gives them a positioned host.
- **P-4 (option a).** Every recommendation is kept as a chat in the Recommendations smart folder, as the kit note on CooperRecommendations says, with what happened to it: applied ("Objective added. Undo it from the message at the top of the screen."), declined ("You declined it."), or undone. If a chat is open, the same line goes into it. This gives rule 8.60 its chat line while the walkthrough runs in its own window. The toast position over the recommendations window is a kit finding (unchanged).
- **CO-U1.** Keep Ask (it opens the chat) for launch, as suggested.
- **CO-G.** Built now where the kit allows: CO-5 (a new chat's name shows in the history row) and CO-6 (the delete confirm) are CooperHistory's own and work here. CO-1 (Jump to latest) and CO-2 (Tooltip on a cut title) need CooperChat / HistoryItem changes, so they stay as "Not in DS" boxes and kit findings (component changes are on hold). Later: CO-3, CO-4.
- **Status.** The header's Draft status is a neutral Indicator, and the Home table shows Draft as neutral (a draft is not a warning).
- **Other P items** (P-1, P-2, P-3, P-5 to P-13) need kit changes. They stay as written above for the DS team.

### Alloy fixes done (all 5)
- Page content is wrapped in `.ifs-page`; `.page-host` keeps only the positioned host the Cooper windows need.
- US spelling: modernization, sectionalizing, behavior, Summarize.
- History times through `IFS.format.relative` (older ones through `IFS.format.date`).
- Toasts: "Objective added", "Owner assigned", "Inputs refreshed".
- Chat line: "Objective added. Undo it from the message at the top of the screen."
- Head-start bug: the Cooper windows sat at the bottom of the page's scrolling content, so on a short screen the chat was cut off under the context bar and jumped when the page grew or scrolled. The page now scrolls inside a frame that stays the size of the visible area, and the windows are placed in that frame.
- The chat keeps the bottom-end corner in every size (bar, floating window, and the sidebar with history), one `--space-200` from the context bar and the window edge, as in the flows. Set in the prototype's layout CSS on the Cooper host (`--layout-float-inset`, `--cooper-compact-bottom`, `--cooper-compact-end`), no kit change. Kit finding P-15: the kit places the floating window one page margin plus `--float-bottom` up, and the sidebar one page margin in, so the window doesn't sit in the corner the flows show.
- Also: "3 frameworks · 1 draft" → "3 frameworks, 1 draft" (no middle dot).

### New kit finding
- P-14 · Table on a narrow screen (375): its scroll region can't be reached by keyboard (axe `scrollable-region-focusable`). The table needs `tabIndex={0}` and a name on its scroll wrapper. Kit change, not built here.

### Checks (Dec 17)
- axe: 0 on `#record` and `#home` in Dark and Light; `#record@375` has only P-14.
- `node tools/color-lint.mjs` and `node tools/check-direction.mjs`: clean.
- Flows tried: orb → bar → floating window → sidebar → close; prompt → streamed answer with steps, sources and follow-ups; history open, search, open a chat; recommendations: apply (toast with Undo, line in the Recommendations folder), decline, Undo; Draft with Cooper → field mark and Undo.

## Open questions handed to the pattern team (Dec 16)

These are about how the pattern behaves or what it builds for launch, so the pattern team decides them. Each has the design system team's suggested answer as a starting point. If an answer needs a colour, token or component look to change, raise it as a proposal.

- **CO-U1 · Reply inside the recommendations window, or keep Ask (which opens the chat) for launch?** Suggested: Keep Ask for launch.
- **CO-G · Which Cooper gaps to build now?** Suggested: Now: CO-1 the chat stops jumping when you scrolled up, with Jump to latest; CO-2 a cut chat title or file name shows the kit Tooltip; CO-5 a new chat types its name into the history row; CO-6 the delete confirm says how many chats go. Later: CO-3 SpeakingControl states and CO-4 recommendations window states. CO-8 is already built.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · cooper (demo/patterns/cooper/index.html) · 2026-12-15
Ready to share: not yet (5 to fix) → fixed Dec 17, see "Decided"

1 Tokens         0 to fix · 2 layout sizes (fine)
2 Components     1 to fix · 6 gaps in the design system
3 Accessibility  0 to fix (axe on 2 screens + 4 open states, Dark and Light + hand check)
4 Content        4 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#record`, `#home`. Open states checked: recommendations window (CooperChip), chat compact after a prompt (streamed answer), Cooper drafting into the TextArea, the bar opened from the orb (`#record` and `#home`). axe-core 4.10 (the repo's own copy), wcag2a / 2aa / 21a / 21aa / 22aa, over http, `?theme=dark` and `?theme=light`. axe found nothing on any of the 12 runs.

### To fix
- 2 · lines 18, 182, 226 · own `.page` class rebuilds the page padding and gap → wrap page content in `.ifs-page` (rule 3.15), keeping the positioned host the Cooper windows need.
- 4 · lines 63, 70, 80, 86, 174, 177, 195, 218, 222 · UK spelling: "modernisation" (6×, the framework name), "sectionalising", "behaviour", "Summarise this week’s changes" → "modernization", "sectionalizing", "behavior", "Summarize" (rule 8.9)
- 4 · lines 53–58 · history times "2h ago", "5h ago", "2d ago", "1d ago" → "2 hours ago", "5 hours ago", "2 days ago", "yesterday" via `IFS.format.relative` (rule 8.30; the compact form is only for countdowns)
- 4 · line 155 · toast "Add objective: done" (also "Assign owner: done", "Refresh inputs: done") → past tense, object first: "Objective added", "Owner assigned", "Inputs refreshed" (rule 8.20)
- 4 · line 154 · chat line "Done: add a water stewardship objective. You can undo it from the message at the bottom of the screen." → toasts sit in the top-end stack (rule 4.2), and the line should read as a result: "Water stewardship objective added. Undo it from the message at the top of the screen."

### Layout sizes (fine)
- `max-width: 900px` breakpoint for the two columns (line 20)
- `inlineSize: '100%'` wrapper in the Card bottom slot (line 186)

### Gaps in the design system (tell the DS team)
- Rating an answer (thumbs up / down, rule 8.67): "Not in DS" box (P-1).
- First-open card saying what Cooper can do (rule 8.66): "Not in DS" box (P-2).
- "Ask Cooper to explain" on selected text: "Not in DS" box (P-2).
- "Jump to latest" and a polite announcement of each new Cooper message: "Not in DS" box (P-2). The missing announcement is a WCAG 4.1.3 gap in the kit (below).
- Resume or start over a recommendations walkthrough: "Not in DS" box (P-7).
- Cooper windows · the recommendations float and the history dock have no API, so the page writes `ifs-cooper-float ifs-cooper-fade` and `ifs-cooper-dock ifs-cooper-surface` by hand (lines 128, 203; P-13). These classes aren't documented in api.md or the rules; closest is CooperRecommendations / CooperChat `renderPanel`, with no `open` or `history` prop.

### Kit findings for the DS team (not prototype fixes)
- CooperChat: no live region for new answers, so screen readers aren't told an answer arrived (WCAG 4.1.3) (P-2).
- `#home` (AppShell `cooper`): the orb stays visible under the open chat; `html[data-cooper-chat]` hides it in ContextBar but not in `.ifs-cooper-corner` (P-3).
- After Cooper acts, the toast covers the top of the recommendations window (P-4).

### Today's kit changes
- CooperChip is used with only `selected={recsOpen}`, so the open state shows the new thin inside copper line; no CSS targets the chip.
- The orb (ContextBar and AppShell `cooper`) is the kit's own; no CSS targets FtaButton, so it shows without the circle.
- No comment field in this prototype. Nothing to report.

### Hand checks (by reading the code)
- Keyboard: every entry point is a named kit button; Ctrl+. / ⌘. opens the bar; Esc closes the windows (kit). No own clickable elements.
- Cooper's field mark is a ring plus text, not colour alone; the field is read-only while Cooper writes and `cooperDoneLabel` is announced.
- Headings: `#record` has the side-nav h2 "Framework" before the h1 in DOM order (kit AppShell order); `#home` one h1. The "Cooper behaviour the kit doesn’t have yet" line is a div with a heading style, a prototype note (fine).
- One primary per container: none; "Draft with Cooper" is a Cooper button.
- Static check: "Measure owners report, Dec 2026" and "Good morning, Alex" Title Case hits are names (fine).
- Sample data: made-up people ("Jordan Pike", "Sam Okafor", "Lee Moreno", "Alex Rivera") and frameworks.


### PROBLEMS.md notes
- P-1's suggested toast "Thanks — this helps Cooper improve" uses an em dash in a sentence (rule 8.40: em dash only for a missing value) → "Thanks, this helps Cooper improve" if it's adopted.
- P-11 lists contrast of the Cooper button in Light as not checked: axe found no contrast failure on it in Light.


## Settled by the owner's decisions (Dec 17, applied after the merge)

- **P-15 · Settled (CP-P15 C, the owner's own option).** The floating Cooper chat (bar, floating window, sidebar) sits 16 (`--space-400`) from the window edge and 16 above the context bar, in the kit (this also fixes the 64 above the bar). The prototype's own corner override on `.cooper-host` is removed, so the kit's placement shows.
- **P-4 toast part · Answered (TOAST-P).** Applying a recommendation and "Draft with Cooper" are the result of the person's own action: they show an `IFS.snackbar` with Undo at the bottom centre of the content area, so nothing covers the recommendations window. The chat line now says "Undo it from the message at the bottom of the screen."
- **CM-COOP A (docs).** A thread stays the person's thread when Cooper replies; Cooper's reply shows Cooper's avatar inside it. Added to the guide page.
