/* Issue list item page spec (Dec 11). Try it = one numbered issue in the "All" list; rows = open or resolved, and hover. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  return {
    name: 'Issue list item',
    try: {
      render: () => wrap(h(I.IssueListItem, { number: 1, title: 'Weighting is no longer balanced', onClick: noop })),
      code: '<IFS.IssueListItem number={1} title="Weighting is no longer balanced" onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'Open', text: 'Still to fix. A click opens it.', render: () => wrap(h(I.IssueListItem, { number: 2, title: 'Measures are not set up', onClick: noop })) },
        { name: 'Resolved', code: 'resolved', text: 'Fixed: a green check follows the title.', render: () => wrap(h(I.IssueListItem, { number: 3, title: 'Units don’t match', resolved: true, onClick: noop })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The row lights up under the pointer.', render: () => wrap(h(I.IssueListItem, { number: 1, title: 'Weighting is no longer balanced', onClick: noop, state: 'hover' })) },
      ],
    },
  };
})();
