/* MapPinFlow page spec (Dec 11): the small arrowhead along a circuit that shows which way power flows. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'MapPinFlow',
    try: {
      render: () => h('div', { style: { display: 'flex', gap: 'var(--space-500)' } }, h(I.MapPinFlow, {}), h(I.MapPinFlow, {}), h(I.MapPinFlow, {})),
      code: '<IFS.MapPinFlow />',
    },
    rows: {
      variants: [
        { name: 'Default', code: 'type="default"', text: 'Power flowing normally.', render: () => h(I.MapPinFlow, {}) },
        { name: 'Error', code: 'type="error"', text: 'Flow on a faulted section of the circuit.', render: () => h(I.MapPinFlow, { type: 'error' }) },
        { name: 'Rotated', code: 'rotate={90}', text: 'Turned to follow the line; 0 points to the right.', render: () => h('div', { style: { display: 'flex', gap: 'var(--space-500)' } }, [0, 90, 180, -45].map(r => h(I.MapPinFlow, { key: r, rotate: r }))) },
      ],
    },
  };
})();
