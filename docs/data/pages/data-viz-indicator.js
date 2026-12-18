/* Data viz indicator page spec (Dec 11). Try it = one indicator (Dark and Light side by side); rows = named variants, each with
   its prop and one line. Data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Data viz indicator',
    try: {
      render: () => h(I.DataVizIndicator, { type: 'selected' }),
      code: '<IFS.DataVizIndicator type="selected" />',
    },
    anatomy: {
      render: () => h(I.DataVizIndicator, { type: 'selected' }),
      parts: [{ selector: '.ifs-dv-indicator' }],
    },
    dd: [
      { kind: 'do', cap: 'A legend swatch for a key dot', why: 'LegendSwatch with shape="dot" names the series beside its colour.', render: () => h(I.LegendSwatch, { shape: 'dot', color: 1, label: 'Series 1' }) },
      { kind: 'dont', cap: 'The indicator as a key dot', why: 'Deprecated, and its colour stands alone without a name.', render: () => h(I.DataVizIndicator, { color: 1 }) },
    ],
    rows: {
      variants: [
        { name: 'Point', code: 'type="default"', text: 'A data point on a line or scatter. The default.', render: () => h(I.DataVizIndicator) },
        { name: 'Selected', code: 'type="selected"', text: 'The hovered or picked point, with a ring.', render: () => h(I.DataVizIndicator, { type: 'selected' }) },
        { name: 'Intended target', code: 'type="intended-target"', text: 'A target tick, such as the planned value.', render: () => h(I.DataVizIndicator, { type: 'intended-target' }) },
        { name: 'Another slot', code: 'color={3}', text: 'The point takes its series’ categorical colour.', render: () => h(I.DataVizIndicator, { color: 3 }) },
      ],
    },
  };
})();
