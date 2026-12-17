# Evidence chain

- **Eyebrow:** Patterns · Cooper
- **What it's for:** Cooper's glass box: the sources and reasoning behind one value Cooper wrote, and how sure Cooper is.
- **Status:** Not reviewed yet
- **Size:** Part of a screen
- **Prototype:** `demo/patterns/workflow/index.html` (the evidence button on the executive summary and on the Readiness panel in `#review` and `#reviewer`, and the panel on its own in `#side`); on a canvas node: `demo/patterns/canvas/index.html` (`#framework`, select a node, then the evidence button in its details panel). `~light` for Light.

## 1. When to use

Use it on every field, block, card or node value Cooper filled in, at every confidence level: people check why Cooper wrote it before they rely on it.

Don't use it for content people typed, as a document viewer (use Documents), or for whether a whole entity is ready to move on (use the Readiness panel, `guide/patterns/readiness-panel.md`).

## 2. The pattern

Live at real size inside the app frame, with **Open full screen**: opened from a card and from a side panel.

## 3. Parts

1. **Evidence button** (`EvidenceButton`). Circle Tertiary S with `cooper-evidence-icon` (16), which loops while hovered or focused. In a card header through `DataVizCard header.slot` or `Card iconButton`; on a panel through `Panel showEvidence onEvidence`.
2. **Panel or drawer** (DRAWER-STD, owner Dec 17). Off the map and canvas: `EvidenceChainPanel`, a docked push panel (the page reflows beside it). On the map and the canvas only: `EvidenceChainDrawer`, beside the details panel. Title "Evidence chain", ✕ only.
3. **Confidence bar** (`EvidenceStrength`, no title). How sure Cooper is, with its zone: under 70% Low confidence, 70–90% Medium confidence, over 90% High confidence (`evidenceZone(value)`).
4. **Tabs** (`SegmentedControl` M, full width). Rationale | Peer benchmark.
5. **Rationale** (`EvidenceSection`s of `SourceCard`s). Why it's flagged → Decisions → Considered but not included.
6. **Source card** (`SourceCard`). `type="file"`: a Tertiary S button with the source name that opens the source; `type="user"`: avatar and name, for a person's input; `content="quote"` an excerpt with a start rule, `content="text"` a paragraph; an optional `finding` as the card title, first; the source last.
7. **Peer benchmark** (`PeerBenchmark`). Description, summary rows, "Typical scope" with `LegendSwatch` and `VerticalBarChartItem`; `RegionState` when there's too little data.

## 4. Kinds

| Opened from | Where it opens |
|---|---|
| A card or a value on the page | The docked panel (`EvidenceChainPanel` in `AppShell panel`): the content shrinks beside it; it takes the place of any open right panel (rule 3.18) |
| A side panel (the Readiness panel, a form's side panel) | The docked panel in that panel's place; closing it brings the panel back |
| A canvas node's details panel, or the map | The drawer (`EvidenceChainDrawer`) beside the details panel, one `--layout-float-inset` in; there are no Details / Evidence tabs inside the panel (CV-P16 B, owner Dec 17) |

## 5. How it works

1. **Open.** The evidence button opens the chain for that value; the button shows as expanded.
2. **Switch.** Another value's button switches the chain; there is one chain at a time.
3. **Read.** Rationale first; Peer benchmark compares records of the same type, age band and duty. The tab choice stays while the chain is open.
4. **Close.** The same button, ✕ or Esc closes it, and focus goes back to the button.
5. **What the zone means.** Low confidence: Cooper doesn't apply the value; a person decides. Medium: Cooper fills it in and waits for a person. High: applied automatically; the chain stays available.

## 6. States

- **Low, Medium, High confidence:** the same layout; only the marker and the behaviour change. Exactly 90 is Medium; High starts above 90.
- **No peer data:** "Peer benchmark isn't available", no action; the tab stays and can be selected. Rationale is never empty.
- Every state in Dark and Light.

## 7. Narrow screens

- Below 1024 the docked panel opens over the content (rule 3.19); on the canvas the drawer keeps its float inset and covers the content under it.
- The benchmark chart scrolls inside its section rather than the page scrolling sideways.

## 8. Accessibility

- Esc closes the panel or drawer and focus returns to its evidence button.
- The button's accessible name says which value it explains ("Evidence chain: Executive summary").
- The zone is in words as well as the marker (WCAG 1.4.1).
- On open, focus goes to the panel's title (rule 9.17); the canvas drawer still focuses its container (Workflow PROBLEMS.md).

## 9. Writing

- Zone words: Low confidence, Medium confidence, High confidence. Never Reject / Review / Approve: the bar says how sure Cooper is, not a decision (WF-P1, owner Dec 17).
- Section titles: "Why it's flagged", "Decisions", "Considered but not included".

## 10. Do and don't

- **Do** put the evidence button on every value Cooper wrote. **Don't** put it on values people typed.
- **Do** show the button at every confidence level. **Don't** hide it because confidence is high.
- **Do** dock the panel beside the content (the drawer only on the map and canvas). **Don't** open it as a modal with a scrim, or float a drawer over a page.

## 11. Rules

- 3.18 (where panels open, one right panel at a time, Drawer only on map and canvas), 8.60 (Cooper suggests, people confirm), 9.6 (Esc closes drawers and popovers), 9.17 (focus on open and close)
- Sections: separated by a 1px top rule, `--space-inset` above their content, `--space-stack` between their parts, a Label/M/medium title; cards 8 apart.

## 12. Related and later

- **Related:** Readiness panel (its evidence button), Workflow (the flow), Canvas (node details), Documents (Cooper's sources), Cooper.
- **Later:** rate Cooper's evidence (Workflow backlog).
