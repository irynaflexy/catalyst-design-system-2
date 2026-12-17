# Canvas

- **Eyebrow:** Patterns · Workspaces
- **What it's for:** node graphs on a pannable ground (the value framework map and its editing), plus the two charts that sit beside it: the capital flow (Sankey) and the investment schedule (TimelineChart).
- **Status:** Not reviewed yet
- **Size:** Whole screen
- **Prototype:** `demo/patterns/canvas/index.html` (`#framework` Value map, `#build` editing, `#flow` capital flow, `#schedule` cost and schedule, `#new` empty framework; `~light` in the address for Light, or the gear)

## 1. When to use

Use it when the structure is the content: what feeds what, from enterprise goals through the value framework and strategic objectives to value models and measures. People read the map, follow a path, and in Build add, reorder, rename and delete nodes.

Use the capital flow when the question is how value splits through the same stages, and the schedule when it's when each phase of an investment happens and what it costs.

Don't use it for a list of records (use Table), for places on the ground (use Map), or for a free board where things go anywhere: columns hold one node type each, and there is no free layout, minimap or snapping (rule 14.16).

## 2. The pattern

The whole screen live, with **Open full screen**, and **Open prototype** in the header.

## 3. Parts

1. **Page header.** `EntityHeader`: back, title with its menu (Activity, Duplicate, Rename), id, status, the Node map / Capital flow switch, `StageProgress`, then the actions: `CooperChip` "1 recommendation", `CollaboratorsButton`, `CommentButton`, Select, and in Build Add nodes. Review is the primary button.
2. **Column strip** (`CanvasColumns`). One heading per column, in sentence case, with the zoom ruler. Every column that folds (more than one node) has one toggle on its heading, always in the same place: Expand while closed, Collapse while open, with the Expand all / Collapse all icons (`CanvasColumn expanded` / `onExpandedChange`, CV-P15 C, owner Dec 17). It moves with the canvas: zoomed in, it shows only the columns on screen, each over its nodes, and a column cut by the edge keeps its name in the middle of the part you see.
3. **Canvas** (`CanvasBackground`). The dotted ground; drag to pan, Ctrl or ⌘ with the wheel to zoom.
4. **Nodes** (`NodeCard`). One type per column. A closed column shows one level node with its count; sub-objectives sit under their objective. Hover or focus opens the node's menu (`NodeHoverActions`) under the card, lined up with its start: Expand on a level node, Isolate path on objectives, value models and measures. Goals, the framework and sub-objectives have no menu; hover lights their path.
5. **Connectors** (`CanvasConnector`). Links come from the structure; nobody draws them. The path of the hovered, focused or selected node is highlighted.
6. **Map tools** (`.ifs-slot-tools-bottom`). `ValueMapButton` (Collapse all, Expand all, Fit) and zoom in / out (`ToolGroup`).
7. **Details panel** (`Panel`, the right slot). The selected node: type, description, Isolate path, Rename, Delete, and the nodes it comes from and feeds. The evidence button opens `EvidenceChainDrawer` beside it; there are no Details / Evidence tabs (CV-P16 B, owner Dec 17).
8. **Add nodes panel** (Build, `Panel` with `SidebarNodeCard`s). Drag a node into its column, or press Enter to add it there; `DropZone` shows where it lands, `AddNodeButton` adds a new one by name.
9. **Selection bar** (`FloatingBar`, top slot). With Select on: the number of checked nodes and Delete.
10. **Exit isolation** (`.ifs-slot-exit`). While a path is isolated.
11. **Others on the canvas.** `LiveCursors`, `CommentPin`, the `CooperChip` under a node, and `ContextBar` with documents and prompts at the bottom.
12. **Comment mode.** `CommentButton` switches it: on the canvas `CanvasBackground commentMode` (the comment cursor, a click or Enter on a node places a pin, Esc leaves; CM-P12); on the schedule and capital flow pages `CommentLayer` does the same (comments act the same on every screen, SCOPE, owner Dec 17).

## 4. Kinds

| Kind | What it shows |
|---|---|
| Value map (`#framework`) | The framework, opening as the level overview |
| Build (`#build`) | The same map with every column open, drag handles, Add nodes and add buttons under the columns |
| Capital flow (`#flow`) | `Sankey` from two framework periods through objectives and models to measures, or the same flows as a table |
| Cost and schedule (`#schedule`) | `TimelineChart` of the investment's phases, or the same phases as a table |
| Empty framework (`#new`) | First-run state with Draft with Cooper, and Add to Enterprise goals |

## 5. How it works

1. **Overview.** The map opens with one node per column and its count, fitted to the screen (never past 100%). Select a level node, its Expand action, or the toggle on the column heading to open that column; the same toggle closes it again; Expand all opens everything, Collapse all goes back; each time the map is fitted again. Drag to pan, Ctrl or ⌘ with the wheel to zoom; the strip follows.
2. **Follow a path.** Point at a node, or move focus to it: its path lights up and the rest dims.
3. **Select a node.** The details panel opens on the right. Its lists select the linked nodes. ✕ closes it, and so does a click on the empty canvas.
4. **Isolate a path.** Isolate path (the menu under the node, or the panel) hides everything off the path, and the camera pulls back to show the whole path. Exit isolation puts the map and the camera back where they were, and returns focus to the node.
5. **Add a node (Build).** Drag a card from Add nodes into its column, or press Enter on it; or type a name in the add button under a column. A node dropped in the wrong column says where it goes. The new node is linked from the selected node in the column before, or the first one.
6. **Reorder.** Drag a node up or down in its column, or pick it up with its handle (Space), move with the arrows, drop with Space. A node never changes column.
7. **Rename or delete.** From the details panel; delete several with Select. Deleting shows a snackbar with Undo, no confirmation.
8. **Recommendation.** "1 recommendation" in the header opens Value models, zooms into that section and selects the node Cooper has a suggestion for. Accepting or declining is the Cooper pattern.
9. **Change a phase (schedule).** ⋯ on a phase, or the calendar button in the table view, opens a form with the name and a date range. Missing fields show their errors on submit and focus goes to the first one. Add phase works the same way. Delete has Undo.

## 6. States

- **Loading:** one skeleton node per column, in the node's place (`NodeCard type="skeleton"`); the strip and tools are there.
- **Empty:** `#new`: the first-run state in the middle of the empty canvas, gone with the first node.
- **Isolated:** only the path, with Exit isolation.
- **Read-only:** the Value map without drag handles; Build adds them.
- **Error:** not drawn yet. Follow rule 13.12: no full-canvas skeleton or scrim over a canvas that still works.
- Every state in Dark and Light.

## 7. Narrow screens

- The map is fitted to the screen, down to 40%; Build stays at 100% (drag handles keep 24 px) and pans. The strip follows, so a column name is cut only when its column is narrow on screen (P-13 in the problems file).
- The details and Add nodes panels push the canvas; below 1100 the end panel sits over it (rule 13.11).
- The header moves `StageProgress` into a popover below 1196 and wraps to two rows below 720.
- The schedule's table view is the way to read and change phases on small screens. At 375 the page doesn't scroll sideways.

## 8. Accessibility

- Every node is a button named "{type}, {title}". Arrow keys move between nodes: up and down in a column, start and end along the links (mirrored in RTL). Tab still stops on every node (P-5: one tab stop with arrows inside is a kit change).
- Focus does what hover does: the path lights up and the hover actions open; Esc closes them.
- The canvas has a text summary (`summary`), for example "11 nodes in 5 columns, closed columns show their count."
- Moving a node by keyboard is announced at each step; Add (Enter) is the keyboard way to drag from Add nodes.
- Exit isolation puts focus back on the node; closing the phase form returns focus to the button that opened it.
- The capital flow and the schedule each have a table view, the keyboard path for both charts.
- Known kit gaps: connectors under 3:1 (P-1), sub-node targets under 24 px (P-2), the Gantt row buttons hidden from Tab (P-7), LiveCursors' label (P-17).

## 9. Writing

- Column names: Enterprise goals, Value framework, Strategic objectives, Value models, Measures.
- Level node: the column name and its count, no "(5)".
- Snackbars (the result of the person's own action, TOAST-P): "{Node} deleted" with Undo; "{Node} stays in {Column}: …"; "{Node} added".
- Phase form errors: "Enter a name for the phase", "Enter a start and end date".

## 10. Do and don't

- **Do** open a big framework as the level overview. **Don't** open every node at once: the overview shows the shape first.
- **Do** light the path on hover and on focus. **Don't** make highlighting pointer-only.
- **Do** open the node menu under the card. **Don't** open it beside the card, over the link to the next column.
- **Do** keep each node type in its own column. **Don't** let a node move across columns or place nodes freely.
- **Do** delete with Undo. **Don't** ask for a confirmation as well.
- **Do** give every chart a table view. **Don't** make the chart the only way to read or change the data.

## 11. Rules

1.1 (status colours), 2.9 (sentence case), 8.25 and 8.32 (missing values and numbers), 11.4 (logical CSS; canvas coordinates stay physical), 13.1–13.4 and 13.11–13.12 (slots on a canvas), 14.16 (not in the DS: minimap, free layout), 14.21 (form errors).

## 12. Related and later

Related: Map, Workflow (Review, readiness, evidence), Cooper (recommendations), Comments, Collaboration, Documents, Activity.

Later (Backlog in the scope): drawing connections by hand, marquee select, undo / redo history (Ctrl+Z), grouping nodes. Gantt bulk edits, copy and paste and dragging TimelineChart bars are wanted (owner Dec 17) and come from the pattern team after Forms. Not needed: minimap, alignment guides and snapping, free layout.

Out of the design system: the formula builder ("Open formula" on value models) is Catalyst-specific and not part of the DS for now (SCOPE, owner Dec 17).
