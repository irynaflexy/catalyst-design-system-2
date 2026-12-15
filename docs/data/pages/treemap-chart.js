/* Treemap chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Capital-planning data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const money = v => I.format.money(v);
  const data = [
    { label: 'Substations', value: 48.2e6, group: 'net' }, { label: 'Overhead lines', value: 31.5e6, group: 'net' }, { label: 'Transformers', value: 14.8e6, group: 'net' },
    { label: 'Underground cable', value: 22.4e6, group: 'field' }, { label: 'Vegetation', value: 9.6e6, group: 'field' },
    { label: 'Metering', value: 11.6e6, group: 'corp' }, { label: 'Fleet', value: 7.9e6, group: 'corp' }, { label: 'IT', value: 4.2e6, group: 'corp' },
  ];
  const groups = [{ key: 'net', label: 'Network' }, { key: 'field', label: 'Field work' }, { key: 'corp', label: 'Corporate' }];
  const one = data.filter(d => d.group === 'net').map(({ group, ...d }) => d);
  const mini = extra => row(h(I.TreemapChart, { title: 'Spend by program', data, groups, valueLabel: 'Spend', format: money, movable: false, ...extra }));
  return {
    name: 'Treemap chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.TreemapChart, { title: 'Spend by program', data, groups, valueLabel: 'Spend', format: money })),
      code: '<IFS.TreemapChart title="Spend by program" data={programs} groups={[{ key: \'net\', label: \'Network\' }, { key: \'field\', label: \'Field work\' }, { key: \'corp\', label: \'Corporate\' }]} valueLabel="Spend" />',
    },
    rows: {
      variants: [
        { name: 'Grouped', code: 'groups={[…]}', text: 'Tiles kept together by group, each group in its own colour family, with a legend.', render: () => mini() },
        { name: 'One group', code: 'no groups', text: 'One colour family and no legend, for a flat list.', render: () => mini({ data: one, groups: undefined }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Programs show once spend is approved.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
