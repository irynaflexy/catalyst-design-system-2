# Cooper

- **Eyebrow:** Patterns · Cooper
- **What it's for:** asking Cooper by voice or text, in context, and acting on its recommendations without it ever changing anything on its own.
- **Status:** Not reviewed yet
- **Size:** Whole screen
- **Prototype:** `demo/patterns/cooper/index.html` (`#record` a page inside one record, `#home` a page with no record; `~light` for Light, or the gear; Ctrl+. or ⌘. opens the bar)

## 1. When to use

Use it on every screen where people work: Cooper answers questions about what is on the screen, runs steps for them and suggests changes. There are three ways in:

- the **orb** in the `ContextBar` (pages inside a record) or the floating orb from `AppShell cooper` (pages with no record), with suggested prompts next to it;
- the **CooperChip** in the record's header ("3 recommendations"), which opens the recommendations window;
- **Cooper inside a field**: a Cooper button under a `TextArea` that drafts the text into it.

Don't use the chat to show results that belong on the page (use the page's own table, chart or panel), and don't use it for search across the product (use Global search). Cooper never applies a change without the person confirming it (rule 8.60).

## 2. The pattern

The whole screen live, with **Open full screen** and **Open prototype**.

## 3. Parts

1. **Orb and prompts** (`ContextBar` `showCooper`, `prompts`; `AppShell cooper`). The orb opens the bar in voice mode. Up to two prompts; they hide while a Cooper window is open.
2. **Chat** (`CooperChat`). One chat in three sizes: the bar, the floating window and the sidebar. The header holds new chat, history, resize and close, in that order. Voice and text inputs swap.
3. **Answer** (`CooperMessage` inside the chat). Streams in with its steps ("Step 1/3"), then shows the reasoning, the sources and follow-up prompts. Stop, Try again and Regenerate work on the last answer.
4. **History** (`CooperHistory` in the chat's `renderPanel`). Today, this week, earlier; pinned chats; your folders; the smart folders Reminders, Recommendations and Trash; search; Select mode.
5. **Recommendations chip** (`CooperChip`). Shows how many recommendations are waiting. Hidden when there are none.
6. **Recommendations window** (`CooperRecommendations`). The list grouped by framework column, then one by one: Decline, or the button that names the change ("Add objective").
7. **Cooper in a field** (`TextArea cooper`, `cooperWriting`, `cooperDoneLabel`, and a `Button type="cooper"`). The field is read-only while Cooper writes, then shows the Cooper mark until the person edits it.

## 4. Kinds

- **Page inside a record:** the `ContextBar` carries the orb, the prompts and the documents Cooper reads. The CooperChip sits in the header.
- **Page with no record:** no `ContextBar`; the orb and the prompts float in the end corner (`AppShell cooper`).

## 5. How it works

1. **Ask.** Click the orb (or Ctrl+. / ⌘.): the bar opens listening. Type or speak, or pick a prompt: the chat opens as a floating window and the answer streams in.
2. **Resize.** "Expand to sidebar" docks the chat at the end of the page; "Collapse to floating window" brings it back; ✕ closes it to the orb. The bar, the floating window and the sidebar sit 16 (`--space-400`) from the window edge and 16 above the context bar (CP-P15 C, owner Dec 17), so the chat stands out from the page content.
3. **History.** The history button opens the dock beside the chat. Open a chat to read it again; pin, rename, move to a folder or delete (deleted chats go to Trash for 30 days).
4. **Recommendations.** Click the CooperChip: the chat closes and the recommendations window opens (the two are never open together). Go through them one by one. The named button applies the change; a snackbar "Objective added" offers Undo at the bottom of the content area (TOAST-P, rule 14.12).
5. **Cooper in a comment thread.** When Cooper replies in someone's thread, the thread stays that person's thread; Cooper's reply shows Cooper's avatar inside it (CM-COOP A, owner Dec 17). See Comments.
6. **What happened is kept.** Every recommendation stays as a chat in the Recommendations smart folder, with one line on what happened: added, declined, or undone. If a chat is open, the same line goes into it (rule 8.60).
7. **Cooper in a field.** "Draft with Cooper" writes into the field word by word; a snackbar offers Undo when it finishes, and the button becomes "Redraft with Cooper".

## 6. States

- **Empty:** a new chat shows "Say anything, I'm listening" and the prompts. No recommendations: no chip.
- **Loading:** the answer's steps ("Step 1/3: Reading the framework structure") while Cooper works, then streaming text.
- **Error:** a failed answer shows the kit's error message with Try again; offline shows the kit's offline note. Stopped by the person shows "Stopped" with Regenerate.
- **Read-only and no permission:** Cooper can answer, but the recommendations window doesn't offer changes the person can't make.

## 7. Narrow screens

- Below 900 wide the record page stacks its two columns.
- The sidebar chat becomes the floating window; the floating window fills the width with the page margin around it.
- At 375 the table scrolls sideways (see P-14 on keyboard access).

## 8. Accessibility

- Every entry point is a named kit button; Ctrl+. / ⌘. opens the bar; Esc closes the windows and returns focus to what opened them.
- The chat and the recommendations window are labelled regions; focus moves into them only when the person opens them.
- Cooper's field mark is a ring plus text, not colour alone; `cooperDoneLabel` is announced when the draft finishes.
- Kit gap: new answers are not yet announced to screen readers (WCAG 4.1.3, P-2).

## 9. Writing

- Prompts are real questions people ask ("What hasn't been updated in a while?"), never "Ask anything about…" (rule 8.46).
- Buttons name the change ("Add objective", "Assign owner"), never OK or Apply.
- Snackbars after a change: past tense, object first ("Objective added"). The chat line says the result and where Undo is.
- History times are relative ("2 hours ago", "yesterday"), older ones are dates (rule 8.30).

## 10. Do and don't

- **Do** let people confirm every change. **Don't** let Cooper apply anything on its own: trust comes from control.
- **Do** keep the chat and the recommendations window apart. **Don't** open both: one Cooper window at a time.
- **Do** show what Cooper read (sources, steps). **Don't** show an answer with no way to check it.
- **Do** put the Cooper button under the field it writes into. **Don't** write into a field the person is typing in.

## 11. Rules

8.20, 8.30, 8.46, 8.60, 8.66, 8.67, 14.12 in `guide/rules.md`.

## 12. Related and later

- Related: Global search, Notifications (Reminders), Canvas (recommendation markers on nodes), Comments (Cooper threads).
- Later: rating an answer (P-1), the first-open card (P-2), "Ask Cooper to explain" on selected text, Jump to latest (CO-1), Tooltip on a cut title (CO-2), SpeakingControl states (CO-3), recommendations window states (CO-4), resume a walkthrough (P-7).
