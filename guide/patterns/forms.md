# Forms

- **Eyebrow:** Patterns · Records
- **What it's for:** collecting and changing information: create in a dialog, edit on a page, settings, and sign in.
- **Status:** Not reviewed yet
- **Size:** Part of a screen (sign in is a whole screen)
- **Prototype:** `demo/patterns/forms/index.html` (`#investments` create in a dialog, `#investments~create` opens it, `#edit` an edit page, `#sign-in` sign in with `~forgot` and `~reset`; User settings in the initials menu for a settings form; `~light` for Light)

## 1. When to use

Use a form when people give the product information to keep: a new investment, its details, their settings, their sign-in.

- **A short create (up to about 5 fields):** a `Modal`, so people stay on their list.
- **Longer edits:** a page form on a `Card`.
- **Settings:** changes preview at once, Save keeps them, Cancel restores.
- **Sign in:** its own chrome-free screen.

Don't use a form to filter or search (use `FilterPanel` and `Search`), or for one value you can change in place (an editable table cell, an inline rename).

## 2. The pattern

Each kind live at real size; sign in as a whole screen with **Open full screen**.

## 3. Parts

1. **`Form`** around the fields: `busy` locks it while it saves.
2. **`RequiredNote`** when some fields are required: "Fields marked * are required."
3. **Fields:** `TextField`, `NumberField`, `TextArea`, `Select`, `RadioGroup`, `Checkbox`, `DatePicker`. One per line, each with a visible label; required fields show *.
4. **Actions:** Primary last; Cancel beside it. On a dialog, in its footer.
5. **Sign in:** the brand panel; the card with the brand mark, the welcome line, **Sign in with SSO**, the divider, Email, Password (show / hide, **Forgot password?** on its label row), Remember me, **Sign in**, and the footer links.

## 4. Kinds

Create in a dialog · Edit on a page · Settings · Sign in (sign in, forgot password, reset password).

## 5. How it works

1. People fill the fields. Nothing is checked while they type.
2. Leaving a field, or submitting, shows what's wrong under it, in words; it clears as soon as it's right (rule 14.4).
3. Submitting with errors moves focus to the first one and announces how many need attention.
4. Saving locks the form and shows the loader on the primary button; then a snackbar says what happened.
5. **Sign in:** Sign in with SSO first; otherwise email and password. A wrong password shows under Password after submit. **Forgot password?** asks for the email and sends instructions; the email's link opens **Reset password** (new password twice), then back to sign in.

## 6. States

Empty, typing, filled, error, saving (busy), saved, save failed (an error above the form, values kept), read-only.

## 7. Narrow screens

One column at every width. Below 800, the sign-in screen keeps only the logo above the card. Dialog forms become full height below 600.

## 8. Accessibility

- Every field has a programmatic label; required fields say "required"; errors are text with an icon, never colour alone.
- Errors are linked to their field; focus goes to the first; the count is announced once.
- Sign in: the tab order is SSO → Email → Password → show/hide → Forgot password? → Remember me → Sign in → footer; `autocomplete` username and current-password / new-password; paste and password managers allowed; no time limit and no cognitive test (WCAG 3.3.8).

## 9. Writing

- Labels are nouns ("Email", "New password"); buttons say what they do ("Sign in", "Send instructions", "Reset password").
- Errors say what to do: "Enter a valid email address.", "The passwords don't match.".
- No placeholder text in empty fields (rule 8.46).

## 10. Do and don't

- **Do** check on leaving a field. **Don't** show errors while someone is still typing.
- **Do** let password managers fill and paste. **Don't** block paste in password fields.
- **Do** keep every value when a save fails. **Don't** clear the form.

## 11. Rules

8.46, 8.47, 9.19, 14.3, 14.4, 14.12, 14.20–14.25.

## 12. Related and later

Related: Table (editable cells), Notifications (snackbar and errors), Nav bar and app shell (User settings).

Later: unsaved-changes warning, a password field and a sign-in layout in the kit (see `demo/patterns/forms/PROBLEMS.md`).
