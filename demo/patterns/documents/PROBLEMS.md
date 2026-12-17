# Documents: problems and open points (head start, Dec 15)

- **Pattern:** Documents (pattern scope tab: section "5. Documents")
- **Size:** part of a screen
- **Status:** first prototype for the pattern team to review and continue. Not reviewed yet.
- **Open it:** `demo/patterns/documents/index.html` (open the file in a browser, or serve the repo root and open that path). One investment page (Build) in five situations, switched by address or by the "Prototype controls" card at the top of the page (not part of the design):
  - `#editable` Refining, 12 documents: the documents popover with search (from 10), upload from the picker (real files work) or by dropping files on the page, rejected files (unsupported format, over 25 MB, 7 files with 3 rejected + See details), a failed upload with Try again ("Next upload fails"), remove with Undo, long names cut in the middle, open in a new window, Download
  - `#required` new draft, Cooper's context required: coverage bar at 0%, Upload only
  - `#optional` new draft, context optional: Upload only
  - `#active` Active: read-only (no Upload, no drop, no ⋯; Download stays)
  - `#viewer` Refining but the person has view access: read-only, with a reason
  - User settings in the initials menu: Dark / Light and density.

## 1. Scope "Now" items not built, and kit gaps

**P-1 · Resolved (kit 2.1.1, F-17, owner Dec 16): uploads go through useDocuments (readMs 1500), the row reads "Cooper is reading…"; the box is gone.** Was: "Processing" state until Cooper has read the file (scope Now, kit Partial) · Not in DS. `DocumentRow` has done, uploading and error only; a file counts towards coverage as soon as it uploads. Shown as a "Not in DS" box. Why it matters: people can't tell which files Cooper hasn't read, and may ask Cooper too early. Options: (a) a `processing` row status ("Reading…", a small loader, not counted in coverage until done); (b) a count line in the popover ("2 documents still being read"). Suggestion: (a), and the coverage bar moves only when a file is read.

**P-2 · Resolved (kit 2.1.1, F-18, owner Dec 16): the Upload tooltip and description and the drop overlay say "PDF, DOCX, XLSX, PPTX, TXT or CSV, up to 25 MB" (useDocuments defaults); the box is gone.** Was: Show the limits before upload (scope Now) · Not in DS. Formats (PDF, DOCX, XLSX, PPTX, TXT, CSV) and 25 MB appear only in the rejection toast. Shown as a "Not in DS" box. Options: (a) in the Upload button's tooltip ("Upload documents: PDF, DOCX, XLSX, PPTX, TXT or CSV, up to 25 MB"); (b) a line in the drop overlay; (c) a line at the bottom of the popover and in the empty state. Suggestion: (a) + (b): both places people are about to pick files.

**P-3 · Resolved (kit 2.1.1, F-19, owner Dec 16): `#viewer` shows the info InlineNotification first on the page, not closable, "You can view this investment" / "Only editors can make changes." (rule 14.12).** Was: Viewer role sees read-only, with the reason (scope Now, kit Partial). The kit's read-only mode hides Upload and the ⋯ menu but says nothing about why. The prototype adds an info `InlineNotification` at the top of the page ("You can view this investment. Only editors can add or remove documents."), which is a guess, not a decision. Options: (a) info inline notification for the page (rule 14.12: a condition of the page); (b) keep Upload visible but disabled with `disabledReason` (rule 9.10: a permanent reason also shows as visible text); (c) a line in the popover. Suggestion: decide together with the Collaboration pattern's roles so Viewer looks the same everywhere.

**P-4 · Resolved (kit 2.1.1, F-20, owner Dec 16): the read-only popover says "Active investment: documents are locked." (kit, automatic).** Was: Read-only once Active. Upload simply disappears; the header status (Active) is the only hint. Rule 8 of the pattern says "To change documents, create a new version". Suggestion: say that in the popover of a read-only record (one line under the title).

**P-5 · Coverage bar formula (scope: to confirm with product).** The kit infers 25% per usable document, so 4 documents = 100%. Confirm with product; the bar's label ("0%") is the only text, so also confirm what Cooper needs ("3 more documents", or which kinds).

## Skipped: needs a component change

Component changes are on hold this round (Dec 16). Logged, not worked around (P-1, P-2 and P-4 since resolved: kit 2.1.1, F-17 / F-18 / F-20, owner Dec 16): P-7 (row spacing in the popover), P-9 and P-9b (where the popover sits, and its placement when the page is scaled). P-5 (coverage formula) is a product question for the DS team.

## 2. Figma vs kit

**P-6 · Figma Documents section (Patterns file), checked again Dec 16 with the flow, the Popover and the File card.** Number of documents, add attachments, search, delete, empty states, long name and error states match the kit; the Popover (title, counter, ✕, pinned search, scrolling list, 320 wide) and the File card rows (icon, name, date, actions) match too. Earlier notes: List type (read-only / editable), number of documents (1, 7, 8, 10+ with search), search (hover, opened, search, no results, close), add attachments (start upload, drag and drop, loading, uploaded, dismiss pop-up, upload more), document list (hover, opened, click, remove), empty states (context required / optional), long name, unsupported format, file too large and network failure: all match the kit. Figma draws no processing state, no viewer role and no limits before upload (P-1 to P-3). Figma's investment page cards use content cards with top and bottom slots; the prototype uses kit `Card` content cards.

## 3. Accessibility

**P-7 · Popover rows look tight.** At Comfortable density the second line (date) of one row nearly touches the next file name, and the middle cut leaves a wide gap ("Replacement …  estimate v3.xlsx"). Check against the Figma spacing; it affects readability more than conformance.

**P-8 · Drop is mouse only, by nature.** Upload (the button) is the keyboard path and works; confirm the pattern page says so.

Checked: axe-core (WCAG 2.2 A + AA) found nothing on four screens; the popover opens from the documents button and Esc closes it; rejection errors are toasts with `role="alert"`. Not checked by hand yet: what a screen reader hears when an upload finishes (the count changes), focus after Remove + Undo, 400% zoom, dropping real files from the desktop (the browser tool can't drag OS files; the in-app drag button and the picker were tested).

## 4. Open questions

**P-9 · Where the popover sits.** It opens 4 above the context bar at the start, over the page content. On a page with a side nav it may cover the nav's bottom rows; fine as a popover, but check on canvas pages with tools at the bottom start.

**P-9b · Popover placement breaks when the page is scaled (Dec 16).** `DocumentsContext` portals the popover with `position: fixed` and computes `bottom` from `window.innerHeight − bar.top + 4`. In a normal browser the gap is 4 at every size (measured at 1440×900, 1180×1000, 1000×1300). When the page is shown scaled (zoom, or a preview that scales the page, as in the Claude artifact viewer), the popover lands far from the bar or over it. Suggestion for the kit: anchor the popover to the bar itself (for example `position: absolute; bottom: 100%` inside the bar, or a Popover with `trigger`), not window maths. Skipped: component change.

**P-10 · Prototype controls.** The controls card at the top of the page is a prototype aid only (switch record, trigger rejections and failures); it is not part of the pattern.

**P-11 · Backlog.** Upload progress % and cancel per file, preview inside the app and duplicate file names are Backlog and not built.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · documents (demo/patterns/documents/index.html) · 2026-12-15
Ready to share: not yet (5 to fix)

1 Tokens         0 to fix · 2 layout sizes (fine)
2 Components     2 to fix · 2 gaps in the design system
3 Accessibility  0 to fix (axe on 5 screens, Dark and Light + hand check)
4 Content        3 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#editable`, `#required`, `#optional`, `#active`, `#viewer` (each in Dark and Light via `~dark` / `~light`). Static check: `skill/scripts/check.mjs` with the repo's guide/dist files. axe-core 4.10 (local copy), tags wcag2a/2aa/21a/21aa/22aa, served over http.

### To fix
- 2 · lines 83–87 · Indicator `type` uses the old hue words (`purple`, `gray`, `green`) → status words (`neutral` for Draft, `success` for Active) (rule 1.1: hue words are only aliases)
- 2 · lines 83, 87 · "Refining" shown with `purple`, which is `accent` (same class in ifs-ds.css). Accent is not a status (rule 1.2). There is no status word for "in progress"; Refining is also the stage shown in StageProgress (rule 2.10: one status per object, a stage is a tag). Pick `neutral`, or ask the DS team; canvas uses `info` for the same status, so decide once for all patterns
- 4 · line 139 · stat value "2.5x" → "2.5" (rule 8.27: ratios as plain numbers, no "x")
- 4 · line 135 · "Summary, key numbers and progress." → "Summary, key numbers, and progress." (rule 8.40: Oxford comma)
- 4 · lines 138–141 · stat values typed as strings ("$4.2M", "9,400", "$12.6M") → numbers formatted at render with `IFS.format.money` / `number` (rule 8.32)

### Layout sizes (fine)
- `.cards` grid `minmax(20rem, 1fr)` and `.not-in-ds-row` `minmax(18rem, 1fr)`: column widths, layout geometry

### Gaps in the design system (tell the DS team)
- `#editable` · limits before upload (formats + 25 MB): only shown in the rejection toast; closest is the Upload button / DocumentsDropArea, which have no limits line (P-2). Shown correctly as a dashed "Not in DS" box.
- `#editable` · "Processing" row state while Cooper reads a file: DocumentRow has done / uploading / error only (P-1). Shown correctly as a dashed "Not in DS" box.

### Kit findings for the DS team (not prototype fixes)
- None from axe: 0 violations on all 10 runs (5 screens × Dark / Light).

### Hand checks (by reading the code)
- Keyboard: every control is a kit component (LinkButton, Button, Checkbox, DocumentsContext, ContextBar); no own clickable elements, no own key handling. Drop is mouse only; Upload is the keyboard path (P-8).
- The "Drag this file onto the page" button is a prototype control (pointer only); fine, it sits in the "Prototype controls" card.
- Colour alone: statuses are Indicators with words; rejected files are toasts with text.
- Headings: the page heading comes from EntityHeader; "Investment overview" is an h2. "Not in DS" boxes are `role="note"` with a `.t-…` label.
- Inline styles: only `margin: 0` on the h2.
- Static check: 2 "Not in DS" placeholders (expected); `<title>` "Documents – Pattern prototype" is Title Case, but AppShell replaces the document title at run time.
- Word list: "Benefit-cost ratio" / "Benefit per $1 spent" (lines 138–139) hits the avoid list for "value" ("benefit"). It is the industry term for the ratio, so probably fine; confirm with the word-list owner. "Baseline risk" hits the "as requested" entry, but means something else here (fine).


### PROBLEMS.md notes
- P-6 / P-7 / P-8 still stand. The "checked: axe found nothing on four screens" line matches this run (now five screens, both themes).

### Fixed Dec 16
- Status words: Draft `neutral`, Active `success`, Refining `info` (an in-progress status; accent is not a status, rule 1.2). The same choice is used in Table and Canvas so it is decided once.
- Benefit-cost ratio "2.5x" → "2.5" (rule 8.27)
- Oxford comma in the overview line
- Stat values are numbers formatted at render with `IFS.format.money` / `number`

- "energised" → "energized" (US spelling, rule 8.9)

### Applied Dec 16 (kit 2.1.1)
- F-17 (P-1), F-18 (P-2): both "Not in DS" boxes removed; the kit shows them. F-19 (P-3): the viewer notification wording and place. F-20 (P-4): automatic.
- F-28: the EntityHeader uses `titleMenu` (Activity, Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).
- Note (superseded Dec 17, see below): on `#viewer` (a Refining investment) the popover's line also reads "Active investment: documents are locked." That is the decided F-19 / F-20 wording (rule 14.12: Documents keeps the F-20 line); flagged only because "Active" doesn't match the Refining status.

### Applied Dec 17
- V (owner Dec 17): on `#viewer` the message at the top says "This investment is read-only" / "You can view and comment. Only editors can make changes."; the Documents popover has no line of its own there (`readOnlyNote={false}`). The "Active investment: documents are locked." line stays for records locked by their status (`#active`). Rule 14.12 updated.
