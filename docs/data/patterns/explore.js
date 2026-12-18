/* Explore pattern showcase (Dec 17, owner): the parts of the map pattern on their own, with no app around them. Early draft from
   the pattern team (the page says so). Generic content (sites and projects), part names for controls; the map pin components keep
   their kit names, their labels are generic. Every visual is the real kit (IFS.*); drawn by assets/component-page.js.
   MapBar is retired in the kit (map pages have no bar), so it is not shown. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);
  const line = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 'var(--space-500)' } }, ...kids);
  const panelBox = node => h('div', { style: { blockSize: '20rem', display: 'flex', gap: 'var(--space-400)' } }, node);
  const body = t => h('p', { className: 't-body-m-regular', style: { margin: 0 } }, t);

  return {
    name: 'Explore',
    rowsWide: true,
    rows: {
      types: [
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
        { name: 'Map data states', code: '<IFS.InlineLoading>Loading sites…</IFS.InlineLoading>  ·  <IFS.InlineNotification type="warning" action="Try again" />',
          text: 'The map stays usable: a small loading chip at the top centre, or a warning strip naming the layer that did not load.',
          render: () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-400)', inlineSize: '100%' } },
            h(I.InlineLoading, null, 'Loading sites…'),
            h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, h(I.InlineNotification, { type: 'warning', title: 'Site data didn’t load', action: 'Try again', onAction: noop }))) },
      ],
    },
  };
})();
