/* Stat card page spec (Dec 11; owner Dec 18, cards B: its own page under Card; code Card kind="stat").
   One number with its title, description and trend; a row of them with cards. Neutral content: Budget, Projects. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const card = p => wrap(h(I.Card, Object.assign({ kind: 'stat', title: 'Budget', value: '$48.2M', description: 'Across 36 projects', trend: '3% over plan', trendTone: 'bad' }, p)));
  return {
    name: 'StatCard',
    try: {
      render: () => card({}),
      code: '<IFS.Card kind="stat" title="Budget" value="$48.2M" description="Across 36 projects" trend="3% over plan" trendTone="bad" />',
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '20rem' } }, h(I.Card, { kind: 'stat', title: 'Budget', value: '$48.2M', description: 'Across 36 projects', descriptionPosition: 'inline', trend: '3%', trendTone: 'bad', badge: { children: 'Over' } })),
      parts: [
        { selector: '.ifs-stat-card', below: true, at: 'start' },
        { selector: '.ifs-stat-card__title', at: 'start' },
        { selector: '.ifs-stat-card__trend' },
        { selector: '.ifs-stat-card .ifs-badge' },
        { selector: '.ifs-stat-card__value', below: true },
        { selector: '.ifs-stat-card__desc', below: true },
      ],
    },
    rows: {
      variants: [
        { name: 'Description below', code: 'descriptionPosition="below"', text: 'The description under the value, for page layouts.', render: () => card({ trend: undefined }) },
        { name: 'Description inline', code: 'descriptionPosition="inline"', text: 'The description beside the value; the one look on dashboards.', render: () => card({ descriptionPosition: 'inline' }) },
        { name: 'Compare', code: 'compare={{ from, to }}', text: 'Two values joined by an arrow, such as current to proposed.', render: () => wrap(h(I.Card, { kind: 'stat', title: 'Budget', trend: '4.8%', trendTone: 'good', compare: { from: '$2.14B', to: '$2.24B', fromLabel: 'Current', toLabel: 'Proposed' } })) },
        { name: 'Trend over plan', code: 'trendTone="bad"', text: 'Red when the change misses a target, cap or plan, whichever way the arrow points.', render: () => card({}) },
        { name: 'Trend down', code: 'trendDirection="down" trendTone="good"', text: 'The trend points down. Green when the change is an improvement, such as fewer projects at risk.', render: () => card({ title: 'Projects at risk', value: '18', description: 'Since last quarter', trend: '12%', trendDirection: 'down', trendTone: 'good' }) },
        { name: 'Trend, no judgement', code: 'trend', text: 'Grey when there is nothing to judge the change against.', render: () => card({ title: 'Projects', value: '36', description: 'In this portfolio', trend: '4', trendTone: undefined }) },
        { name: 'With badge', code: 'badge={…}', text: 'A badge when the value needs attention.', render: () => card({ title: 'Budget', value: '$5.6M', description: 'Of $5M planned', trend: undefined, badge: { children: 'Over' } }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, and the only size on dashboards.', render: () => card({ size: 'm' }) },
        { name: 'S', code: 'size="s"', text: 'For dense page layouts.', render: () => card({ size: 's' }) },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'A skeleton while the value loads.', render: () => wrap(h(I.Card, { kind: 'stat', loading: true })) },
      ],
    },
    dd: [
      { kind: 'do', cap: 'One number, with what it means', why: 'The title says what it is; the description and trend give the context.', render: () => card({}) },
      { kind: 'dont', cap: 'Several numbers packed in one card', why: 'Nothing reads as the key number. Use one card each, in a row.', render: () => card({ value: '$48.2M · $5.6M · 36', description: 'Budget, over plan, projects', trend: undefined }) },
      { kind: 'do', cap: 'The trend coloured by what it means', why: 'Red when it misses a target, green when it improves, grey with nothing to judge against.', render: () => card({}) },
      { kind: 'dont', cap: 'Green just because the arrow points up', why: 'Spending more than planned is bad, even though the number went up.', render: () => card({ trend: '3% over plan', trendTone: 'good' }) },
    ],
    parts: {
      StatCardsRow: {
        code: '<IFS.Card kind="stat" rows={2} cards={[…]} />',
        text: 'Several cards of equal width: all on one line, or two per line.',
        render: () => h('div', { style: { inlineSize: '100%' } }, h(I.Card, { kind: 'stat', rows: 2, cards: [{ title: 'Budget', value: '$48.2M' }, { title: 'Approved', value: '22' }] })),
      },
    },
  };
})();
