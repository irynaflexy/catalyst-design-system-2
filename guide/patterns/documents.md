# Documents

- **Eyebrow:** Patterns · Records
- **What it's for:** the files attached to one record that give Cooper its context.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/documents/index.html` (`#editable`, `#required`, `#optional`, `#active`, `#viewer`; User settings in the initials menu switches Dark, Light and density)

## 1. When to use

Use it on every page inside one record (an investment, a framework): the documents live in the context bar at the bottom, as "Cooper's context" (rule 14.18).

Don't use it as a file manager: there are no folders and no file versions. A record with changed documents gets a new record version instead. Pages with no record have no context bar and no documents.

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**.

## 3. Parts

1. **Documents button** (`ContextBar` documents). "12 documents"; opens the popover.
2. **Upload** (`ContextBar` upload button). Opens the file picker. Files can also be dropped anywhere on the page.
3. **Documents popover** (`DocumentsContext` in a `Popover`). Title with the counter, ✕, a search from 10 documents, and the list; 320 wide.
4. **Document row** (`DocumentRow`, the File card). Icon, name, date, and the ⋯ menu (Open in a new window, Download, Remove).
5. **Coverage bar**. How much context Cooper has, when context is required.

## 4. Kinds

| Record | What people can do |
|---|---|
| Draft or in progress, editor | Upload, drop, search, open, download, remove with Undo |
| New, context required | Empty state with the coverage bar at 0% and Upload |
| New, context optional | Empty state with Upload |
| Active, Scheduled or Archived | Read-only: open and download only |
| Viewer access | Read-only, with the reason on the page |

## 5. How it works

1. **Upload.** Pick files or drop them on the page. Each file is checked before it uploads; a file that fails is not added.
2. **A file is refused.** A toast names it ("Can’t add “Survey.zip”") and says why: the supported formats, or "The file is 61 MB, the limit is 25 MB." Several files with some refused: one toast ("4 of 7 files added") with the details.
3. **An upload fails.** The row shows the error with Try again.
4. **Find.** From 10 documents the popover has a search; no matches shows "No results for “query”".
5. **Remove.** From the ⋯ menu; the toast offers Undo. No confirmation dialog.

## 6. States

Empty (required or optional), uploading, failed with Try again, refused files, no search results, read-only (Active) and read-only (Viewer). Every state in Dark and Light.

## 7. Narrow screens

Not written yet. The popover is 320 wide and never narrower than 160 (rule 3.17).

## 8. Accessibility

- Upload is the keyboard path; dropping files is pointer only, so Upload is always there for editors.
- Focus moves into the popover when it opens; Esc closes it and focus goes back to the documents button.
- Refused files are announced (the toast has `role="alert"`).
- Long names are cut in the middle so the start and the extension stay visible; the full name shows in a tooltip.

## 9. Writing

- The button counts documents ("12 documents"); the popover title is "Documents" with a counter.
- Refusal toasts name the file and the limit, with no blame.

## 10. Do and don't

- **Do** keep documents in the context bar of a record page. **Don't** add a documents page or a file manager.
- **Do** cut long names in the middle. **Don't** cut off the file extension.
- **Do** offer Undo after Remove. **Don't** ask for confirmation first.

## 11. Rules

3.17, 9.6, 14.12, 14.18.

## 12. Related and later

**Related:** Nav bar and app shell (the context bar), Cooper, Collaboration (roles). Components: `ContextBar`, `DocumentsContext`, `DocumentRow`, `Popover`.

**Later (Backlog):** upload progress and cancel per file, a preview inside the app, duplicate file names.
