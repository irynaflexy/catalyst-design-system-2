/* ProgressBar page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  return {
    name: 'ProgressBar',
    try: {
      render: () => wrap(h(I.ProgressBar, { value: 42, title: 'Importing investments', valueText: '520 of 1,240', helper: 'About 2 minutes left. You can leave this page.' })),
      code: '<IFS.ProgressBar value={42} title="Importing investments" valueText="520 of 1,240" helper="About 2 minutes left. You can leave this page." />',
    },
    rows: {
      variants: [
        { name: 'Bar only', code: 'value={60}', text: 'How far a task is, where the label is next to it.', render: () => wrap(h(I.ProgressBar, { value: 60, label: 'Budget spent' })) },
        { name: 'With value', code: 'showValue', text: 'Adds the rounded percentage.', render: () => wrap(h(I.ProgressBar, { value: 68, label: 'Optimization', showValue: true })) },
        { name: 'Long task', code: 'title valueText helper', text: 'Over 10 seconds: say what is happening and how far it is.', render: () => wrap(h(I.ProgressBar, { value: 68, title: 'Running optimization', valueText: '68 of 100 scenarios', helper: 'You can keep working.' })) },
        { name: 'Unknown length', code: 'indeterminate', text: 'The task can’t say how far it is.', render: () => wrap(h(I.ProgressBar, { indeterminate: true, title: 'Preparing the export', helper: 'This can take a few minutes.' })) },
      ],
      states: [
        { name: 'Error', code: 'status="error"', text: 'The task stopped; the bar keeps its value and says why.', render: () => wrap(h(I.ProgressBar, { value: 42, status: 'error', title: 'Importing investments', valueText: '520 of 1,240', helper: 'Row 521 has no ID. Fix it and try again.' })) },
      ],
    },
  };
})();
