/* Issue solution page spec (Dec 11). Try it = Cooper's recommended fix for one issue; rows = its kinds and states. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const REC = { title: 'Rebalance all objective weights', description: 'Spread the weights so the total returns to 100%.', recommended: true };
  const PLAIN = { title: 'Add without a weight', description: 'Save it as a draft and set the weight before publishing.' };
  return {
    name: 'Issue solution',
    try: {
      render: () => wrap(h(I.IssueSolution, { ...REC, onSelect: noop })),
      code: '<IFS.IssueSolution title="Rebalance all objective weights" description="Spread the weights so the total returns to 100%." recommended onSelect={…} />',
    },
    rows: {
      variants: [
        { name: 'Recommended', code: 'recommended', text: 'Cooper’s pick, marked with the Cooper icon and colour.', render: () => wrap(h(I.IssueSolution, { ...REC, onSelect: noop })) },
        { name: 'Plain', text: 'Another way to fix the issue.', render: () => wrap(h(I.IssueSolution, { ...PLAIN, onSelect: noop })) },
        { name: 'Title only', code: 'no description', text: 'When the title says it all.', render: () => wrap(h(I.IssueSolution, { title: 'Cap the corridor at 35%', onSelect: noop })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The card is one click: it applies the fix.', render: () => wrap(h(I.IssueSolution, { ...PLAIN, onSelect: noop, state: 'hover' })) },
        { name: 'Applied', code: 'onUndo={…}', text: 'The chosen fix, with a button to take it back.', render: () => wrap(h(I.IssueSolution, { ...PLAIN, onUndo: noop })) },
        { name: 'Uploading', code: 'loading', text: 'A skeleton while a file that answers the issue uploads.', render: () => wrap(h(I.IssueSolution, { loading: true })) },
      ],
    },
  };
})();
