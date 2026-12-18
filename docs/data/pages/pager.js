/* Pager page spec (Dec 11; checklist pass Dec 17 night: pinned anatomy, do and don't). Moves item by item through a set, such as open issues. Never for tables. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  return {
    name: 'Pager',
    try: {
      render: () => wrap(h(I.Pager, { defaultPage: 2, total: 12, percent: 25, progress: 'resolved', onShowAll: noop })),
      code: '<IFS.Pager defaultPage={2} total={12} percent={25} progress="resolved" onShowAll={…} />',
    },
    rows: {
      variants: [
        { name: 'Count only', code: 'total', text: 'Previous, next and where you are.', render: () => wrap(h(I.Pager, { defaultPage: 2, total: 12 })) },
        { name: 'With percent', code: 'percent', text: 'How much of the set is done.', render: () => wrap(h(I.Pager, { defaultPage: 2, total: 12, percent: 25 })) },
        { name: 'Show all', code: 'onShowAll', text: 'A button that lists the whole set.', render: () => wrap(h(I.Pager, { defaultPage: 2, total: 12, onShowAll: noop })) },
        { name: 'Complete', code: 'complete', text: 'A success icon once every item is done.', render: () => wrap(h(I.Pager, { defaultPage: 12, total: 12, percent: 100, complete: true })) },
      ],
      states: [
        { name: 'First item', code: 'page={1}', text: 'Previous is off on the first item.', render: () => wrap(h(I.Pager, { page: 1, total: 12, onChange: noop })) },
        { name: 'Last item', code: 'page={12}', text: 'Next is off on the last item.', render: () => wrap(h(I.Pager, { page: 12, total: 12, onChange: noop })) },
      ],
    },
    anatomy: {
      render: () => wrap(h(I.Pager, { defaultPage: 2, total: 12, percent: 25, progress: 'resolved', onShowAll: noop })),
      parts: [
        { selector: '.ifs-pager__count', at: 'start' },
        { selector: '.ifs-pager__pct', below: true },
        { selector: '.ifs-pager__actions .ifs-button' },
        { selector: '.ifs-pager__steps .ifs-icon-button:first-of-type', below: true },
        { selector: '.ifs-pager__steps .ifs-icon-button:last-of-type' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Item by item, in a panel', why: 'A pager steps through a set one item at a time, such as open issues.', render: () => wrap(h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } },
        h(I.Pager, { defaultPage: 2, total: 12 }), h('span', { className: 'cp-wf__line cp-wf__line--title' }), h('span', { className: 'cp-wf__line' }), h('span', { className: 'cp-wf__line cp-wf__line--short' }))) },
      { kind: 'dont', cap: 'Under a table', why: 'Tables have no pagination; every row shows (rule 14.6).', render: () => wrap(h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } },
        h('span', { className: 'cp-wf__line' }), h('span', { className: 'cp-wf__line' }), h('span', { className: 'cp-wf__line' }), h(I.Pager, { defaultPage: 2, total: 12 }))) },
      { kind: 'do', cap: 'The success icon when every item is done', why: 'It says the whole set is finished.', render: () => wrap(h(I.Pager, { defaultPage: 12, total: 12, percent: 100, progress: 'resolved', complete: true })) },
      { kind: 'dont', cap: 'The success icon part way through', why: 'It says done when items are still open.', render: () => wrap(h(I.Pager, { defaultPage: 2, total: 12, percent: 25, progress: 'resolved', complete: true })) },
    ],
  };
})();
