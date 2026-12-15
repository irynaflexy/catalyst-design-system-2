/* MapPinPole page spec (Dec 11): a labelled asset on a circuit: a symbol above its number. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'MapPinPole',
    try: {
      render: () => h(I.MapPinPole, { number: '235', pinIcon: 'asset-type-substation', label: 'Pole 235', onSelectedChange: () => {} }),
      code: '<IFS.MapPinPole number="235" pinIcon="asset-type-substation" label="Pole 235" />',
    },
    rows: {
      variants: [
        { name: 'Pin', code: 'symbol="pin"', text: 'An asset with its type icon. The default.', render: () => h(I.MapPinPole, { number: '235', label: 'Pole 235' }) },
        { name: 'Defect', code: 'symbol="defect"', text: 'A pole with a weather defect.', render: () => h(I.MapPinPole, { symbol: 'defect', number: '236', defect: { type: 'storm', state: 'confirmed' }, label: 'Pole 236, storm damage' }) },
        { name: 'Dot', code: 'symbol="dot"', text: 'A plain point on the circuit.', render: () => h(I.MapPinPole, { symbol: 'dot', number: '237', label: 'Pole 237' }) },
        { name: 'Hierarchy pin', code: 'symbol="hierarchy-pin"', text: 'A group, segment or structure in the asset hierarchy.', render: () => h(I.MapPinPole, { symbol: 'hierarchy-pin', hierarchy: 'segment', number: '12', label: 'Segment 12' }) },
        { name: 'Number only', code: 'pin={false}', text: 'Numbered poles along a route, without a symbol.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-300)' } }, [1, 2, 3].map(n => h(I.MapPinPole, { key: n, pin: false, number: n, label: 'Pole ' + n }))) },
        { name: 'Pin status', code: 'pinStatus="warning"', text: 'The pin’s colour flags the asset: error, warning or evaluated.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-500)' } }, ['error', 'warning', 'evaluated'].map(s => h(I.MapPinPole, { key: s, pinStatus: s, number: '235', label: 'Pole 235' }))) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select.', render: () => h(I.MapPinPole, { number: '235', label: 'Pole 235' }) },
        { name: 'Selected', code: 'selected', text: 'The pole you clicked.', render: () => h(I.MapPinPole, { number: '235', state: 'selected', label: 'Pole 235' }) },
      ],
    },
  };
})();
