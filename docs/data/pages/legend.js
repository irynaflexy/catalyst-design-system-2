/* Legend page spec (Dec 11). Try it = one legend (Dark and Light side by side); rows = named variants, each with its prop and
   one line. Neutral sample labels, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const items = [
    { key: 'renewal', label: 'Operations', color: 1, value: '$24.0M' },
    { key: 'growth', label: 'Technology', color: 2, value: '$16.0M' },
    { key: 'compliance', label: 'Facilities', color: 3, value: '$9.0M' },
  ];
  return {
    name: 'Legend',
    try: {
      render: () => wrap(h(I.Legend, { items })),
      code: '<IFS.Legend items={[{ key: \'renewal\', label: \'Operations\', color: 1, value: \'$24.0M\' }, { key: \'growth\', label: \'Technology\', color: 2, value: \'$16.0M\' }, { key: \'compliance\', label: \'Facilities\', color: 3, value: \'$9.0M\' }]} />',
    },
    rows: {
      variants: [
        { name: 'Inline', code: 'layout="inline"', text: 'Entries side by side under a chart, wrapping when needed. The default.', render: () => wrap(h(I.Legend, { items })) },
        { name: 'List', code: 'layout="row"', text: 'A vertical list beside a pie or donut; values line up at the end.', render: () => wrap(h(I.Legend, { items, layout: 'row' })) },
        { name: 'Names only', code: 'showValues={false}', text: 'Hides the values when the chart already shows them.', render: () => wrap(h(I.Legend, { items, showValues: false })) },
        { name: 'Start aligned', code: 'align="start"', text: 'Lines up with the start of the card instead of the centre.', render: () => wrap(h(I.Legend, { items, align: 'start' })) },
      ],
    },
  };
})();
