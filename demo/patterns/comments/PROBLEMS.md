# Comments: problems and open points

- **Pattern:** Comments (10. Comments in the scope)
- **Size:** part of a screen (pins and callout on the canvas, a push drawer at the end)
- **Screens:** `#map` (Value: comments on the framework canvas), `#map~comment-12` (a copied link: opens the drawer, scrolls to and opens thread #12), `#record` (Plan: an investment record, comments outside the canvas). Add `~light` for Light, or use the settings gear.
- **Open:** serve the repo root over http and open `demo/patterns/comments/index.html#map`.
- **Built:** Comments mode (C key or the header button) with the comment cursor; a click places a draft with CommentComposer (text, voice and Cooper modes, @mentions with "… notified" toast); CommentPin (unread / read / Cooper, preview on hover, roll-up count on a collapsed objective that expands it); CommentCallout (reply, mention, resolve / reopen, copy link, Esc closes, "Shape with Cooper" on action-required threads); CommentsPanel drawer (Unresolved / Resolved, search with Cooper suggestion, open, resolve, reopen, copy link); resolve toast with Undo; Review blocked while action-required comments are open.

## Now items not built

P-1 · Comments outside the canvas · Anchoring a comment to a record section, a field or a table row (marker, and where its thread opens) is not in the DS. `#record` shows the drawer and a callout above the page plus a "Not in DS" box. · Records, tables and documents are where most review talk happens. · a) a CommentMarker that sits in a section header / table cell and opens the callout as a Popover; b) drawer only, with "place" text. · a, with b as the fallback for rows.

P-2 · Delete a thread · CommentCallout doesn't pass `menuItems` to CommentThread, so there's no "Delete thread". The handover shows edit and delete with a confirmation, and "Edited" on a changed comment. · Users can't remove a wrong comment. · Add `menuItems` (or `onDelete`) to CommentCallout; delete asks to confirm (irreversible for others). · Add.

P-3 · Cooper reply flow · The handover shows a Cooper reply moving through processing → partial → complete → posted, and a "Cooper acknowledgement". The kit composer has a Cooper mode, but the posted state is a plain comment; there's no partial/streaming state in CommentThread. · Users can't tell Cooper is still writing. · Add a `pending` / `streaming` comment state to CommentThread. · Add.

P-4 · Voice reply · Voice mode in the composer records, but the handover's transcript states (starting, partial, complete into the field) aren't all in the kit. · Users don't see what's being transcribed. · Kit: show the live transcript in the field. · Confirm with the kit owner what's there.

## Behaviour differences and open questions

P-5 · Comment types · Question and Info threads look the same in the drawer; only Action required has a badge. · Colour isn't the issue; there's no signal at all, so "type" has no use. · a) a small badge for Question too; b) drop types except Action required. · b, unless the scope needs filtering by type.

P-6 · Action-required → Cooper recommendations · The handover leads an action-required thread to Cooper's recommendations (review, apply, evidence). The prototype shows the callout's Cooper suggestion button and a toast. · Open: which Cooper surface does it open (Cooper panel or a recommendation card)? · Cooper pattern decides.

P-7 · Resolve in the canvas · After resolving, the callout moves to the next unresolved thread (kit `resolve` returns the next id). Open: should it, or should it close? · Fast for reviewers, surprising for occasional users. · Keep moving on, but announce "Comment #n resolved, showing #m". · Keep.

## Accessibility

P-8 · Start a comment by keyboard · Comments mode places a comment with a pointer click only; there's no keyboard way to pick a spot or a node. The click surface is a plain div with no name (rule 9.26). · WCAG 2.1.1. · a) with Comments mode on, Enter on a focused node starts a comment on that node; b) a "Comment on selection" action in the FloatingBar. · a, plus b.

P-9 · Pins and callout at narrow widths · At ~600 wide the push drawer covers the callout and most pins. · Users can't read the thread they opened. · Drawer goes over (not push) under a width, or the callout opens inside the drawer. · Callout inside the drawer under 768.

P-10 · Many pins · Each pin is a Tab stop in screen order, not in thread order. · Keyboard users get a random order. · Kit: pins in thread number order; the drawer is the main keyboard path. · Document the drawer as the keyboard path.


## Open questions handed to the pattern team (Dec 16)

These are about how the pattern behaves or what it builds for launch, so the pattern team decides them. Each has the design system team's suggested answer as a starting point. If an answer needs a colour, token or component look to change, raise it as a proposal.

- **CM-U3 · An inline Cooper suggestion in the comment field now?** Suggested: Not now.
- **G11-A · Which comment parts to build?** Suggested: Now: CM-4 delete thread (confirm, toast with Undo), CM-5 full-width edit box with @ at its start, CM-6 pin stack (3 most recent, newest on top), CM-7 a resolved thread's pin leaves the canvas. Later: CM-1 start a comment at a point on the canvas, CM-2 real dictation.
- **11-P1 · What makes a thread a Cooper thread (the copper pin)?** The pin has three looks: blue = unread, glass = read, copper = Cooper. Nothing defines a Cooper thread: Cooper can reply inside a thread people started, be added to a thread, or leave a comment on a change it made itself, and nothing says whether a read Cooper thread stays copper or turns to glass. Please define when a pin is copper. The three looks stay in the kit as they are until then (owner, Dec 16). Suggested starting points: (1) colour means read state only (blue unread, glass read), and Cooper shows through its avatar in the pin; or (2) copper only when Cooper started the thread, glass once read.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · comments (demo/patterns/comments/index.html) · 2026-12-15
Ready to share: not yet (5 to fix)

1 Tokens         0 to fix · 4 layout sizes (fine)
2 Components     0 to fix · 2 gaps in the design system
3 Accessibility  2 to fix (axe on 3 screens + 3 open states, Dark and Light + hand check)
4 Content        3 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#map`, `#map~comment-12` (deep link, drawer open), `#record`. Open states checked: a pin's CommentCallout open, Comments mode on with a draft CommentComposer placed. axe-core 4.10 (the repo's own copy), tags wcag2a / 2aa / 21a / 21aa / 22aa, served over http, `?theme=dark` and `?theme=light`.

### To fix
- 3 · line 250 (+ 193–200) · Comments mode places a new comment with a pointer click only; the click surface is a plain div, and there is no keyboard way to pick a node → WCAG 2.1.1 failure. Fix: with Comments mode on, Enter on a focused NodeCard starts a draft on that node (PROBLEMS P-8 option a). The kit has no placement helper, so this is also a gap (below).
- 3 · line 220 · CommentButton gets `aria-pressed` and its `label` also flips to "Close comments" when pressed, so it is read "Close comments, pressed" → keep the kit label "Comments" and let `aria-pressed` carry the state (ARIA toggle pattern; best practice, not a hard WCAG failure).
- 4 · lines 229, 305 · prompts "Summarise the open comments", "Summarise the comments" → "Summarize …" (US spelling, rule 8.9)
- 4 · line 219 · toast action label "Open" on its own → name the target, e.g. "Open Collaboration prototype" (rule 8.10)
- 4 · lines 59–73, 286–288 · comment times are plain strings ("30 minutes ago", "yesterday") with no machine time → pass `dateTime` and let the kit format the relative time with the exact date in its Tooltip (rule 8.30, DD-15 B)

### Layout sizes (fine)
- Canvas geometry constants NW / NH / SH / GAP / SGAP / TOP (line 89) and the column width floor 200 (line 164)
- Callout and draft clamps in px (lines 267, 275–276: 12, 420, 440, 24, 240; `maxWidth: '90%'`)
- Pin offsets `dx` / `dy` in the sample threads
- `IFS.Icon name="cursor-comment" size={32}` (lines 252, 268)

### Gaps in the design system (tell the DS team)
- `#record` · anchoring a comment to a record section, field or table row (a marker outside the canvas, and where its thread opens): closest is CommentPin, which is canvas-only. Shown correctly as a dashed "Not in DS" box (P-1).
- `#map` · a Comments-mode placement surface (comment cursor, click or keyboard to place, focus into the composer): built by hand from a plain div + Icon (line 250); closest is CanvasBackground, which has no placement mode (P-8).

### Kit findings for the DS team (not prototype fixes)
- CommentPin: the avatar initials are visible text, but `label` replaces the accessible name ("Comment #12 by Jamie Tan on …"), so axe reports label-content-name-mismatch (serious, every pin, both themes; WCAG 2.5.3). Arguable, since initials aren't a label; the kit should hide the initials from the name calculation. The same happens on CollaborationBadge.
- Pins are tab stops in screen order, not thread order (P-10). Already in PROBLEMS.md.
- CommentCallout has no delete thread (no `menuItems`), and CommentThread has no streaming Cooper state (P-2, P-3). Already in PROBLEMS.md.

### Today's kit changes
- CommentComposer is used as is (only `style={{ flex: 1 }}` for layout), so it shows the new text-field style. No override of the composer, the Cooper orb or the CooperChip. Nothing to report.

### Hand checks (by reading the code)
- Keyboard: everything except comment placement is kit components (CommentButton with the C hotkey, pins, callout, drawer, composer). Esc drops a draft, then closes the callout.
- Names: every icon-only button has a name (axe: no button-name findings; no unnamed focusables).
- Colour alone: unread / read / Cooper pins differ by more than colour (Cooper avatar, inactive avatar); types: P-5 notes Question and Info look the same.
- Headings: h1 "Network value framework" / "North feeder upgrade", then the canvas columns (aria-level 2) and the drawer h2 "Comments". In order.
- Hover vs focus: pin previews are kit (hover and focus).
- Static check: "Shape with Cooper" Title Case is a false positive (Cooper is a name); the "!" hit at line 198 is code (`!b`), not copy.


### PROBLEMS.md notes
- P-8 (keyboard placement) is a real WCAG 2.1.1 failure, not only an open point: listed under To fix here.
- PROBLEMS.md doesn't mention the axe label-in-name finding on pins (kit).

Fix the 5 items now?
