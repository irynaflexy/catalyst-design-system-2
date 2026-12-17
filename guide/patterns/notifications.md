# Notifications

- **Eyebrow:** Patterns · Screen frame
- **What it's for:** which message goes where: a snackbar, a toast notification, an inline notification, or the notification tray.
- **Status:** Not reviewed yet
- **Size:** Small
- **Prototype:** `demo/patterns/notifications/index.html` (`#light` for Light). Use the "Try the messages" buttons; the bell opens the tray.

## 1. When to use

| Message | Use | Stays |
|---|---|---|
| The result of your own action ("Changes saved", "Deferred to FY29" with Undo) | `Snackbar` (`IFS.snackbar`): one line at the bottom centre, Undo at the end, no ✕; only the latest shows (TOAST-P, owner Dec 17) | 5 to 7 s, 10 s with an action (then until your next command) |
| Something someone else did while you are in the app, or a system message (sync late, upload failed, a long job's progress) | Toast notification (`IFS.toast`) at the top end, with their avatar or the status; the same item lands in the tray | 5 to 7 s; warning, error and progress stay until closed |
| A problem or condition of the page you are on | `InlineNotification`: info, warning or error | Until the problem is fixed; errors and page conditions have no ✕ |
| What happened while you were away | The notification tray, from the bell | 30 days, longer with the date filter |

Success is always a snackbar (your own action) or a toast (from elsewhere), never inline (rules 8.52 to 8.56, 14.12). To-dos live on Home, not in the tray: the tray holds updates only.

## 2. The pattern

Each kind live and inline, next to one line on when it shows.

## 3. Parts

1. **Snackbar** (`IFS.snackbar`, TOAST-P). Bottom centre of the content area, one float inset above the context bar, centred in the room left beside an open end-side panel or drawer. One line: the message fills it, the one action (Undo) at the end, no ✕. A new one replaces the one on screen: no stacking, no "+n more". Hover or focus holds it.
1. **Toast notification** (`IFS.toast`). One stack at the top end, near the bell, newest on top, multi-line. While a panel, drawer, popover or Cooper window is open on the end side, the stack sits just to the start side of it, never on it. At most 3 show; older ones fold into "+n more" (on the toast surface, B4). Warning and error toasts stay until closed; hover or focus holds a toast.
2. **Inline notification** (`InlineNotification`). At the top of the page content, above what it is about. Pass `closable={false}` for errors and page conditions.
3. **Bell** (`NavBar` `hasNotifications`). The dot means "new since you last opened the tray". It clears when the tray opens.
4. **Notification tray** (`NotificationTray`). Category tabs, cards newest first, Mark all as read, sort & filter, and an end line.
5. **Notification card** (`Card kind="notification"`). Who, what changed, the item, the time; an unread dot. A group card holds several updates on one item.
6. **Sort & filter** (`FilterPanel kind="fields"` in the tray). Sort by, Date, Product area, Work items, Read status, From.

## 4. Kinds

- **Snackbar:** a message, or a message and one action (Undo).
- **Toast notifications:** default, warning, error, with an avatar, progress; with one or two actions.
- **Inline:** info, warning, error. No success.
- **Cards:** single update, a group of updates on one item, a Cooper summary group, an unavailable item (deleted).

## 5. How it works

1. **Your own action.** You save or defer; a snackbar confirms it at the bottom, with Undo when the action can be undone.
2. **Someone else's action while you're in the app.** A toast with their avatar shows, and the card lands on top of the tray, unread. The bell gets its dot.
3. **The tray is open when it happens.** No toast: the card lands on top, unread, and the bell gets no dot.
4. **Open a card.** The item opens on what changed; the card turns read.
5. **Open a group.** The group expands in place and its updates turn read. Nothing else moves.
6. **Mark all as read.** Reads what is in view (the tab and the filters); order, groups and counts stay. No toast, no Undo.
7. **Sort & filter.** The filter button opens one popover: Sort by first, then filters that combine with AND. A pick applies at once; Clear all resets. The button's dot shows that filters are on. A group shows when at least one of its updates matches, and lists only those.
8. **A problem on the page.** An inline error stays until it is fixed; the primary action stays available and says what to fix first when pressed.

## 6. States

- **Tray empty:** one line per category ("No mentions notifications") and what shows up there.
- **No matches for the filters:** "No notifications match these filters" with Clear all.
- **Unavailable item:** the card shows "Unavailable" and opens nothing.
- **Loading and error:** not written yet.
- Every state shows in Dark and Light.

## 7. Narrow screens

Not written yet. The tray is 440 wide (`--layout-region-panel`); its tabs scroll sideways when they don't fit.

## 8. Accessibility

- Toasts are announced through the kit's live region; Esc closes the newest toast and focus stays where it is (rule 9.6).
- The tray returns focus to the bell when it closes. Esc in the sort & filter popover closes only the popover.
- Unread is said in words on each card, not only by the dot.
- Every inline notification and toast has an icon and a title, so colour is never the only signal.

## 9. Writing

- Snackbars for your own action: past tense, object first ("Deferred to FY29").
- Someone else's action: their name, the verb, the item in curly quotes ("Taylor Kim approved “North substation upgrade”").
- Errors say what happened and how to fix it ("This investment can’t be sent for approval yet", action "Add a value model").

## 10. Do and don't

- **Do** show success as a snackbar (your own action) or a toast (from elsewhere). **Don't** add a success inline notification.
- **Do** keep inline errors until the problem is fixed. **Don't** give them a ✕.
- **Do** let a new card land quietly while the tray is open. **Don't** show a toast on top of the tray.
- **Do** keep the tray to updates. **Don't** put buttons or "Action required" on cards: to-dos live on Home.

## 11. Rules

8.23, 8.33, 8.52–8.56, 9.6, 14.12.

## 12. Related and later

**Related:** Nav bar and app shell, Activity. Components: `NotificationTray`, `Card kind="notification"`, `InlineNotification`, `FilterPanel`, `NavBar`.

**Later (Backlog):** the notification preferences page, an app-wide banner. (The progress toast and the 3-toast limit are in the kit since 2.1.1: F-5, F-4.)
