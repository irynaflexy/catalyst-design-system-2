# Comments

- **Eyebrow:** Patterns · Working together
- **What it's for:** threaded comments anchored to a spot on any screen, a canvas node or a page area (a record section, a table row): pins, the thread callout, the Comments panel, the composer and the comment button in the header.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/comments/index.html` (`#map` comments on the framework map, `#map~comment-12` a copied link to comment #12, `#record` an investment record; `~light` in the address for Light, or the gear)

## 1. When to use

Use it when people review something together and the talk belongs to a part of it: a node on the framework map, a model, a measure. A comment stays where it was made, so the next person sees it in place.

Don't use it for a chat with Cooper (use Cooper), for changes the system makes (use Activity), or for approving (use Workflow: approval). Comments act the same on every screen, canvas or not (SCOPE, owner Dec 17): comment mode, click a spot, a pin is placed there, the same thread and panel.

## 2. The pattern

Live at real size inside the app frame, on the framework map, with **Open full screen**.

## 3. Parts

1. **Comment button** (`CommentButton`, in `EntityHeader`). Opens the Comments panel and Comments mode; the dot shows unread comments. Shortcut C.
2. **Pins** (`CommentPin`). One per thread, on the node or the page spot it is about. Blue: unread. Glass: read. Copper: a comment Cooper wrote, until you open it. Hover or focus shows a preview; a click opens the thread.
3. **Roll-up pin** (`CommentPin` with `count`). On a closed column of the map: how many comments are inside. A click opens the column and shows its comments.
4. **Thread callout** (`CommentCallout`). The whole thread next to its pin: replies, the composer, ⋯ (Copy link; on a resolved thread also Unresolve), ✓ Resolve, ✕. Action required threads add Shape with Cooper.
5. **Comments panel** (`CommentsPanel`, push panel). Unresolved and Resolved, the Cooper search, one card per thread (`CommentDrawerCard`): number, place, author, time, the first comment cut to three lines, the Action required chip and the unread dot.
6. **Composer** (`CommentComposer`). Text, voice and Cooper modes; @ lists people; Enter sends.
7. **The map** (the Canvas pattern: `CanvasBackground`, `CanvasColumns`, `NodeCard`, `ValueMapButton`). Opens as the level overview; the column strip and the camera follow the canvas. On a canvas the kit's comment mode is `CanvasBackground commentMode` (CM-P12).
8. **Comment layer** (`CommentLayer`). On any other page area (the `#record` page): the comment cursor while comment mode is on, a click or Enter on a focused item places the pin there, Esc leaves; the pins stay on their spot as the page scrolls.

## 4. Kinds

| Kind | When |
|---|---|
| Action required | Someone has to do something before review. The only type with a chip; the Review button waits for these. |
| Question | Someone asks; no chip. |
| Info | A note for others; no chip. |
| Cooper | A comment Cooper wrote: copper pin until opened. |

## 5. How it works

1. **See what's there.** The map opens with one node per column. A roll-up pin on a column shows how many comments it holds.
2. **Open a column.** The roll-up pin (or the level node, or its Expand) opens the column; the camera moves to it and the panel shows that column's comments. Collapse all shows everything again.
3. **Open a thread.** A pin opens its thread in place. A panel row opens the column, moves the camera to the node and opens the thread there. Only one thread is open at a time; Esc closes it.
4. **Add a comment.** Turn on Comments mode with the header button or C: the pointer becomes the comment cursor. Click a node or an empty spot, or move to a node with Tab and press Enter. Type, @ someone if they need to know, press Enter. The pin and the panel row appear; people you mention are notified.
5. **Reply.** In the thread: text, voice, or Cooper drafts it. Your own replies have ⋯ Edit and Delete; Delete asks first, then offers Undo.
6. **Resolve.** ✓ in the thread or on the card. The next unresolved comment opens; the snackbar says which, with Undo (TOAST-P: the result of your own action). Resolved threads move to the Resolved tab, and their pins leave the map.
7. **Reopen.** On a resolved thread: ⋯ › Unresolve.
8. **Share.** ⋯ › Copy link. The link opens the map with the panel and the thread open.
9. **On a record page.** The same: the comment button turns on comment mode and opens the panel; click a section (or Enter on it), type, press Enter. The pin stays on that spot.
10. **Cooper replies.** A thread stays the person's thread when Cooper replies; Cooper's reply shows Cooper's avatar inside it (CM-COOP A).

## 6. States

- **No comments yet:** the panel's empty state; nothing on the map.
- **All resolved:** "All comments have been resolved" with "Ready to proceed to review." (kit).
- **Search without a match:** "No results for …" with a suggestion (kit).
- **Read-only (Active framework):** threads can be read and replied to; Comments mode is off. Not drawn yet.
- **Loading:** the map's node skeletons (Canvas pattern); pins appear with their nodes.
- Every state in Dark and Light.

## 7. Narrow screens

- The panel pushes the map; below 1100 it sits over the map (rule 13.11).
- The map fits down to 50% so nodes keep a 24 px target, then pans.
- At about 600 the panel covers the callout (P-9): the panel is the way to read threads there. At 375 the record page doesn't scroll sideways.

## 8. Accessibility

- Every pin is a button named "Comment #12 by Jamie Tan on Cost of failure model"; a roll-up pin is "Open Value models: 2 unresolved comments".
- Comments mode works by keyboard: Tab to a node, Enter starts a comment on it, focus goes into the composer; Esc drops the draft, then closes the thread. Nothing covers the canvas, so its nodes stay in the Tab order.
- The panel is the main keyboard path: rows in order, newest first (pins on the map follow screen order, P-10).
- Times are `<time>` with the exact date in a tooltip, reachable by keyboard (rule 8.30).
- Mentions and resolves are announced through their snackbars.

## 9. Writing

- "Comment #12 resolved", "Showing comment #11." with Undo; "Comment #12 reopened"; "Morgan Lee notified" with "They get it in their notifications."
- No snackbar for a comment you just added: the pin and the row show it.
- The composer says "Add a comment"; the panel search says "Search comments".

## 10. Do and don't

- **Do** anchor a comment to the thing it is about. **Don't** leave comments floating on the empty canvas when a node is meant.
- **Do** mark only Action required. **Don't** give every type a chip.
- **Do** let a panel row take people to the comment in place. **Don't** expand threads inside the panel.
- **Do** keep the canvas reachable in Comments mode. **Don't** cover it with a click layer.

## 11. Rules

8.20 (no toast for what the screen shows), 8.24 (delete asks first), 8.30 (times), 8.46 (placeholders), 9.6 (Esc), 13.1–13.4, 13.10–13.11 (slots and camera on a canvas), 14.12 (toast timing).

## 12. Related and later

Related: Canvas (the map), Collaboration (who is here, cursors), Notifications (mentions), Cooper (Shape with Cooper), Workflow (Review waits for Action required).

Later (Backlog in the scope): inline Cooper suggestion in the field, reactions, attachments, an "Edited" marker, saving and failed to send with retry, private comments. Not needed: rich text.
