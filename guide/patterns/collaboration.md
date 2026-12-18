# Collaboration

- **Eyebrow:** Patterns · Working together
- **What it's for:** the owner of a record invites people as Editor or Viewer, reminds and removes them, and everyone sees who is on the record and who is online.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/collaboration/index.html` (`#framework`, `#library`, `#invite`; add `~light` for Light)

## 1. When to use

Use it on a record that several people work on: a framework, a model, an investment. The collaborators button sits in the record's `EntityHeader`, next to comments; live cursors show on a canvas (the framework map).

Don't use it to send something for approval: approvers come from the approval chain (Workflow pattern), and the counter never counts them. Don't use it for asking for access: that is later (section 12). Sharing is a copy link (owner Dec 17: fine).

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**: the framework map with the collaborators panel open.

## 3. Parts

1. **Collaborators button** (`CollaboratorsButton`, inside `CollaboratorsMenu`). "accepted/invited", the owner included: owner only shows 1/1, "3/5" means 5 invited and 3 have accepted. Approvers and reviewers aren't counted. Opens the panel.
2. **Collaborators panel** (`CollaboratorsPanel`, 320 wide). Search "Invite by name or role", the role filter, then three groups: People with access (the owner first), Awaiting, Suggested by Cooper.
3. **Person row** (`CollaboratorRow`). Avatar (dashed while the invite is open; the online dot when the person is in the record now), name and job role, then one control: Owner, the access select, or + to invite.
4. **Access select** (`RoleSelect`). Editor, Viewer, a divider, Remove.
5. **Reminder** (the bell on an Awaiting row). Sends the invite again; then, for 24 hours, the row shows the bell as an icon-only button with "Notified" in its tooltip and accessible name, and the job role keeps its one line (CO-P13, from the kit).
6. **Invite and edit modal** (`InviteCollaboratorModal`). The person, their access, and the brief by Cooper, which the owner can edit before it goes. Opening an Awaiting row opens the same modal to edit the brief (Save).
7. **Remove modal** (`RemoveCollaboratorModal`). "Remove this collaborator?" with the person and what they lose: "They lose access to {record}." (`CollaboratorsMenu recordName`, CO-P14).
8. **Live cursors** (`LiveCursors`). The cursors of the others who are online; someone off the visible area is parked at its edge, pointing to where they are. Near the end or bottom edge the name tag flips to the other side of the pointer, so it is never cut off. Cooper's cursor shows only while Cooper changes the canvas, and its tag says what it is doing: "Cooper · Adding a value model" (`task`, CO-P6).
9. **Collaboration badge** (`CollaborationBadge`, in a library table cell). What waits for you on that record: a reply, a review, an invite to accept.
10. **Follow** (the title menu ▾ on the record, "Follow" / "Unfollow"). Updates on the record go to your notifications.

## 4. Kinds

| Who | What they see |
|---|---|
| Owner | Everything: invite, change access, remind, remove, edit a brief |
| Editor | The panel, read-only: who is in and who is online |
| Viewer | The panel, read-only; the record is read-only with the view-only notice (rule 14.12) |
| Invited, not yet accepted | The record, read-only, with an info `InlineNotification` "{Name} invited you to edit {record}": Accept (Secondary) and Decline (Tertiary, `secondaryAction`) (`#invite`, CO-P1) |

## 5. How it works

1. **Invite by name or role.** Type in the panel's search; results show by name or job role, narrowed by the role filter. Hover a person: +. Click: the invite modal with Cooper's brief for that person. Invite: the person moves to Awaiting, the counter goes up ("3/6") and a toast confirms.
2. **Invite a suggestion.** People Cooper suggests are in their own group; the same + and modal.
3. **No one found.** An empty state with suggestions that fill the search.
4. **Edit a brief.** Open an Awaiting row: the same modal with Save. With no change, Save just closes.
5. **Remind.** The bell on an Awaiting row sends the invite again: snackbar "Reminder sent. You can send another in 24 hours.", and the row shows the Notified bell. The bell shows only 24 hours after the last invite or reminder. A reminder reuses the invite and its brief and doesn't change the counter.
6. **Change access.** Editor or Viewer in the access select, at once.
7. **Remove.** Remove in the access select, then confirm in the modal. The person leaves the panel and the counter goes down.
8. **Follow.** "Follow" in the record's title menu; the snackbar says updates go to your notifications.
9. **Accept or decline (invitee).** The read-only record shows the invite as an info message. Accept: the message goes and the person can edit. Decline: back to the list. Both say so in a snackbar.

Every event (invited, accepted, declined, reminded, removed, access changed) goes to the notifications of the people it's about and to the record's Activity log.

## 6. States

- **Owner only:** the counter shows 1/1 and the panel has the owner and Cooper's suggestions. There is no empty panel: the owner is always in it.
- **Owner with open invites, some accepted, all accepted:** the counter and the groups follow.
- **Notified:** an Awaiting row within 24 hours of the last invite or reminder.
- **Read-only:** editors and viewers see the panel without controls.

## 7. Narrow screens

- The collaborators button keeps its place in the header at every width; the panel opens as a popover from it, 320 wide.
- At 375 the panel must stay on screen: today the kit lines its end up with the button, so its start is cut off (PROBLEMS.md P-12, a kit fix).
- In the library table the Collaboration column scrolls sideways with the table (rule 3.23); the badge stays reachable by keyboard.

## 8. Accessibility

- The collaborators button shows the counter, has a tooltip and says whether the panel is open (`aria-expanded`); the panel has its title, and Esc closes it (rule 9.6).
- Rows: the online dot is also in the name ("Jamie Tan, online"); the bell is an icon button with a tooltip (rule 9.2).
- Live cursors are decorative and hidden from screen readers; "{name} joined" and "{name} left" are announced politely. Cursors move on their own, so the canvas has a **Show cursors** switch to stop them (WCAG 2.2.2).
- Modals trap focus and return it to the row that opened them (rule 14.13).

## 9. Writing

- One verb for the flow: **Invite** (words.md); the modal's button is "Invite", the edit mode's is "Save".
- Groups: "People with access", "Awaiting", "Suggested by Cooper"; sentence case.
- Snackbars (the result of your own action, TOAST-P): "Reminder sent. You can send another in 24 hours."; past tense (rule 8.20).
- Cooper's brief is labelled "Brief by Cooper" (rule 8.69).
- The search placeholder names what it searches: "Search by name or role" (rule 8.46), the same words as the approval pattern's people search.

## 10. Do and don't

- **Do** show who is online on the avatars and the cursors. **Don't** use colour alone for online: the name says it too.
- **Do** let the owner edit Cooper's brief before it goes. **Don't** send a brief nobody has seen.
- **Do** confirm a removal. **Don't** confirm a change of access: it applies at once and can be changed back.
- **Do** keep Follow in the title menu. **Don't** put a Follow button of its own in the header.

## 11. Rules

3.17 (widths), 5.1 (motion, collaborator cursors), 8.10, 8.20, 8.46, 8.69, 9.2, 9.6, 14.1, 14.2, 14.12 (toasts, view-only record), 14.13 (modals).

## 12. Related and later

Related: Comments (the comment button sits next to the collaborators button), Notifications (where the events go), Activity (the log), Workflow (approvers, not collaborators), Canvas (where cursors show).

Later (Backlog): richer presence (busy, away), an "Editing now" ring on avatars, request access, leave a record, invite several people at once.
