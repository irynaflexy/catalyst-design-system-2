/* MapPinPole page spec (Dec 11): a labelled asset on a circuit: a symbol above its number. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'MapPinPole',
    try: {
      render: () => h(I.MapPinPole, { number: '235', pinIcon: 'asset-type-substation', label: 'Site 235', onSelectedChange: () => {} }),
      code: '<IFS.MapPinPole number="235" pinIcon="asset-type-substation" label="Site 235" />',
    },
    rows: {
      variants: [
        { name: 'Pin', code: 'symbol="pin"', text: 'A point with its type icon. The default.', render: () => h(I.MapPinPole, { number: '235', label: 'Site 235' }) },
        { name: 'Defect', code: 'symbol="defect"', text: 'A point with a weather defect.', render: () => h(I.MapPinPole, { symbol: 'defect', number: '236', defect: { type: 'storm', state: 'confirmed' }, label: 'Site 236, storm damage' }) },
        { name: 'Dot', code: 'symbol="dot"', text: 'A plain point on the circuit.', render: () => h(I.MapPinPole, { symbol: 'dot', number: '237', label: 'Site 237' }) },
        { name: 'Hierarchy pin', code: 'symbol="hierarchy-pin"', text: 'A group, segment or structure in a hierarchy.', render: () => h(I.MapPinPole, { symbol: 'hierarchy-pin', hierarchy: 'segment', number: '12', label: 'Segment 12' }) },
        { name: 'Number only', code: 'pin={false}', text: 'Numbered points along a route, without a symbol.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-300)' } }, [1, 2, 3].map(n => h(I.MapPinPole, { key: n, pin: false, number: n, label: 'Site ' + n }))) },
        { name: 'Pin status', code: 'pinStatus="warning"', text: 'The pin’s colour flags the point: error, warning or evaluated.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-500)' } }, ['error', 'warning', 'evaluated'].map(s => h(I.MapPinPole, { key: s, pinStatus: s, number: '235', label: 'Site 235' }))) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select.', render: () => h(I.MapPinPole, { number: '235', label: 'Site 235' }) },
        { name: 'Selected', code: 'selected', text: 'The point you clicked.', render: () => h(I.MapPinPole, { number: '235', state: 'selected', label: 'Site 235' }) },
      ],
    },
  };
})();
