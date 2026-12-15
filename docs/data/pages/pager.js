/* Pager page spec (Dec 11). Moves item by item through a set, such as open issues. Never for tables. */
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
  };
})();
