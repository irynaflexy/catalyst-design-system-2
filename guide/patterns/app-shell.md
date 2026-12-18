# Nav bar and app shell

- **Eyebrow:** Patterns · Screen frame
- **What it's for:** the frame every screen sits in: the nav bar, the side nav, the header, the content, panels and the bar at the bottom.
- **Status:** Not reviewed yet
- **Size:** Whole screen
- **Prototype:** `demo/patterns/app-shell/index.html` (screens `#list`, `#plan`, `#record`, `#map`, `#settings`; add `~light` for Light, `~w760` for a narrower frame)

## 1. When to use

Every screen in the product sits in the same frame. Build it with `AppShell`: the nav bar, side nav, header, panels and bottom bar stay put, and only the content scrolls.

Don't use it for the sign-in screen: it has no product frame (rule 3.20).

## 2. The pattern

The whole screen, live, with **Open full screen**. The numbers match the parts below.

## 3. Parts

1. **Nav bar** (`NavBar`). 48 high, full width, on top. The logo, the stages (Home, Value, Explore, Build, Plan, Results) with one current, then search, settings, notifications and the avatar (see Nav bar utilities in section 5).
2. **Avatar** (`Avatar` with `onClick`). Opens the Settings page. It has no menu.
3. **Side nav** (`SideNav`). 240 wide on the start side. The pages of where you are: a stage's sections, the Plan folder tree, or one record's own pages. Shown only when there is more than one page to move between (rule 14.19).
4. **Header**. `PageHeader` on a broad page, `EntityHeader` inside one record, `EntityHeader variant="map"` on the map. See Page headers.
5. **Content**. The page on the grid, inside the page container (rule 3.15).
6. **Right panel** (`Panel`, `ActivityPanel` and others). Push when you work with it and the page together (the Activity panel too, ACT-DOCK, owner Dec 17); over when it is the focus, e.g. the Evidence chain (rule 3.18). One at a time (rule 3.18).
7. **Bottom**. Inside one record, the `ContextBar` with its documents and Cooper. On the map there is no bar: only the Cooper button sits at the bottom end, with no prompt chips (Dec 18; the `MapBar` was retired Dec 17). A page with no record has no bar: the Cooper orb and two prompts float at the bottom end (rule 14.18).
8. **Notification tray** (`NotificationTray`). Opens from the bell. While it is open, the floating Cooper prompts hide.

## 4. Kinds

| Page | Side nav | Header | Bottom |
|---|---|---|---|
| A broad page: a library, a list (`#list`) | The stage's sections | `PageHeader` | Floating Cooper |
| A folder page in Plan (`#plan`) | The folder tree (`icons`, `size="s"`) | `PageHeader` with tabs and search | Floating Cooper |
| Inside one record (`#record`) | The record's own pages, in place of the stage's | `EntityHeader` | `ContextBar` |
| The map (`#map`) | None: the map rail (Assets, Study library \| Study) takes its place | `EntityHeader variant="map"` | None; the Cooper button only |
| Settings (`#settings`) | The settings pages | `PageHeader` | Floating Cooper |

## 5. How it works

1. **Change stage.** Select a stage in the nav bar. The side nav, header and content change to that stage. Below 800 the stages move into a menu (rule 12.7).
2. **Open Settings.** Select the initials, then User settings. The Settings page opens with Profile selected. No stage is current.
3. **Change display settings.** On the Settings page, open Display and accessibility (theme, density, keyboard shortcuts).
4. **Go inside a record.** Open a row. The record's side nav replaces the stage's, the `EntityHeader` shows Back, and the `ContextBar` appears.
5. **Open a right panel.** Select System confidence or the title menu (Activity); both push the page (Activity since ACT-DOCK, owner Dec 17). Opening one closes the other.
6. **Check notifications.** Select the bell. The tray opens; the Cooper prompts hide until it closes.

**Nav bar utilities** (M4, owner Dec 17; how Catalyst works, not a rule): search, notifications, the initials, in this order. No settings gear (it is no longer in the design). The initials open the user menu (`NavBar userMenu`): User settings (the Settings page), then Sign out.

**The Settings page** (owner Dec 16; how Catalyst works, not a rule): a page, not a menu. A side nav with Profile, Language and locale, Display and accessibility, Notifications, Cooper, Security and sessions, and the page on the start side of the content. No stage is current while it is open.

## 6. States

- **Empty:** a side-nav page with nothing in it shows `RegionState` with `cause="empty-container"`.
- **Loading and error:** come from the content of each page (see Table and other patterns); the frame itself always shows.
- **No unread notifications:** the bell has no dot.
- **Read-only and no permission:** not written yet.
- Every state shows in Dark and Light.

## 7. Narrow screens

- **Below 1024:** the side nav folds to its 48 rail; it opens over the content and Esc folds it back (rule 3.19). A push panel becomes a rail too.
- **Below 800:** the stages move into a menu behind the hamburger (rule 12.7).
- **Below 720:** headers change their rows (rules 12.3, 12.5, 12.6).
- **320 wide / 400% zoom:** the page frame reflows with no sideways page scroll. Tables and maps may scroll sideways (rule 3.23).

## 8. Accessibility

- **Keyboard path:** Skip to content, the stages, search, settings, notifications, the avatar, then the side nav and the page.
- **Landmarks:** header (nav bar), nav (side nav), main (content). The browser tab title reads "Page – Section – IFS Copperleaf" (rule 9.27).
- **Screen readers:** the avatar is a button with the person's name ("Alex Rivera"); it opens Settings. The bell says when there is something new.
- **Esc** closes over panels, the expanded rail and the tray; focus goes back to what opened them (rule 9.6).
- **Shortcuts:** "/" opens search; people can turn single-key shortcuts off in Display settings (rule 9.18).

## 9. Writing

- The page the avatar opens is "Settings", not "Settings" (rule 8.9: no "user" in UI text).
- Settings pages are named for what they hold: Profile, Language and locale, Display and accessibility, Notifications, Cooper, Security and sessions.

## 10. Do and don't

- **Do** open Settings from the avatar. **Don't** add a menu to the avatar: settings live on one page.
- **Do** keep one right panel open. **Don't** stack a push and an over panel: it isn't clear what Esc closes.
- **Do** replace the stage's side nav inside a record. **Don't** show two side navs.
- **Do** hide the floating Cooper prompts while the tray is open. **Don't** let the tray cover them.

## 11. Rules

3.15, 3.18, 3.19, 3.20, 3.21, 3.23, 9.6, 9.18, 9.27, 12.1–12.8, 14.18, 14.19.

## 12. Related and later

**Related:** Page headers, Notifications, Global search, Cooper. Components: `AppShell`, `NavBar`, `SideNav`, `PageHeader`, `EntityHeader`, `ContextBar`, `MapBar`, `Panel`, `NotificationTray`, `Avatar`.

**Later (Backlog):** a help entry, a product switcher, a shortcut list overlay, an app-wide banner.
