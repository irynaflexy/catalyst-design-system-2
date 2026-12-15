/* Cooper progress page spec (Dec 11): one example in Try it, named states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const prog = p => wrap(h(I.CooperProgress, Object.assign({ step: 2, total: 3, label: 'Comparing budgets across portfolios' }, p)));
  return {
    name: 'Cooper progress',
    try: { render: () => prog({}), code: '<IFS.CooperProgress step={2} total={3} label="Comparing budgets across portfolios" />' },
    rows: {
      states: [
        { name: 'Running', code: 'live', text: 'The line shimmers while Cooper works on the step.', render: () => prog({}) },
        { name: 'Stopped', code: 'live={false}', text: 'Frozen when the person stops Cooper.', render: () => prog({ live: false }) },
      ],
    },
  };
})();
