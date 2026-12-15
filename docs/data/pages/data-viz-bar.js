/* Data viz bar page spec (Dec 11). Try it = one bar (Dark and Light side by side); rows = named variants and states, each with
   its prop and one line. Data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '16rem' } }, node);
  const bar = (props, label) => wrap(h(I.DataVizBar, props, label));
  return {
    name: 'Data viz bar',
    try: {
      render: () => bar({}, '$48.6M'),
      code: '<IFS.DataVizBar>$48.6M</IFS.DataVizBar>',
    },
    rows: {
      variants: [
        { name: 'With value', code: 'children', text: 'The value inside the bar, in white or black by contrast.', render: () => bar({}, '$48.6M') },
        { name: 'Without value', code: 'no children', text: 'Only the bar, when the value is shown elsewhere.', render: () => bar({}) },
        { name: 'Another slot', code: 'color={3}', text: 'A categorical slot for a second series.', render: () => bar({ color: 3 }, '$34.6M') },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The hovered bar keeps its full colour.', render: () => bar({ state: 'hover' }, '$48.6M') },
        { name: 'Out of focus', code: 'state="out-of-focus"', text: 'The other bars dim while one is hovered.', render: () => bar({ state: 'out-of-focus' }, '$48.6M') },
        { name: 'Background', code: 'state="background"', text: 'A neutral track behind a progress fill.', render: () => bar({ state: 'background' }) },
        { name: 'Loading', code: 'state="loading"', text: 'A placeholder while the data loads.', render: () => bar({ state: 'loading' }) },
      ],
    },
  };
})();
