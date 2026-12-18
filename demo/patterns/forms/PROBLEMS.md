# Forms: problems and open points (head start, Dec 15)

- **Pattern:** Forms (pattern scope tab: section "14. Forms")
- **Size:** part of a screen
- **Status:** first prototype for the pattern team to review and continue. Not reviewed yet. No Figma for this pattern: built from the kit `Form` component and rules 14.3, 14.4, 14.21–14.25, 8.47, 9.19.
- **Open it:** `demo/patterns/forms/index.html` (open the file in a browser, or serve the repo root and open that path). Screens by address:
  - `#investments` Plan › Investments: **Create** opens a dialog (create in a dialog). `#investments~create` opens it straight away.
  - `#edit` Plan › one investment › Edit details: a page form on a `Card` (large fields, Save and Cancel at the end).
  - User settings in the initials menu opens Display settings: a settings form (changes preview at once, Save keeps them, Cancel restores). It is also the Dark / Light switch.
- **What to try:** press Create / Save with required fields empty (errors show, focus moves to the first one, "n fields need attention" is announced once); fix a field (its error clears as soon as it is valid); fill everything and save (fields lock read-only, the button shows its loader, then a toast); on the edit page set Budget above $25M (warning, still saves); tick "Make the next save fail" (error inline notification with Try again, values kept).

## 1. Scope "Now" items not built, and kit gaps

**P-1 · Create dialog · Select, Combobox, MultiSelect, DatePicker and Menu lists open behind a `Modal`.** The kit's floating list sits at `--z-index-popover` (300) and the modal layer at `--z-index-modal` (600), so the list opens but can't be seen or clicked. Why it matters: almost every create dialog has a choice list; this blocks "create in a dialog". The kit demo's own Edit details modal (Plan investment screen) has the same problem. The prototype's dialog uses a `RadioGroup` for the 4 portfolios and leaves owner and start date to the edit page. Options: (a) a list opened inside a modal takes a z-index above the modal; (b) portal the list into the modal layer. Suggestion: (a) or (b) in the kit; highest priority of this pattern.

**P-2 · Modal · No saving lock in the footer.** `Modal primaryAction` has no `loading`, so a dialog form can't show the loader on its main button or block closing while it saves; the prototype builds its own `footer` (Secondary L + Primary L with `loading`) and sets `dismissible` off while busy. Suggestion: `primaryAction.loading`, which also disables ✕, Esc and Cancel until the save ends.

**P-3 · Unsaved changes warning (scope Now if a launch screen needs it) · Not in DS.** Back, a stage tab or closing the tab leaves without asking; shown as a "Not in DS" box on the edit page. Options: (a) a small `Modal` "Discard changes?" (Discard / Keep editing) only when something changed, plus the browser's own prompt on tab close; (b) keep a draft and offer to restore it. Suggestion: (a); it fits "one form, one save" (autosave is Not needed).

**P-4 · Create in a dialog vs on its own page (scope Now, kit Partial) · No rule says which when.** The prototype uses a dialog for a short create (4 fields, the person stays on the list) and a page for the full details. Suggestion for a rule: a dialog when the form is short (about 5 fields or fewer), has no long lists, and the person continues on the list; its own page when it is long, needs sections, or belongs inside the record (it then has the record's context bar). After creating from a dialog, a toast with "Open" (as here) or go straight to the new record: to decide.

**P-5 · Page form width · No token.** The page form column uses a layout width of 45rem written in the file. Suggestion: a `--layout-form-width` token so every page form has the same measure.

**P-6 · Save fails · No rule.** The prototype shows an error `InlineNotification` above the form ("Couldn’t save the details", Try again) and keeps every value, following rule 14.12 (an error about this page that blocks you). Confirm, and add it to the pattern.

## 2. Figma vs kit

No Figma for this pattern. The kit gallery cites the Figma "Forms" page (Form card IF-17 to IF-20): required note, the saving lock and focus on the first error are built as described there.

## 3. Accessibility

**P-7 · Dialog · The dialog re-centres when errors appear or clear.** The modal is centred vertically, so each error line moves every field; a click aimed at a field landed on the wrong place while testing. Why it matters: people with tremor or low vision, and anyone clicking quickly. Suggestion: anchor modals to the top (a fixed top offset) so content grows downward.

**P-8 · Errors on leaving a field.** Rule 14.4: an error shows when you leave the field or submit. Text and number fields do this here (`onBlur`). For `Select`, `RadioGroup` and `DatePicker` the prototype shows the error on submit only; check whether they should also show on leaving, and that each exposes a blur.

Checked: focus moves to the first field in error and "1 field needs attention" is announced (polite); each field reads its label, "required" and its error; the busy form sets `aria-busy`; axe-core (WCAG 2.2 A + AA) found nothing on both screens. Not checked by hand yet: focus return to Create after the dialog closes, screen-reader reading of a `RadioGroup` / `CheckboxGroup` error, 400% zoom.

## 4. Open questions

**P-9 · Clear (✕) on required selects.** `Select` is clearable by default, also when required, so people can clear Owner and get an error. Should a required select hide the ✕?

**P-10 · Duplicate names.** The create dialog blocks a name that already exists ("An investment with this name already exists. Use another name."). Is a duplicate an error (can't save) or a warning (rule 14.21 lists "a duplicate name" under warnings)? The rules disagree with the table's rename rule (must be unique). Decide per object.

**P-11 · Read-only field in a form.** "Approved amount" uses the read-only quiet box (rule 14.23) with a description saying who changes it. Confirm that read-only values sit inside the form rather than as plain text above it.

**P-12 · Backlog.** Long forms in sections and multi-step forms (wizard) are Backlog and not built.

## Alloy check (Dec 15, kit 2.1.1)

The Alloy check (skill/CHECK.md: tokens, components, accessibility, content) on this head start. "To fix" items are for the pattern; "Kit findings" and "Gaps" are for the DS team and need no change here unless the pattern works around them.

```
Alloy check · forms (demo/patterns/forms/index.html) · 2026-12-15
Ready to share: not yet (3 to fix)

1 Tokens         0 to fix · 1 layout size (fine; no token exists)
2 Components     2 to fix · 3 gaps in the design system
3 Accessibility  0 to fix (axe on 3 screens + 2 open states, Dark and Light + hand check)
4 Content        1 to fix
```

Kit: 2.1.1 build in the release-2012 worktree (`dist/`). Screens: `#investments`, `#investments~create`, `#edit`; open states checked: Create pressed with empty fields (3 fields in error), "Make the next save fail" ticked.

### To fix
- 2 · lines 124–127 · the create dialog builds its own `footer` (Secondary L + Primary L with `loading`) and turns `dismissible` off while busy → `Modal primaryAction={{ label: 'Create', onClick: save, loading: busy }} secondaryAction={{ label: 'Cancel', onClick: cancel }}`. The 2.1.1 kit has `primaryAction.loading` (api.md, owner Dec 15, K8): it shows the loader, disables Cancel and ✕, blocks Esc and outside click, and sets aria-busy. PROBLEMS.md P-2 is out of date.
- 2 · Indicator `type` uses the old hue words (lines 75–78, 151, 213: purple, orange, gray, green) → `warning`, `neutral`, `success` for the hue words, `accent` for purple if that is its match (rule 1.1: hue words are only aliases)
- 4 · lines 239, 244 · field descriptions of two sentences: "Set by the last approval. Finance changes it.", "Where the work happens. Pick any." → one sentence each, for example "Set by the last approval; only Finance can change it." and "Where the work happens." (rule 8.47)

### Layout sizes (fine)
- Line 20 · `.form-page { max-width: 45rem }`: the page form column. No token fits: `--layout-chat-width-max` and `--layout-bp-header-rows` are also 45rem but mean other things. A `--layout-form-width` token is a DS request (P-5).

### Gaps in the design system (tell the DS team)
- Create dialog · Select, Combobox, MultiSelect, DatePicker and Menu lists open behind a Modal (`--z-index-popover` under `--z-index-modal`), so the dialog avoids them (P-1). A kit bug, the highest priority of this pattern.
- Edit page · unsaved changes warning: no kit pattern (P-3). Shown correctly as a dashed "Not in DS" box.
- Page form width token (P-5, above).

### Kit findings for the DS team (not prototype fixes)
- Light · `#investments` SideNav section label "Reports" 4.25:1, needs 4.5:1 (`--color-text-group-title`; WCAG 1.4.3). Same on app-shell and table.
- Modal re-centres when errors appear (P-7): already in PROBLEMS.md.

### Hand checks (by reading the code)
- Keyboard: all fields and buttons are kit components inside kit `Form`; Create / Save with errors moves focus to the first error (`IFS.focusFirstError`). Not checked: focus return to Create after the dialog closes (as PROBLEMS.md says).
- Labels: every field has a visible label; required fields are marked and `RequiredNote` explains the mark.
- Errors: text + the kit's danger edge and icon (not colour alone); messages say what is needed ("Enter a name.", "Enter a budget above $0.") (rule 8.18).
- Headings: `#investments` h1 → dialog h2; `#edit` h1 → h2 "Edit details". In order.
- Disabled Cancel while saving has `disabledReason`.
- Static check: 1 "Not in DS" placeholder (expected); "Where the work happens. Pick any." is a description, not Title Case (see content fix); the `<title>` "Forms – Pattern prototype" is Title Case, but AppShell replaces the document title at run time.


### PROBLEMS.md notes
- P-2 ("Modal primaryAction has no loading") is out of date for 2.1.1: the kit now has `primaryAction.loading`.

Fix the 3 items now?

### Applied Dec 16 (kit 2.1.1)
- F-28: the EntityHeader title ▾ is a `titleMenu` (Activity, Duplicate, Rename) instead of `onTitleMenu`. Resolved (kit 2.1.1, F-28, owner Dec 16).
- Not changed: P-2 (Modal saving lock) is covered by the kit's `primaryAction.loading` (K8, owner Dec 15), but K8 is outside this round's list (F-1…F-31, K4, K6, K9), so the own footer stays for now.
- F-14: the Budget column uses `kind: 'currency'` (format { unit: 'M', decimals: 1 }) instead of its own render. Resolved (kit 2.1.1, F-14, owner Dec 16).

## Sign in (Flexy, Dec 18)

Checked against the DS **Log in form** pattern (`log-in-form-pattern`: anatomy, usage, accessibility) and the **Log in** flow with email (Start, Typing, Filled, Error, Forgot password, Instructions sent, Reset password, Password reset).

### Built (`#sign-in`, `#sign-in~forgot`, `#sign-in~reset`)

- **Screen:** chrome-free split layout. The brand panel (logo, headline, one line) sits at the start; the form card at the end holds the brand mark (`cooper-system-icon`, 48), "Welcome to IFS Copperleaf", **Sign in with SSO** (the primary method), the divider "or sign in with email", Email, Password with **Forgot password?** on its label row, Remember me, **Sign in**, and the footer links Privacy policy and Support. Below 800 wide the brand panel keeps only the logo.
- **Order and autofill:** the tab order is the pattern's: SSO → Email → Password → show/hide → Forgot password? → Remember me → Sign in → footer. `autocomplete` is `username` and `current-password`; paste and password managers are allowed; there is no time limit.
- **Errors (rule 14.4):** shown on leaving a field or on submit, never while typing; focus moves to the first field in error. Messages: "Enter your email address.", "Enter a valid email address.", "Enter your password.". After submit the server's "Incorrect password." shows under Password and clears as soon as the password changes. Enter submits.
- **Show / hide password:** an icon button over the field's end ("Show password" / "Hide password", `aria-pressed`).
- **Forgot password:** the email field, Cancel and Send instructions. Sending returns to sign-in with "Instructions sent to your email. Follow them to reset your password.".
- **Reset password** (the email's link): New password with the rule as its description, Confirm password, Cancel and Reset password. Errors: the rule, and "The passwords don't match.". Resetting returns to sign-in with "Password reset. Sign in with your new password.".
- **Prototype rule:** a password shorter than 8 characters is "incorrect"; any other signs in and opens Plan › Investments.

### Flow vs kit (kit wins)

- "Instructions have been sent to email" and "Password has been reset" are toasts at the top end in the flow. They are the result of the person's own action, so they are snackbars (rule 14.12), one line each.
- The divider "OR SIGN IN WITH EMAIL" in capitals (flow): sentence case, as the DS pattern has it.
- "Reset" button: "Reset password" (a button says what it does, rule 8).
- The password rule had two wordings ("8+ characters, including uppercase…" and "Use 8+ chars, 1 number"): one sentence, used as the description and as the error.
- Example values: the flow uses a customer's email domain and a real person's address; the prototype uses `example.com` and no placeholder (rule 8.46: an empty field shows nothing).

### Kit findings

- **P-10 · No password field.** `TextField type="password"` works, but `iconRight` is decorative, so there is no show / hide button. Built as a ghost S `IconButton` laid over the field's end (pattern CSS keeps the text clear of it). Proposal: `PasswordField` (or `TextField reveal`) with the button inside.
- **P-11 · No action on a field's label row.** "Forgot password?" sits on the Password label's row (DS pattern); `TextField` has no slot there, so the button is placed over the row. Proposal: a `labelAction` slot on fields.
- **P-12 · No log-in layout.** The split screen, the brand panel and the card are pattern CSS on tokens. Proposal: a `SignInLayout` (brand panel + card), or `log-in-form-pattern` coded as the DS draws it.

### Open questions

- **P-13 · Which field was wrong.** The flow shows "Incorrect password." under Password. Many products say "Incorrect email or password." so they don't confirm which accounts exist. Keep the flow's wording?
- **P-14 · Remember me** — how long it keeps the person signed in, and whether it shows that ("Keep me signed in for 30 days").

### Checks

- axe (WCAG 2.2 A + AA), Dark and Light, at 1440 and 700 wide: sign in, the errors, forgot password, reset password: no findings.
- Flow: empty submit (focus on Email) → bad email → short password ("Incorrect password.") → show password → Forgot password → Send instructions → reset link → mismatch → reset → sign in → Plan › Investments.
