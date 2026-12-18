/* Charts page spec (page fix, Dec 17 night). Try it = every chart type, picked with one control, Dark and Light side by side;
   rows = one row per chart type (Variants), the two card heights (Sizes) and the states every chart shares (States).
   Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*); each type's own page has its own variants. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const axis = v => I.format.money(v, { unit: 'M' });
  const full = v => I.format.money(v, { compact: false });
  const M = { format: axis, tooltipFormat: full };
  const years = ['FY24', 'FY25', 'FY26', 'FY27', 'FY28'];
  const col = years.map((label, i) => ({ label, value: [42.6, 51.3, 48.9, 57.4, 61.2][i] * 1e6 }));
  const cats = ['Category 1', 'Category 2', 'Category 3'];
  const multi = years.map((label, i) => ({ label, a: (22 + i * 2) * 1e6, b: (13 + (i % 3) * 2) * 1e6, c: (7 + i) * 1e6 }));
  const ser = n => cats.slice(0, n).map((label, j) => ({ key: 'abc'[j], label }));
  const crit = ['Cost', 'Value', 'Risk', 'Readiness', 'Alignment'];
  const T = {
    column: { name: 'Column chart', tag: 'ColumnChart', text: 'Vertical columns from a zero baseline, in one colour.', p: { data: col, valueLabel: 'Spend', ...M }, title: 'Spend by year' },
    bar: { name: 'Bar chart', tag: 'BarChart', text: 'Horizontal bars, sorted biggest first.', p: { data: ['Project 1', 'Project 2', 'Project 3', 'Project 4', 'Project 5'].map((label, i) => ({ label, value: [8.2, 6.4, 5.1, 3.6, 2.2][i] * 1e6 })), valueLabel: 'Budget', sort: true, labelWidth: 'auto', ...M }, title: 'Budget by project' },
    grouped: { name: 'Grouped column chart', tag: 'GroupedColumnChart', text: 'A few series side by side in each category; legend below.', p: { data: multi.slice(0, 4), series: ser(2), ...M }, title: 'Spend by year' },
    stacked: { name: 'Stacked column chart', tag: 'StackedColumnChart', text: 'Segments that add up to each column’s total; legend below.', p: { data: multi, series: ser(3), ...M }, title: 'Spend by category' },
    line: { name: 'Line chart', tag: 'LineChart', text: 'Lines over time, named at their ends. With area, filled down to zero.', p: { data: multi, series: ser(2), ...M }, title: 'Spend by year' },
    pie: { name: 'Pie chart', tag: 'PieChart', text: 'Slices of one whole, with a list beside. With donut, a ring.', p: { donut: true, data: [['Approved', 46], ['In review', 28], ['Draft', 17], ['On hold', 9]].map(([label, value]) => ({ label, value })), valueLabel: 'Projects', centerValue: '100', centerLabel: 'projects', legendValue: 'none' }, title: 'Projects by status' },
    scatter: { name: 'Scatter chart', tag: 'ScatterChart', text: 'Points against two value axes. With bubble, sized by a third measure.', p: { data: [[2.1, 14], [3.4, 22], [4.8, 19], [5.5, 31], [6.9, 36], [8.2, 33], [9.6, 45], [11.3, 52]].map(([x, y], i) => ({ label: `Project ${i + 1}`, x: x * 1e6, y })), xFormat: axis, yFormat: v => String(v), xLabel: 'Cost', yLabel: 'Benefit score' }, title: 'Cost vs benefit by project' },
    gauge: { name: 'Gauge chart', tag: 'GaugeChart', text: 'One figure on an arc, with a target tick.', p: { value: 72, target: 85, label: 'of budget used', valueLabel: 'Used', targetLabel: 'Target' }, title: 'Budget used' },
    waterfall: { name: 'Waterfall chart', tag: 'WaterfallChart', text: 'A start value, signed steps and an end value.', p: { data: [{ label: 'Approved', value: 120e6, total: true }, { label: 'Added', value: 18e6 }, { label: 'Savings', value: -9e6 }, { label: 'Deferred', value: -14e6 }, { label: 'Forecast', total: true }], better: 'decrease', format: v => `$${Math.round(v / 1e6)}M` }, title: 'Budget bridge' },
    funnel: { name: 'Funnel chart', tag: 'FunnelChart', text: 'Ordered stages, smaller towards the outcome.', p: { data: [['Requested', 240], ['Scoped', 180], ['Costed', 120], ['Approved', 84]].map(([label, value]) => ({ label, value })) }, title: 'Projects by stage' },
    heatmap: { name: 'Heatmap chart', tag: 'HeatmapChart', text: 'A grid of cells in one colour ramp, with a scale bar.', p: { rows: cats, columns: years, values: cats.map((r, i) => years.map((c, j) => 20 + j * 9 + i * 7)), lowLabel: 'Lower', highLabel: 'Higher', valueLabel: 'risk score' }, title: 'Risk by category and year' },
    boxplot: { name: 'Box plot chart', tag: 'BoxPlotChart', text: 'A box, whiskers and outliers for each category.', p: { data: cats.map((label, i) => ({ label, min: 2 + i, q1: 4 + i, median: 5 + i * 1.5, q3: 7 + i * 2, max: 10 + i * 2 })), valueLabel: 'Cost ($M)' }, title: 'Project cost by category' },
    treemap: { name: 'Treemap chart', tag: 'TreemapChart', text: 'Tiles sized by value, grouped by colour family.', p: { data: [['Project 1', 48, 'a'], ['Project 2', 31, 'a'], ['Project 3', 15, 'a'], ['Project 4', 22, 'b'], ['Project 5', 10, 'b']].map(([label, value, group]) => ({ label, value: value * 1e6, group })), groups: [{ key: 'a', label: 'Group 1' }, { key: 'b', label: 'Group 2' }], valueLabel: 'Spend', format: v => I.format.money(v) }, title: 'Spend by project' },
    radar: { name: 'Radar chart', tag: 'RadarChart', text: 'One outline per option, on shared rings.', p: { data: crit.map((label, i) => ({ label, o1: [7, 8, 5, 6, 9][i], o2: [5, 6, 8, 7, 6][i] })), series: [{ key: 'o1', label: 'Option 1' }, { key: 'o2', label: 'Option 2' }], max: 10 }, title: 'Options by criterion' },
  };
  const SHORT = { column: 'Column', bar: 'Bar', grouped: 'Grouped', stacked: 'Stacked', line: 'Line', pie: 'Pie', scatter: 'Scatter', gauge: 'Gauge', waterfall: 'Waterfall', funnel: 'Funnel', heatmap: 'Heatmap', boxplot: 'Box plot', treemap: 'Treemap', radar: 'Radar' };
  const COMMON = ['column', 'bar', 'grouped', 'stacked', 'line', 'pie', 'scatter'], MORE = ['gauge', 'waterfall', 'funnel', 'heatmap', 'boxplot', 'treemap', 'radar'];
  const chart = (k, extra) => h(I[T[k].tag], { title: T[k].title, ...T[k].p, movable: false, ...extra });
  const slug = k => T[k].name.toLowerCase().replace(/ /g, '-');
  return {
    name: 'Charts',
    playground: {
      controls: [
        // 14 types do not fit one control: the common seven, then the rest (pick the set first)
        { prop: 'set', label: 'Set', kind: 'segmented', default: 'common', options: [{ value: 'common', label: 'Common' }, { value: 'more', label: 'More' }] },
        { prop: 'common', label: 'Common chart', kind: 'segmented', default: 'column', options: COMMON.map(k => ({ value: k, label: SHORT[k] })) },
        { prop: 'more', label: 'More chart', kind: 'segmented', default: 'gauge', options: MORE.map(k => ({ value: k, label: SHORT[k] })) },
        { prop: 'large', label: 'Large card', kind: 'switch', default: false },
        { prop: 'loading', label: 'Loading', kind: 'switch', default: false },
      ],
      render: p => { const k = p.set === 'more' ? p.more : p.common; return fill(h(I[T[k].tag], { key: k, title: T[k].title, ...T[k].p, size: p.large ? 'large' : undefined, state: p.loading ? 'loading' : undefined })); },
      code: p => { const k = p.set === 'more' ? p.more : p.common; return `<IFS.${T[k].tag} title="${T[k].title}"${k === 'pie' ? ' donut' : ''} data={data}${p.large ? ' size="large"' : ''}${p.loading ? ' state="loading"' : ''} />`; },
    },
    rows: {
      variants: [...Object.keys(T).map(k => ({ name: T[k].name, code: `IFS.${T[k].tag}`, text: h('span', null, T[k].text, ' ', h('a', { href: slug(k) + '.html' }, 'Its page')), render: () => row(chart(k)) }))],
      sizes: [
        { name: 'Default', code: 'size="default"', text: 'Three dashboard rows tall (--size-data-viz-card); most charts.', render: () => row(chart('column')) },
        { name: 'Large', code: 'size="large"', text: 'Two default cards and a gap (--size-data-viz-card-large): heatmaps, many bars, long legends.', render: () => row(chart('column', { size: 'large' })) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads; the card keeps its height.', render: () => row(chart('column', { state: 'loading' })) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => row(chart('column', { state: 'empty', emptyText: 'Spend shows once the first year is approved.' })) },
        { name: 'No results', code: 'state="no-results"', text: 'The filters match nothing; Clear filters is offered.', render: () => row(chart('column', { state: 'no-results', onClearFilters: () => {} })) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => row(chart('column', { state: 'error', onRetry: () => {} })) },
      ],
    },
  };
})();
