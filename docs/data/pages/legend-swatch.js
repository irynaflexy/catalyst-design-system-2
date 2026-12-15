/* Legend swatch page spec (Dec 11). Try it = one entry (Dark and Light side by side); rows = named variants and states, each
   with its prop and one line. Capital-planning words, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '16rem' } }, node);
  const sw = extra => h(I.LegendSwatch, { label: 'Renewal', value: '$24.0M', ...extra });
  return {
    name: 'Legend swatch',
    try: {
      render: () => sw(),
      code: '<IFS.LegendSwatch label="Renewal" value="$24.0M" />',
    },
    rows: {
      variants: [
        { name: 'Inline', code: 'layout="inline"', text: 'Sits beside other entries in a horizontal legend. The default.', render: () => sw() },
        { name: 'Row', code: 'layout="row"', text: 'Fills its row in a list; the name truncates and the value sits at the end.', render: () => wrap(sw({ layout: 'row' })) },
        { name: 'Line', code: 'shape="line"', text: 'For a line series: the swatch matches the mark.', render: () => sw({ shape: 'line', label: 'Funded plan', value: undefined }) },
        { name: 'Dashed', code: 'shape="dashed"', text: 'For a dashed line, such as a reference or the peer median.', render: () => sw({ shape: 'dashed', label: 'Peer median', value: undefined }) },
        { name: 'Dot', code: 'shape="dot"', text: 'For scatter and bubble points.', render: () => sw({ shape: 'dot', label: 'Approved', value: undefined }) },
        { name: 'Neutral', code: 'neutral', text: 'A grey swatch for no-change data.', render: () => sw({ neutral: true, label: 'Unchanged', value: '745' }) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The entry under the pointer; its series stays in full colour.', render: () => sw({ state: 'hover' }) },
        { name: 'Out of hover', code: 'state="out-of-hover"', text: 'The other entries dim while one is hovered.', render: () => sw({ state: 'out-of-hover' }) },
        { name: 'Intended target', code: 'state="intended-target"', text: 'Names the target tick drawn on the chart.', render: () => sw({ state: 'intended-target', label: 'Target', value: undefined }) },
      ],
    },
  };
})();
