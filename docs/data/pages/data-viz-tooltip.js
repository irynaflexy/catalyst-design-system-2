/* Data viz tooltip page spec (Dec 11). Try it = one tooltip, drawn open (Dark and Light side by side); rows = named variants,
   each with its prop and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const chart = extra => h(I.DataVizTooltip, { variant: 'chart', title: 'FY27', value: '$57,400,000', ...extra });
  return {
    name: 'Data viz tooltip',
    try: {
      render: () => chart({ delta: { text: '+4% vs plan', direction: 'up', tone: 'negative' }, items: [{ label: 'Planned', value: '$55,000,000' }, { label: 'Last year', value: '$53,800,000' }] }),
      code: '<IFS.DataVizTooltip variant="chart" title="FY27" value="$57,400,000" delta={{ text: \'+4% vs plan\', direction: \'up\', tone: \'negative\' }} items={[{ label: \'Planned\', value: \'$55,000,000\' }, { label: \'Last year\', value: \'$53,800,000\' }]} />',
    },
    rows: {
      variants: [
        { name: 'Chart', code: 'variant="chart"', text: 'The tooltip of every core chart: the point’s name and its full value.', render: () => chart() },
        { name: 'With change', code: 'delta={{ text, direction, tone }}', text: 'Adds the change against plan or last year.', render: () => chart({ delta: { text: '+4% vs plan', direction: 'up', tone: 'negative' } }) },
        { name: 'Several series', code: 'items={[{ label, value, color }]}', text: 'One row per series, each with its legend swatch.', render: () => chart({ value: undefined, items: [{ label: 'Operations', value: '$28,000,000', color: 1 }, { label: 'Technology', value: '$18,000,000', color: 2 }, { label: 'Facilities', value: '$11,000,000', color: 3 }] }) },
        { name: 'Modal', code: 'variant="modal"', text: 'A fixed-width card with a category line above the title.', render: () => h(I.DataVizTooltip, { subtitle: 'Fleet renewal', title: 'Risk score', value: '82', items: [{ label: 'Portfolio median', value: '76' }] }) },
      ],
    },
  };
})();
