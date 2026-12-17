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
