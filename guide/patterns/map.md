# Map

- **Eyebrow:** Patterns · Workspaces
- **What it's for:** finding and checking assets where they are: the map, its tools, and the panels that list, filter and select what's on it. Explore and Study both use it.
- **Status:** Not reviewed yet
- **Size:** Whole screen
- **Prototype:** `demo/patterns/map/index.html` (`#map` the map, `#preview` the map opened from another screen; `~light` in the address for Light, `~loading`, `~data-error` or `~map-error` for the states)

This page is written in four parts. Part 1, the map frame and navigation, is below. Parts 2 (selecting assets), 3 (studies) and 4 (the map elsewhere) fill in the sections marked "Not written yet".

## 1. When to use

Use it when where an asset is matters to the decision: which substation, which feeder, which district carries the risk, and what sits next to it.

Don't use it for a list of records with no place (use Table), or for how things feed each other (use Canvas). Every map has its list: the Assets panel is the map's text equivalent (rule 9.24), so nothing is found only on the map.

## 2. The pattern

The whole screen live, with **Open full screen**, and **Open prototype** in the header.

## 3. Parts

1. **Header bar** (`.ifs-slot-top`). Search assets with voice input, and Filters. Centred on the map; an open panel nudges it aside (rule 13.4).
2. **Map rail** (`MapToolCluster` in `.ifs-slot-tools`). Three `MapToolButton`s, one active at a time: **Assets** opens the Assets panel; **Study library** opens the list of studies; **Study** opens the study that is open, and is disabled with "No study is open" until one is.
3. **Assets panel** (`Panel` in the start slot). Titled "Assets" with a `Counter` of the assets shown. Its header switches between Tree view and List view (`SegmentedControl iconOnly`).
   - **Tree view** (`Tree`). The assets by where they sit: network, group, asset. A row shows its risk as a `MapPinDot size="xs"`; low risk shows no dot, so the eye goes to what needs it. A group takes the highest risk below it.
   - **List view.** Risk tabs (`SegmentedControl` All risk, High, Moderate, Low, each with its count), then the assets grouped by type with a count, highest risk first.
4. **Pins and clusters** (`MapPinDot`). An asset is a dot in its risk colour: danger, warning or neutral (the map only flags risk, so pins have no success or info). Zoomed out, assets merge into clusters with a compact count (`IFS.format.number(n, { compact: true })`: 12k).
5. **Map tools** (`MapToolbar` in `.ifs-slot-tools-bottom`). Zoom in and out, Lasso and Select area, Layers and map settings.
6. **Map actions** (`CircularMenu`). A two-finger tap on the trackpad (or right click) opens it where it lands: Reset north, Center region, Globe width, Copy coordinate.
7. **Cooper button** (`FtaButton`, bottom end). Opens Cooper; no prompt chips sit on the map, the prompts are inside the chat.
8. **Data credit.** The map library's attribution. Where it sits is still open (rule 15).

## 4. Kinds

Not written yet (part 3: Explore and Study).

## 5. How it works

Part 1:

1. The map opens on the whole area with the Assets panel open in Tree view.
2. Open a group in the tree to see its assets; the dots tell which need a look.
3. Switch to List view to see every asset of one type together. Pick a risk tab to keep only that risk; the counts on the tabs add up to the list.
4. Close the panel with its X, or with the rail button that opened it.

5. Two-finger tap on the map for its actions; Copy coordinate shows the coordinate in a toast.

Selecting, search results and the details panel: not written yet (part 2).

## 6. States

- **Loading assets:** the map shows; the panel and a card over the map say "Loading assets…" (`InlineLoading`) until the pins come in.
- **Asset data didn't load:** the panel says so with Try again, and a warning over the map says pins and the hierarchy are missing; the base map still works.
- **The map didn't load:** the map area shows the error with Try again.
- **No study open:** the Study rail button is disabled, and its tooltip says why.

Dark and Light: the panels and tools are map glass, and follow the theme, never the base map.

## 7. Narrow screens

Not written yet.

## 8. Accessibility

- The map region is named for what and where, with a summary that updates with the filters (rule 9.24).
- A pin and a tree row are named by the asset, then the risk ("Transformer HC-01, high risk"), never the colour. The risk dot in a row is hidden from screen readers; the words are read instead.
- The rail and the map tools are buttons with labels and tooltips; the disabled Study button keeps focus and says why.
- Map actions open from the keyboard with the menu key or Shift+F10, in the middle of the map; arrows move between them, Esc closes and focus goes back.
- The Assets panel is the keyboard and screen-reader way to every asset on the map.

## 9. Writing

- Panel titles in sentence case with the count beside them: "Assets 29", not "ASSETS 29".
- Risk words: high, moderate, low.
- Compact counts on clusters (12k); the full count in the cluster's name ("12,034 assets").

## 10. Do and don't

- **Do** show risk only on what is at risk. **Don't** put a grey dot on every low-risk row: it hides the ones that matter.
- **Do** keep panels in their slots. **Don't** let people drag or resize panels on the map: they cover it in a different place every time (rule 13.1).
- **Do** give every map a list. **Don't** make the map the only way to find an asset (rule 9.24).

## 11. Rules

3.21 (map and canvas views), 9.24 (maps), 10.6 (hover and dimming), 13.1–13.8 (map slots).

## 12. Related and later

Related: Canvas, Table, Global search, Cooper.

Later: the cluster issue badge with its breakdown on hover, role-based context (Asset manager or Investment owner). See `demo/patterns/map/PROBLEMS.md`.
