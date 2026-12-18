# Pattern page template

Every pattern page on the design system site follows this template (owner Dec 15). It was put together from how Carbon,
Cloudscape, GOV.UK, PatternFly, SAP Fiori and Shopify document their patterns. Write the page in
`guide/patterns/<pattern>.md`; the site draws it with the kit's live examples.

Worked examples on the site: **Table** (part of a screen) and **Nav bar and app shell** (whole screen), under Patterns.

## 1. Pick the pattern's size

The size decides how section 2, "The pattern", shows it.

| Size | Patterns | How the page shows it |
|---|---|---|
| **Whole screen** | Nav bar and app shell, Explore, Canvas, Widget builder, Cooper | The whole screen live, with an **Open full screen** button, plus an **Open prototype** button in the header that opens the full-screen prototype (`demo/patterns/<pattern>/index.html`) in a new tab. Number the parts on the screen and use the same numbers in Parts. |
| **Part of a screen** | Table, Forms, Global search, Documents, Activity, Workflow, Readiness panel, Evidence chain, Comments, Collaboration, Page headers | Live at real size inside the app frame (nav bar, and side nav where the pattern sits beside one), with **Open full screen**. |
| **Small** | Notifications | Each kind live and inline, next to one line on when it shows. |

Never shrink a whole screen into a small box on the page: show it live at a readable size and let people open it full screen.

## 2. The header

- Eyebrow: **Patterns · <group>**. The groups are Screen frame, Records, Working together, Workspaces and Cooper.
- Title: the pattern's name, as in the pattern scope.
- One line: what the pattern is for.
- Status: **Not reviewed yet** until the owner has reviewed it.
- The size, and the Open prototype button when there is a prototype.

## 3. The sections, in this order

Keep every section in this order. Sections marked *optional* may be left out when they don't apply; every other one is
required. A required section with nothing to say yet stays, with "Not written yet" (the public site hides it).

| # | Section | What to write |
|---|---|---|
| 1 | **When to use** | The problem it solves and the screens it comes up on. Then when not to use it, and what to use instead. |
| 2 | **The pattern** | Shown by size (above). |
| 3 | **Parts** | Every building block, labelled and linked to its component page. Say what the part does in this pattern, not what the component is. |
| 4 | **Kinds** *(optional)* | Only when there is more than one kind: which to use when, each live. |
| 5 | **How it works** *(optional)* | For patterns with steps: what people do and what the screen does, step by step, including errors and Undo. |
| 6 | **States** | Empty, loading, error, read-only and no permission, in Dark and Light. |
| 7 | **Narrow screens** | What changes below 1024, 800 and 600 wide, and at 320 wide / 400% zoom (rule 3.23). |
| 8 | **Accessibility** | The keyboard path and focus order, landmarks, what screen readers announce, target sizes (WCAG 2.2 AA). |
| 9 | **Writing** *(optional)* | Labels, messages and empty-state text special to this pattern (rules section 8). |
| 10 | **Do and don't** | Pairs, each with a short reason. |
| 11 | **Rules** | The numbered rules from `guide/rules.md` that apply, linked. |
| 12 | **Related and later** | Related patterns and components, then what is planned for later (the pattern's Backlog in the pattern scope). |

## 4. Writing the page

- Plain, short sentences in sentence case; the words in `guide/words.md`.
- Name components by their kit name in code (`DataTable`) so the site links them, and colours and sizes by token name.
- Live examples come from the kit gallery (`src/gallery`); never a screenshot of something the kit can draw live.
- Sample data is made up. Never customer data, customer or project names, or real people.
