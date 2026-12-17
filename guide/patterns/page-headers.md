# Page headers

- **Eyebrow:** Patterns · Screen frame
- **What it's for:** which page gets which header. Part of Nav bar and app shell.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/app-shell/index.html` (`#list` and `#plan` for `PageHeader`, `#record` for `EntityHeader`, `#map` for the map variant)

## 1. When to use

Every page has one header at the top of its content. Pick it by the page (rule 12.1).

Never stack two headers: no `EntityHeader` above a `PageHeader` (rule 12.2).

## 2. The pattern

Each header live inside the app frame, with **Open full screen**.

## 3. Parts

1. **Title.** The page or the record's name. One page title (H1 for the page).
2. **Description** (`PageHeader`). One line on what the page holds.
3. **Create** (`PageHeader`). One action that makes a new item.
4. **Tabs and search** (`PageHeader`). Tabs with counters for the views of one list; the search for that list.
5. **Back, ID, title menu and status** (`EntityHeader`). Back goes up one level; the title ▾ opens the title menu (Activity first, then Duplicate, Rename; rule 12.1, F-28).
6. **Stage progress** (`EntityHeader`, `StageProgress`). Where the record is in its flow.
7. **Actions** (`EntityHeader`). Secondary actions, then one primary action last.

## 4. Kinds

| Page | Header |
|---|---|
| Broad pages: libraries, lists, landing pages, Settings | `PageHeader` |
| Inside one record: an idea, investment, plan, framework | `EntityHeader` |
| The Explore map | `EntityHeader variant="map"` |

## 5. How it works

Not written yet.

## 6. States

- Every header shows in Dark and Light.
- A record you can only read: the primary action is hidden. Not written yet in the prototype.

## 7. Narrow screens

- **`EntityHeader`:** the stage progress folds to "Progress: show steps" when it no longer fits; below 720 it goes on two rows (rule 12.3). It never scrolls away (rule 12.4).
- **`PageHeader` below 720:** tabs and search go on separate rows; the search goes full width (rule 12.5).
- **Map variant below 720:** back and collaborators on row 1, search and filter on row 2 (rule 12.6).

## 8. Accessibility

- The title is the page's one H1.
- Back has a name that says where it goes ("Back to Electrical distribution").
- The title menu button is named "{title} menu" ("North substation upgrade menu").

## 9. Writing

- Titles in sentence case, the item's own name for a record.
- The description is one short line, no full stop needed.

## 10. Do and don't

- **Do** use one `PageHeader` or one `EntityHeader` per page. **Don't** stack them.
- **Do** put the primary action last in `EntityHeader`. **Don't** add a second primary action.

## 11. Rules

12.1–12.6.

## 12. Related and later

**Related:** Nav bar and app shell, Table. Components: `PageHeader`, `EntityHeader`, `StageProgress`, `Breadcrumb`.

**Later:** nothing planned.
