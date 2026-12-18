# Map

- **Eyebrow:** Patterns · Workspaces
- **What it's for:** finding and checking assets where they are: the map, its tools, and the panels that list, filter and select what's on it. Explore and Study both use it.
- **Status:** Not reviewed yet
- **Size:** Whole screen
- **Prototype:** `demo/patterns/map/index.html` (`#map` the map, `#preview` the map opened from another screen; `~light` in the address for Light, `~loading`, `~data-error` or `~map-error` for the states)

This page is written in four parts. Parts 1 (the map frame and navigation), 2 (Free Explore: selecting assets and their details) and 3 (Study) are below. Part 4 (the map elsewhere) fills in what is still marked "Not written yet".

## 1. When to use

Use it when where an asset is matters to the decision: which substation, which feeder, which district carries the risk, and what sits next to it.

Don't use it for a list of records with no place (use Table), or for how things feed each other (use Canvas). Every map has its list: the Assets panel is the map's text equivalent (rule 9.24), so nothing is found only on the map.

## 2. The pattern

The whole screen live, with **Open full screen**, and **Open prototype** in the header.

## 3. Parts

1. **Header bar** (`.ifs-slot-top`). Search assets with voice input, and Filters. Centred on the map; an open panel nudges it aside (rule 13.4).
2. **Map rail** (`MapToolCluster` in `.ifs-slot-tools`). **Assets** (`asset-structure`) opens the Assets panel; **Study library** (`system-library`) opens your saved studies (its empty state until one is saved); a divider (`MapToolDivider`); **Study** (`system-book`) opens the open study (its lenses: the app calls this mode Study), disabled with "No study is open" until one is. One is active at a time.
3. **Assets panel** (`Panel` in the start slot). Titled "Assets" with a `Counter` of the assets shown. Its header switches between Tree view and List view (`SegmentedControl iconOnly`).
   - **Tree view** (`Tree`). The assets by where they sit: network, group, asset. A row shows its risk as a `MapPinDot size="xs"`; low risk shows no dot, so the eye goes to what needs it. A group takes the highest risk below it.
   - **List view.** Risk tabs (`SegmentedControl` All risk, High, Moderate, Low, each with its count), then the assets grouped by type with a count, highest risk first.
4. **Pins and clusters** (`MapPinDot`). An asset is a dot in its risk colour: danger, warning or neutral (the map only flags risk, so pins have no success or info). Zoomed out, assets merge into clusters with a compact count (`IFS.format.number(n, { compact: true })`: 12k).
5. **Map tools** (`MapToolbar` in `.ifs-slot-tools-bottom`). Zoom in and out; **Lasso** and **Select area** (draw an area: what is inside lights up as you draw; the area stays with edit points to reshape it); **Layers** (layer groups with their switches, status lines, each layer's opacity, and the map key); **Map settings** (Map display: 3D or 2D, Standard / Satellite / Street, and the map's own layers).
6. **Map actions** (`CircularMenu`). A two-finger tap on the trackpad (or right click) opens it where it lands: Reset north, Center region, Globe width, Copy coordinate.
7. **Cooper button** (`FtaButton`, bottom end). Opens Cooper; no prompt chips sit on the map, the prompts are inside the chat.
8. **Selected bar** (`FloatingBar` in the top slot). Where the selection sits, "Selected N" and the high-risk count, then **View details** and **Study area** (opens the study for the selection).
9. **Details panel** (`Panel`, the end slot at the large panel width). The name and ID, Evidence chain, collapse, close, and the arrows (`Pager`) when a selection or search results are paged one by one. `Tabs` Details, Documentation, History.
   - **Details:** the aspect list (`Tree`; for a group: General and its members) beside the content: Risk and condition (`StatCard`s), Lifecycle (`DetailList`, `LineChart`), Identity (`DetailList`). Sections fold.
   - **Documentation:** records (`DocumentRow`) and field photos. **History:** `Timeline` of inspections, readings and work orders.
10. **Breadcrumb** (`Crumb` in the map header). The parent of what the panel shows; it walks up one level.
11. **Evidence chain** (`EvidenceChainDrawer`), docked beside the details.
12. **Lightbox** (`Modal size="l"`). One file at a time, with arrows, position, Expand and Download.
13. **Study panel** (`Panel`, the start slot at the large width). The study's name with its menu (Activity, Rename, Delete), then Lenses or System confidence (`SegmentedControl`). Lenses: the list (Overview, Base condition, the custom lenses, each with a `Switch` to include it) and the view: Risk and condition (`StatCard`s with their change against the base), Change summary, the contribution of each lens, Trajectory (`LineChart`), Assets.
   - **Study library** (`Panel` in the start slot, from the rail). Your own studies, newest first: name, number of assets, when saved; Rename and Remove on each row.
14. **Heat map** (the map library's layer; the key in Layers). Diverging colours, lower to higher risk, for the view and the year.
15. **Horizon bar** (the bottom slot). Play, the year and the stop dot (`Slider type="range"`).
16. **Create idea ▾ Save study** (`SplitButton` on the selected bar).
17. **Asset readiness** (`ReadinessPanel variant="change"`, was the Trace report). Docked to the end edge at full height while the map has open items; no close, it collapses to its rail (remembered per user) and leaves once every item is resolved.
18. **Data credit.** The map library's attribution. Where it sits is still open (rule 15).

## 4. Kinds

- **Free Explore:** look around, select assets, open their details. Nothing is kept.
- **Study:** a saved set of assets seen through lenses over a horizon. It has versions, Activity and System confidence.

## 5. How it works

Part 1:

1. The map opens on the whole area with the Assets panel open in Tree view.
2. Open a group in the tree to see its assets; the dots tell which need a look.
3. Switch to List view to see every asset of one type together. Pick a risk tab to keep only that risk; the counts on the tabs add up to the list.
4. Close the panel with its X, or with the rail button that opened it.

5. Two-finger tap on the map for its actions; Copy coordinate shows the coordinate in a toast.

Free Explore (part 2):

6. Pick a row in the hierarchy, a search result or a pin: its details open on the end side and the map flies to it. Search results page one by one with the arrows.
7. Click a cluster: the map zooms to its members and the group's details open. Nothing is selected.
8. Draw with Lasso or Select area: the selected bar counts what you caught. **View details** shows a fully caught group as the group and the other assets one by one. **Study area** opens a study for them.
9. In a group, pick a member and press **View details**: its panel opens over the group's. **Back** returns to the group with the member still picked. The breadcrumb walks up a level.
10. The Evidence chain button docks Evidence beside the details and folds them; expand them to see both.
11. In Documentation or Images, open a file: the lightbox shows it; arrows or ← → move through that asset's files and wrap round.

Study (part 3):

12. Select assets and press **Study area**, or open one from the Study library. The study opens on the start side with its Overview, and the map shows every included lens.
13. Pick **Base condition** or a lens: the map's heat map, the pins and the figures show that alone. Turn a lens's switch off to leave it out of the Overview.
14. Press **+** to add a lens: answer Cooper's two questions (what kind, which source). In a lens, change its source, or rename or remove it from ⋯; Undo is in the snackbar.
15. Move the horizon year and the stop dot, then press Play: everything follows the year until the stop dot.
16. Every change applies at once. **Create idea ▾ → Save study** saves a new version and leaves you where you are; Activity lists the versions and what is not saved yet.
17. A new study is named from the selection ("Riverside district exploration") and joins the **Study library** when it is first saved. In the library, rename a row inline or remove it (it asks first; Undo in the snackbar).
18. When what you selected overlaps saved studies, Cooper says how much each covers and offers **Open study**.

## 6. States

- **Loading assets:** the map shows; the panel and a card over the map say "Loading assets…" (`InlineLoading`) until the pins come in.
- **Asset data didn't load:** the panel says so with Try again, and a warning over the map says pins and the hierarchy are missing; the base map still works.
- **The map didn't load:** the map area shows the error with Try again.
- **No records or history:** Documentation and History show an empty state; Evidence's Rationale is never empty.
- **A study with no lenses:** the Overview says so and offers + to add one; the figures are the base condition.
- **Open items:** the Asset readiness panel stays docked until every item is resolved, then leaves; it comes back if an item is reopened.
- **No saved studies:** the Study library opens on its empty state: "No saved studies yet", with how to make one.
- **No study open:** the Study rail button is disabled, and its tooltip says why.

Dark and Light: the panels and tools are map glass, and follow the theme, never the base map.

## 7. Narrow screens

Not written yet.

## 8. Accessibility

- The map region is named for what and where, with a summary that updates with the filters (rule 9.24).
- A pin and a tree row are named by the asset, then the risk ("Transformer HC-01, high risk"), never the colour. The risk dot in a row is hidden from screen readers; the words are read instead.
- The rail and the map tools are buttons with labels and tooltips; the disabled Study button keeps focus and says why.
- Layer groups and Map display are dialogs from their tool buttons; every switch and the opacity slider is on the keyboard path; Esc closes them. The drawn area's edit points are a pointer aid: the selection is also made from the hierarchy and the list.
- Map actions open from the keyboard with the menu key or Shift+F10, in the middle of the map; arrows move between them, Esc closes and focus goes back.
- The details tabs, the aspect list and the section toggles are on the keyboard path; a section toggle says whether it is open. The lightbox arrows also answer ← →; Esc closes it and focus goes back.
- The Assets panel is the keyboard and screen-reader way to every asset on the map.

## 9. Writing

- Panel titles in sentence case with the count beside them: "Assets 29", not "ASSETS 29".
- Risk words: high, moderate, low.
- Compact figures only where they are read at a glance (clusters: 12K); counters in full (1,284 assets); risk scores as whole numbers with their band: "758 · High".
- The selected bar's badge counts at-risk assets (High and Moderate), never 0; its tooltip says so in words: "3 at-risk assets selected".
- Section titles in sentence case: "Risk and condition", not "RISK & CONDITION".

## 10. Do and don't

- **Do** show risk only on what is at risk. **Don't** put a grey dot on every low-risk row: it hides the ones that matter.
- **Do** keep panels in their slots. **Don't** let people drag or resize panels on the map: they cover it in a different place every time (rule 13.1).
- **Do** open details for a cluster without selecting it. **Don't** select assets the person only wanted to look at: selection is the lasso's job.
- **Do** give every map a list. **Don't** make the map the only way to find an asset (rule 9.24).

## 11. Rules

3.21 (map and canvas views), 9.24 (maps), 10.6 (hover and dimming), 13.1–13.8 (map slots).

## 12. Related and later

Related: Canvas, Table, Global search, Cooper.

Later: the details panel width as a per-user preference, Cooper's analysis of a lasso selection (part 4), the cluster issue badge with its breakdown on hover, role-based context (Asset manager or Investment owner). See `demo/patterns/map/PROBLEMS.md`.
