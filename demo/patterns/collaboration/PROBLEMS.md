# Collaboration: problems and open points

- **Pattern:** Collaboration (11. Collaboration in the scope)
- **Size:** part of a screen (header button + panel, cursors on the canvas, a list column)
- **Screens:** `#framework` (the owner on a framework: collaborators button and panel, invite, Editor / Viewer, remove, reminders, follow, live cursors with Cooper), `#library` (frameworks list with collaborators and a collaboration badge per row), `#invite` (the invitee's side). Add `~light` for Light, or User settings in the initials menu.
- **Open:** serve the repo root over http and open `demo/patterns/collaboration/index.html#framework`.
- **Built:** CollaboratorsMenu (CollaboratorsButton "4/6", panel with People with access / Awaiting / Suggested by Cooper, search, invite modal with Cooper brief, Editor / Viewer RoleSelect, remove modal, reminder bell → "Reminder sent" toast and "Notified" state), online dots, LiveCursors (three people incl. Cooper, parked at the edge when off-screen) with a Show cursors switch, FollowButton, AvatarGroup and CollaborationBadge in table cells.

## Now items not built

P-1 · Invitee view · The invitee's Accept / Decline view is not in the DS (who invited you, role, Cooper's brief, Accept, Decline, and what happens next). `#invite` shows a "Not in DS" box. · Every invite and reminder deep-links here; without it the flow has no end. · a) a page-level InlineNotification with Accept / Decline above a read-only framework; b) a modal on arrival. · a: the invitee sees what they're accepting.

P-2 · Automatic reminders · The handover describes auto-reminders after N days, in-app and by email, which stop when the invite is accepted, declined, the person removed or the framework archived, each logged in the Activity log, and per-user notification preferences. The kit only has the manual 24 h reminder. · Owners have to chase by hand. · These are mostly service behaviour; the DS needs: the reminder entry in Activity and a setting row. · Log in USER-SETTINGS; Activity pattern adds the entry type.

## Behaviour differences and open questions

P-3 · Reminder toast copy · The handover's toast reads as one line ("Reminder sent. You can push again in 24h"); the kit shows "Reminder sent" with "You can send another in 24 hours." as the description. · Kit wins (rule 8.20 style). · Keep the kit. · Keep.

P-4 · Search placeholder · The panel's search field placeholder shows a person's name ("Jordan Price") from the kit default. · Placeholder looks like a value and is a made-up person on every screen. · Kit: placeholder "Search people". · Kit fix.

P-5 · Live cursors and Follow · Open: does Follow (bookmark the record) belong next to the collaborators button on an entity, or only in lists? FollowButton's API notes say don't place it on its own. · Two "people" controls side by side may confuse. · Keep it in the list row and the title menu only. · Decide with the Notifications pattern.

P-6 · Cooper as a collaborator · Cooper's cursor moves on the canvas like a person's. Open: what is Cooper doing there (drafting, reviewing)? There's no label beyond "Cooper". · A moving cursor with no purpose is noise. · Show Cooper's cursor only while Cooper is changing the canvas, with what it's doing in the name tag. · Confirm with the Cooper pattern.

## Accessibility

P-7 · Live cursors · Cursors move every 1.4 s; there's no pause in the kit (the prototype adds a "Show cursors" switch). · WCAG 2.2.2 (moving content that starts on its own needs a way to stop it). · Kit: a setting to hide others' cursors, remembered. · Add a setting row.

P-8 · Online dot and reminder · Screen readers get "{name}, online" (good), but on screen the green dot is the only sign; the reminder button is named "Send a reminder" without the person's name. · WCAG 1.4.1 (colour alone, for sighted users) and 2.4.6. · Dot gets a tooltip "Online" and a ring shape; name the button "Send {name} a reminder". · Both, kit fix.

P-9 · Narrow widths · At ~600 the Collaboration column of the list scrolls off to the side. · The badge is the call to action. · Collaboration column before Owner on narrow screens, or the badge moves under the name. · Table pattern decides.

P-10 · check.mjs · Flags the documented map slot classes (`ifs-slots`, `ifs-slot-tools-bottom`) as "kit class used by hand". · False alarm. · Allow-list them. · Allow-list.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · collaboration (demo/patterns/collaboration/index.html) · 2026-12-15
Ready to share: not yet (2 to fix)

1 Tokens         0 to fix · 2 layout sizes (fine)
2 Components     1 to fix · 1 gap in the design system
3 Accessibility  0 to fix (axe on 3 screens + 1 open state, Dark and Light + hand check)
4 Content        1 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#framework`, `#library`, `#invite`. Open state checked: the CollaboratorsMenu panel open (People with access / Awaiting / Suggested by Cooper). axe-core 4.10 (the repo's own copy), wcag2a / 2aa / 21a / 21aa / 22aa, over http, `?theme=dark` and `?theme=light`.

### To fix
- 2 · line 136 · `IFS.FollowButton` placed on its own in the EntityHeader actions → api.md says FollowButton is only placed inside other components ("don't place on its own"). Move it into the row or title menu where the kit places it, or drop it from this screen (PROBLEMS P-5 already suggests this).
- 4 · line 138 · toast action label "Open" on its own → "Open Comments prototype" (rule 8.10)

### Layout sizes (fine)
- Canvas geometry constants NW / NH / GAP / TOP (line 102) and the column width floor 200 / default 260 (lines 113–115)

### Gaps in the design system (tell the DS team)
- `#invite` · the invitee's Accept / Decline view (who invited you, the role, Cooper's brief, Accept, Decline, what happens next): closest is InlineNotification with actions above a read-only page, which has no brief or role. Shown correctly as a dashed "Not in DS" box (P-1).

### Kit findings for the DS team (not prototype fixes)
- LiveCursors: `aria-label` on a plain div with no role (axe aria-prohibited-attr, serious, both themes; WCAG 4.1.2). Give the container `role="group"` (or drop the label).
- LiveCursors, Light only: name pills fail contrast. "Sam Kowalski" dark text on blue 3.42:1, "Cooper" dark text on a near-black red pill 1.09:1 (needs 4.5:1; WCAG 1.4.3). Dark passes. The pill text colour doesn't switch with the Light theme.
- CollaborationBadge (`#library`): the badge's visible text (label plus avatar initials) isn't fully in its accessible name (axe label-content-name-mismatch, serious, both themes; WCAG 2.5.3). Same root cause as CommentPin.
- Collaborators panel: the online dot is the only visual sign of "online" (WCAG 1.4.1), and the reminder button is "Send a reminder" without the person (2.4.6) (P-8). Already in PROBLEMS.md.
- Panel search placeholder defaults to a made-up person's name ("Jordan Price"); rule 8.46 says "Search people" (P-4). Kit content fix.

### Today's kit changes
- No comment field, Cooper orb or CooperChip override in this prototype. Nothing to report.

### Hand checks (by reading the code)
- Moving content (2.2.2): live cursors move on their own; the prototype adds a "Show cursors" Switch (line 150), so it passes here. The kit has no remembered setting yet (P-7).
- Keyboard: all controls are kit components; table rows and the badge are kit. No own clickable elements.
- Headings: `#framework` h1, columns (aria-level 2), panel h3 sections; `#library` and `#invite` one h1 each.
- Colour alone: statuses are Indicators with words; online dot as above (kit).
- Static check: `ifs-slots` and `ifs-slot-tools-bottom` are the documented slot classes (rule 13.1–13.2), so they're fine, not "kit class used by hand" (P-10 is right).
- Sample data: made-up people and frameworks; "—" for an empty Collaboration cell follows rule 8.39.


### PROBLEMS.md notes
- Doesn't mention the LiveCursors Light-theme contrast failure or the aria-label-on-div finding (both kit).

Fix the 2 items now?

## Figma check (Dec 17)

Checked against the Collaboration flows in the Patterns file (Change role, Collaborator, States, Invite by name or role, Remove, Invite suggested, Push awaiting user, and their dev notes). The kit matches the flows: the "accepted/invited" counter with the owner counted (owner only = 1/1; approvers not counted), the three groups, the dashed Awaiting avatar, the online dot, search by name or role with the multi-select role filter, no results with suggestions, + on hover, the invite modal with the editable Cooper brief, an Awaiting row opening the same modal to edit the brief (Save), Editor / Viewer / Remove in the access select, the remove confirm, the bell on an Awaiting row, "Notified", and the 24 h limit. No empty panel (dev note: the owner is always in it): the kit has none.

Built as the kit has it where Figma differs (Figma fixes, nothing to build):
- Group titles in capitals ("IN PROJECT", "AWAITING", "SUGGESTED PEOPLE BY COOPER") → "People with access", "Awaiting", "Suggested by Cooper" (rule 2.9, words.md).
- Invite modal titled "Add collaborator" with "Send invitation" → "Invite collaborator" with "Invite" (words.md: one verb, Invite; rule 8.10). The edit mode's title is "Edit collaborator" with Save.
- Reminder toast as one line, "Reminder sent. You can push again in 24h." → title "Reminder sent", description "You can send another in 24 hours." (P-3, rule 8.20; "push" isn't in the word list).
- Remove modal text "This action will revoke the collaborator's invite to the framework" → the kit's "They lose access." `CollaboratorsMenu` has no prop for the record's name, so the screen can't say "…to Network value framework" (kit suggestion below, P-14).
- The toast spec in the flows (4 s) → rule 14.12 timing (5 s without an action).

Not in the flows: live cursors, Follow, the library badge and the invitee's view (scope rows are Now; built from the kit as in the head start).

## Fixed (Dec 17)

- The 2 "To fix" items of the Dec 15 Alloy check: FollowButton is no longer a button of its own in the header; Follow / Unfollow is in the record's title menu ▾ (with Activity first, rule 12.1), as P-5 suggests. The Comments toast action is "Open Comments prototype" (rule 8.10).
- Draft is a neutral `Indicator` (was gray), as in the other patterns.
- Both record headers have the title menu ▾ with Activity first (the kit warned: an entity header with an ID needs it, rule 12.1).
- P-5 closed: Follow lives in the title menu.

## New kit findings (Dec 17, skipped: component)

- **P-11 · Reminder toast over the panel.** The toast after a reminder sits on top of the panel's search and role filter, the next things people use; in the flows it sits above the panel. Suggestion: place toasts clear of an open popover (same family as the Widget builder and Cooper toast findings).
- **P-12 · Panel cut off at 375.** The 320 popover lines its end up with the button, so at 375 its start is off screen (names cut, WCAG 1.4.10). Suggestion: keep the popover inside the viewport (shift it, or full width minus the margins below 600).
- **P-13 · Name cut when "Notified" shows.** "Finance pa…": the Notified button takes the room of the job role. The flows keep the role whole. Suggestion: the icon-only bell with "Notified" in its tooltip, or let the role wrap.
- **P-14 · Remove modal can't name the record.** `CollaboratorsMenu` takes only the controller, so the remove body stays "They lose access." Suggestion: a `recordName` (or `removeBody`) prop passed to `RemoveCollaboratorModal`.

- **P-15 · Access menu under the next row, rows show through it.** Each `RoleSelect` makes its own stacking context (`position: relative; z-index: 1`), so an open list (z-index 300 inside it) is painted under the next row's select; and the list's glass (`backdrop-filter`) can't blur inside the panel's own glass, so the rows below show through. **Worked around in the prototype** (layout CSS, no kit change): the open select is lifted (`:has(.ifs-role-select__list)`) and the list in the panel uses `--color-surface-elevation-1-solid`. Suggestion for the kit: raise the select while it is open (or portal the list), and give lists that open inside a glass panel a solid surface.

## Skipped (need component changes, on hold)

P-4 placeholder "Jordan Price" (kit default), P-7 a remembered setting to hide cursors, P-8 online dot shape and "Send {name} a reminder", P-9 narrow list column (Table pattern), P-10 check.mjs allow-list; kit findings: LiveCursors `aria-label` on a div with no role, LiveCursors name pills in Light (contrast), CollaborationBadge name doesn't contain its visible text (WCAG 2.5.3), P-11 to P-14.

## Open questions for the owner

- **P-1 · The invitee's Accept / Decline view** (Now, not designed). It can be built from kit parts without a component change: an info `InlineNotification` at the top of the record ("Morgan Lee invited you as an editor" + Cooper's brief, Accept and Decline), over the read-only record, the same way rule 14.12 shows a view-only record. Build it like that, or keep the "Not in DS" box until it is designed?
- **P-6 · Cooper's cursor.** It wanders like a person's. Show it only while Cooper is changing the canvas, with what it is doing in its name tag ("Cooper · drafting a model")?

## Checks (Dec 17)

- `node tools/color-lint.mjs` and `node tools/check-direction.mjs`: clean.
- axe (WCAG 2.2 A + AA) on `#framework` (panel closed and open), `#library`, `#invite`, in Dark and Light, `#framework` at 375 and `#library` at 600: only the kit findings above (LiveCursors label, CollaborationBadge name; at 375 the folded StageProgress name, app-shell P-7). No sideways page scroll at 600 or 375.
- Flows: open the panel, remind (toast, "Notified"), search "Ca" (one result), title menu ▾ (Activity, Follow), access menu on the first row (Dark and Light: on top of the next rows, solid).

## Settled by the owner's decisions (Dec 17, applied after the merge)

- **P-1 · Settled (CO-P1 A).** The invitee view is the read-only record with an info `InlineNotification` "Morgan Lee invited you to edit Fleet renewal framework", Accept (Secondary) and Decline (Tertiary, the kit's new `secondaryAction`). `#invite` uses it; the "Not in DS" box is gone. Accept and Decline show a snackbar.
- **P-6 · Settled (CO-P6 A).** Cooper's cursor shows only while Cooper changes the canvas, and its tag says what it is doing ("Cooper · Adding a value model", kit `task`). On `#framework` the prompt "Add a value model for water use" shows it for a few seconds.
- **P-13 · Settled (CO-P13).** After a reminder the row shows the bell as an icon-only button with "Notified" in its tooltip; the job role keeps its line. From the kit, no prototype change.
- **P-14 · Settled (CO-P14).** `CollaboratorsMenu recordName="Network value framework"`: the remove dialog says "They lose access to Network value framework."
- **P-11 · Answered (TOAST-P).** The reminder is the result of the person's own action: the kit shows it as a snackbar at the bottom of the content area, so it no longer covers the panel's search. Follow / Unfollow in the prototype are snackbars too.
- **P-12, P-15 · Fixed in the kit** (the panel at 375, lifted access lists). The prototype's P-15 layout CSS still works and can go on the next pass.
- **Share = copy link · Fine (owner Dec 17).**
