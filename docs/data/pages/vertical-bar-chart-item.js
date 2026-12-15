/* Vertical bar chart item page spec (Dec 11). Try it = one column (Dark and Light side by side); rows = named variants and
   states, each with its prop and one line. Data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const stack = [{ value: 28, color: 1 }, { value: 18, color: 3 }, { value: 11, color: 5 }];
  const col = extra => h(I.VerticalBarChartItem, { segments: stack, label: 'FY27', ...extra });
  return {
    name: 'Vertical bar chart item',
    try: {
      render: () => col(),
      code: '<IFS.VerticalBarChartItem label="FY27" segments={[{ value: 28, color: 1 }, { value: 18, color: 3 }, { value: 11, color: 5 }]} />',
    },
    rows: {
      variants: [
        { name: 'Stacked', code: 'segments={[…]}', text: 'Several segments, top to bottom; heights follow the values.', render: () => col() },
        { name: 'One segment', code: 'value max', text: 'One filled part as a share of the maximum.', render: () => col({ segments: [{ value: 1, color: 1 }], value: 1.6, max: 2.5 }) },
        { name: 'With labels', code: 'segments label', text: 'Each segment names its value inside.', render: () => col({ segments: stack.map(s => ({ ...s, label: '$' + s.value + 'M' })) }) },
      ],
      states: [
        { name: 'Selected', code: 'state="selected"', text: 'The picked column, with a ring around it.', render: () => col({ state: 'selected' }) },
      ],
    },
  };
})();
