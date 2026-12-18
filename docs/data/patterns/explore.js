/* Explore pattern page (Dec 17 night: the component page layout, cooper.js is the model). Early draft from the pattern team (the page
   says so); no kit guide yet: words from the old site page, this spec and rules section 13 (map slots).
   - rows (variants / states): the map parts on their own, drawn live with the real kit by assets/component-page.js. Generic content
     (sites and projects), part names for controls; the map pin components keep their kit names, their labels are generic.
   - page: the words of the page (read by tools/gen-pages.mjs) plus the anatomy and do / don't pictures (pattern-page.js).
     Catalyst content only in inContext. MapBar is retired in the kit (map pages have no bar), so it is not shown. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const line = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 'var(--space-500)' } }, ...kids);
  const panelBox = node => h('div', { style: { blockSize: '20rem', display: 'flex', gap: 'var(--space-400)' } }, node);
  const body = t => h('p', { className: 't-body-m-regular', style: { margin: 0 } }, t);

  // Anatomy: the map header over a small map with its tools, pins, the selected bar and a details panel in the end slot.
  const at = (style, node) => h('div', { style: Object.assign({ position: 'absolute' }, style) }, node);
  const anatomy = () => h('div', { 'data-anat': '', style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-200)', marginInlineStart: 'var(--space-700)', inlineSize: 'calc(100% - var(--space-700))', minInlineSize: '50rem' } },
    h(I.EntityHeader, { key: 'h', variant: 'map', collaborators: null, search: { placeholder: 'Search' } }),
    h('div', { key: 'm', style: { position: 'relative', blockSize: '24rem', borderRadius: 'var(--radius-card)', overflow: 'hidden', background: 'var(--color-surface-secondary)' } },
      at({ insetBlockEnd: 'var(--space-400)', insetInlineStart: 'var(--space-400)' }, h(I.MapToolbar, { onAction: noop, onToolChange: noop })),
      at({ insetBlockStart: 'var(--space-400)', insetInlineStart: '30%' }, h(I.FloatingBar, { inline: true, category: 'Selected', item: 'Site 4', primaryAction: { label: 'Primary button' }, onClose: noop })),
      at({ insetBlockStart: '45%', insetInlineStart: '22%' }, h(I.MapPin, { status: 'success', label: 'Site 2, on track' })),
      at({ insetBlockStart: '60%', insetInlineStart: '40%' }, h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'selected', label: 'Site 4, selected' })),
      at({ insetBlockStart: '38%', insetInlineStart: '50%' }, h(I.MapPinDot, { counter: '8', status: 'warning', label: '8 sites at medium risk' })),
      at({ insetBlockStart: 'var(--space-400)', insetBlockEnd: 'var(--space-400)', insetInlineEnd: 'var(--space-400)', display: 'flex' },
        h(I.Panel, { title: 'Site 4', showEvidence: false, onClose: noop, style: { inlineSize: '16rem' } }, body('Warehouse expansion · Owner: Sam Lee · Budget $1.1M')))));

  const PAGE = {
    overview: 'The map stage: people find items on a map, select an area and study it. The screen is the map itself, with a thin header, tools in the corners and floating panels in fixed slots.',
    when: [
      'Where things are matters: sites, assets or projects on the ground.',
      'People select an area or a group and look at what is in it.',
      'A study compares what happens to one area over time.',
    ],
    whenNot: [
      'A list of records: use [Table](tables.html).',
      'How items link to each other: use [Canvas](canvas.html).',
      'A record’s own page: use [Page headers](page-headers.html) and the record layout.',
    ],
    variantsIntro: 'The map header, the tools, the pins and the panels that float over the map.',
    statesIntro: 'The map stays usable while data loads or a layer fails.',
    states: [
      '**The map itself didn’t load:** the map region is replaced by an error state with Try again and when it last synced. No overlay on a dead map.',
      '**No results:** “No results” with Clear filters inside the hierarchy or search panel, never in the centre of the map.',
      '**An area with no items:** no message.',
    ],
    anatomy: {
      render: anatomy,
      wide: true,
      edge: '[data-anat]',
      marks: ['.ifs-entity-header--map, .ifs-explore-header', '.ifs-map-toolbar', '.ifs-floating-bar', '[class*="ifs-map-pin"]', '.ifs-panel__content'],
      parts: [
        { name: 'Map header', text: 'Search and filter at the start, collaborators and comments at the end.' },
        { name: 'Map tools', text: 'Zoom, the selection tools, layers and settings, in the start corners.' },
        { name: 'Selected bar', text: 'At the top while something is selected: what and how many, its actions and ✕.' },
        { name: 'Pins', text: 'One item on an exact spot, coloured by status; a count where many sit close together.' },
        { name: 'Details panel', text: 'In the end slot, never pinned to the map. One panel per side.' },
      ],
    },
    steps: [
      '**Find.** Search, filter, or open the hierarchy in the start slot. A cluster zooms in to the items it holds.',
      '**Select.** Click a pin, or draw an area with a selection tool. The selected bar shows what is picked and the details open at the end.',
      '**Study.** The selected bar’s action opens a study in the start slot; the bottom bar shows its time range.',
      '**Clear.** ✕ on the selected bar clears the selection and closes the details panel.',
      '**Ask Cooper.** The orb and prompts float in the end-bottom corner, the same place on every screen.',
    ],
    dd: [
      { kind: 'do', cap: 'Put floating panels in their slots: one per side.', why: 'The map stays readable and panels never stack.' },
      { kind: 'dont', cap: 'Pin a panel or card onto a spot on the map.', why: 'It covers the items around it and moves as the map pans.' },
      { kind: 'do', cap: 'Keep the map usable while data loads: a small chip at the top.', why: 'People can keep panning and zooming.',
        render: () => h(I.InlineLoading, null, 'Loading sites…') },
      { kind: 'dont', cap: 'Cover a working map with a skeleton or a scrim.', why: 'It hides a map that still works (rule 13.12).' },
      { kind: 'do', cap: 'Put counts in the selected bar and the key in the Layers popover.', why: 'The map stays clear of overlays.' },
      { kind: 'dont', cap: 'Add a legend on the map.', why: 'It covers items and duplicates the Layers popover.' },
    ],
    writing: [
      'Name what is selected and how many: “24 sites”.',
      'Loading names what loads: “Loading sites…”.',
      'A failed layer says what is missing: “Site data didn’t load”, with Try again.',
      'Pins have full names for screen readers: “Site 4, medium risk”.',
    ],
    placement: [
      'Floating panels go in slots, `--slot-inset` from the map edges: start (lists, a study), end (details), top (the selected bar), bottom (the time bar).',
      'Side panels are `--layout-region-panel` wide (380); a study is `--layout-region-panel-l` (600).',
      'The top bar centres on the whole map; an open panel only nudges it aside (rule 13.4).',
      'Map tools sit in the start corners; the Cooper orb in the end-bottom corner.',
      '**Narrow screens:** below 1100 the end panel sits over the map; below 720 panels become a bottom sheet.',
    ],
    inContext: [
      { id: 'map', view: '', title: 'The map', cap: 'The hierarchy in the start slot, clusters on the map and the tools in the start corners.', alt: 'The Explore map in Catalyst with the asset hierarchy panel at the start, clustered pins on the map and the map tools in the corners.' },
      { id: 'selected', view: '', title: 'An item selected', cap: 'The selected bar at the top and the details in the end slot.', alt: 'The Explore map zoomed into a district with one asset selected: the selected bar at the top and the details panel on the end side.',
        run: "const w = ms => new Promise(r => setTimeout(r, ms)); const B = re => [...document.querySelectorAll('button')].find(b => re.test(b.getAttribute('aria-label') || b.textContent)); const c = B(/^Riverside district/); c && c.click(); await w(2500); const p = B(/^Breaker RD-01/); p && p.click(); await w(2000);" },
      { id: 'layers', view: '', title: 'Layers', cap: 'The Layers popover opens beside the tools and holds the map’s key.', alt: 'The Explore map with the Layers popover open next to the map tools.',
        run: "const b = [...document.querySelectorAll('button')].find(x => (x.getAttribute('aria-label') || '') === 'Layers'); b && b.click(); await new Promise(r => setTimeout(r, 1500)); [...document.querySelectorAll('.nids')].forEach(e => { e.style.display = 'none'; });" },
      { id: 'data-error', view: '', title: 'A layer that didn’t load', cap: 'A warning strip at the top; the map stays usable.', alt: 'The Explore map with a warning notification at the top saying the asset data did not load, with Try again.',
        run: "location.hash = '#~data-error~' + (/light/.test(location.hash) ? 'light' : 'dark'); await new Promise(r => setTimeout(r, 2000));" },
    ],
    related: {
      patterns: ['cooper', 'page-headers', 'canvas', 'evidence-chain', 'readiness-panel'],
      components: ['EntityHeader', 'MapToolbar', 'MapPin', 'MapPinDot', 'MapPinPole', 'MapPinFlow', 'MapPinDefect', 'FloatingBar', 'Panel', 'Drawer', 'InlineLoading', 'InlineNotification', 'FtaButton'],
      later: ['Editing a lasso shape (handles)', 'Hierarchy level slider', 'Measure distance or area', 'Locate me, home, compass and scale bar'],
    },
    a11y: [
      'Every pin and cluster is a button with a full name: “Site 4, medium risk”, “12 sites at high risk”.',
      'Pins carry an icon or a count, not colour alone.',
      'The selected bar is announced when it appears and when the item changes. Tab reaches it once; arrows move across its buttons.',
      'Layers and the end panel on a narrow map close with Esc or a click outside (rule 9.6).',
    ],
  };

  return {
    name: 'Explore',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Map header', code: '<IFS.EntityHeader variant="map" search={{ placeholder: "Search" }} />',
          text: 'The thin bar over the map: search and filter at the start, collaborators and comments at the end.',
          render: () => full(h(I.EntityHeader, { variant: 'map', collaborators: null, search: { placeholder: 'Search' } })) },
        { name: 'Map tools', code: '<IFS.MapToolbar onAction={…} onToolChange={…} />  ·  defaultTool="area"  ·  openPanel="layers"',
          text: 'The floating stack in the corner: zoom, the selection tools (one stays on until another is picked), layers and settings.',
          render: () => line(h(I.MapToolbar, { onAction: noop, onToolChange: noop }), h(I.MapToolbar, { defaultTool: 'area' }), h(I.MapToolbar, { openPanel: 'layers' })) },
        { name: 'Pins', code: '<IFS.MapPin status="warning" icon="asset-structure" label="Site 1, medium risk" />',
          text: 'One item on an exact spot, coloured by status, with a type icon or the plain dot; selected when clicked.',
          render: () => line(
            h(I.MapPin, { label: 'Site 1' }),
            h(I.MapPin, { status: 'success', label: 'Site 2, on track' }),
            h(I.MapPin, { status: 'info', label: 'Site 3, has an update' }),
            h(I.MapPin, { status: 'warning', icon: 'asset-structure', label: 'Site 4, medium risk' }),
            h(I.MapPin, { status: 'danger', icon: 'asset-structure', label: 'Site 5, high risk' }),
            h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'selected', label: 'Site 6, selected' }),
            h(I.MapPin, { status: 'warning', icon: 'asset-structure', state: 'out-of-hover', label: 'Site 7, dimmed' })) },
        { name: 'Clusters and dots', code: '<IFS.MapPinDot counter="12" status="danger" label="12 sites" />  ·  size="s" · "xs"  ·  highlight',
          text: 'A count where many items sit close together, or a small status dot; the glow draws the eye to one point.',
          render: () => line(
            h(I.MapPinDot, { counter: '12', size: 'l', label: '12 sites at high risk' }),
            h(I.MapPinDot, { counter: '8', status: 'warning', label: '8 sites at medium risk' }),
            h(I.MapPinDot, { counter: '5', status: 'neutral', label: '5 sites' }),
            h(I.MapPinDot, { type: 'icon', label: 'Site with an issue' }),
            h(I.MapPinDot, { counter: '3', highlight: true, label: '3 sites, highlighted' }),
            h(I.MapPinDot, { size: 's', label: 'Site 1' }),
            h(I.MapPinDot, { size: 'xs', label: 'Site 2' })) },
        { name: 'Numbered points', code: '<IFS.MapPinPole number="1" label="Site 1" />  ·  symbol="dot"  ·  pin={false}  ·  pinStatus="warning"',
          text: 'Labelled points along a route: a symbol above its number, or the number alone; the pin colour flags a point.',
          render: () => line(
            h(I.MapPinPole, { number: '1', label: 'Site 1' }),
            h(I.MapPinPole, { symbol: 'dot', number: '2', label: 'Site 2' }),
            h(I.MapPinPole, { pinStatus: 'warning', number: '3', label: 'Site 3, warning' }),
            h(I.MapPinPole, { pinStatus: 'error', number: '4', label: 'Site 4, error' }),
            h(I.MapPinPole, { number: '5', state: 'selected', label: 'Site 5, selected' }),
            ...[6, 7, 8].map(n => h(I.MapPinPole, { key: n, pin: false, number: n, label: 'Site ' + n }))) },
        { name: 'Direction arrows', code: '<IFS.MapPinFlow rotate={90} />  ·  type="error"',
          text: 'Small arrowheads between points that show which way something moves; red on a section with a problem, turned to follow the line.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-400)' } },
            h(I.MapPinPole, { pin: false, number: 1, label: 'Site 1' }), h(I.MapPinFlow, {}), h(I.MapPinFlow, {}),
            h(I.MapPinPole, { pin: false, number: 2, label: 'Site 2' }), h(I.MapPinFlow, { type: 'error' }), h(I.MapPinFlow, { type: 'error' }),
            h(I.MapPinPole, { pin: false, number: 3, label: 'Site 3' }),
            h('span', { style: { inlineSize: 'var(--space-600)' } }),
            ...[0, 90, 180, -45].map(r => h(I.MapPinFlow, { key: r, rotate: r }))) },
        { name: 'Hazards', code: '<IFS.MapPinDefect type="flood" state="unconfirmed" label="Site 1, flooding, unconfirmed" />',
          text: 'A weather hazard at one point: its type, and whether it is confirmed (red), unconfirmed (amber) or being watched (green).',
          render: () => line(
            h(I.MapPinDefect, { type: 'cyclone', label: 'Site 1, cyclone, confirmed' }),
            h(I.MapPinDefect, { type: 'flood', label: 'Site 2, flooding, confirmed' }),
            h(I.MapPinDefect, { type: 'heat', state: 'unconfirmed', label: 'Site 3, heat, unconfirmed' }),
            h(I.MapPinDefect, { type: 'storm', state: 'monitoring', label: 'Site 4, storm, monitoring' })) },
        { name: 'Selected bar', code: '<IFS.FloatingBar category="Selected" item="24 sites" secondaryAction={…} primaryAction={…} onClose={…} />',
          text: 'At the top of the map while something is selected: what and how many, its actions, and ✕ to clear the selection.',
          render: () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-300)' } },
            h(I.FloatingBar, { inline: true, category: 'Selected', item: '24 sites', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' }, onClose: noop }),
            h(I.FloatingBar, { inline: true, category: 'Project', item: 'Data platform', badge: h(I.Indicator, { type: 'red', size: 'xs' }, '3 issues'), primaryAction: { label: 'Primary button' }, onClose: noop })) },
        { name: 'Details panel', code: '<IFS.Panel title="Site 4" onClose={…}>…</IFS.Panel>  ·  defaultExpanded={false}',
          text: 'A side panel in a slot at the start or end of the map, never pinned over it; it folds to a rail.',
          render: () => panelBox([
            h(I.Panel, { key: 'a', title: 'Site 4', showEvidence: false, onClose: noop }, body('Warehouse expansion · Owner: Sam Lee · Budget $1.1M')),
            h(I.Panel, { key: 'b', title: 'Group 1', defaultExpanded: false, dot: 'warning' })]) },
      ],
      states: [
        { name: 'Map data states', code: '<IFS.InlineLoading>Loading sites…</IFS.InlineLoading>  ·  <IFS.InlineNotification type="warning" action="Try again" />',
          text: 'The map stays usable: a small loading chip at the top centre, or a warning strip naming the layer that did not load.',
          render: () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-400)', inlineSize: '100%' } },
            h(I.InlineLoading, null, 'Loading sites…'),
            h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, h(I.InlineNotification, { type: 'warning', title: 'Site data didn’t load', action: 'Try again', onAction: noop }))) },
      ],
    },
    page: PAGE,
  };
})();
