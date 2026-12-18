/* Funnel chart page spec (Dec 11). Try it = one chart (Dark above Light); rows = named variants and states, each with its prop
   and one line. Neutral sample data, data-viz colours only. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '36rem' } }, node);
  const fill = node => h('div', { style: { inlineSize: '100%' } }, node);
  const stages = [
    { label: 'Requested', value: 240 }, { label: 'Scoped', value: 180, reference: 190 }, { label: 'Costed', value: 120, reference: 132 },
    { label: 'Approved', value: 84, reference: 90 }, { label: 'In progress', value: 61, reference: 70 },
  ];
  const plain = stages.map(({ label, value }) => ({ label, value }));
  const mini = extra => row(h(I.FunnelChart, { title: 'Project pipeline by stage', data: plain, movable: false, ...extra }));
  return {
    name: 'Funnel chart',
    rowsWide: true,
    try: {
      wide: true,
      render: () => fill(h(I.FunnelChart, { title: 'Project pipeline by stage', data: stages, stageLabel: 'Projects', outcomeLabel: 'In progress', referenceLabel: 'Industry median' })),
      code: '<IFS.FunnelChart title="Project pipeline by stage" data={pipeline} stageLabel="Projects" outcomeLabel="In progress" referenceLabel="Industry median" />',
    },
    rows: {
      variants: [
        { name: 'With outcome', code: 'outcomeColor={3}', text: 'The last stage, the outcome, in its own colour. The default.', render: () => mini() },
        { name: 'One colour', code: 'outcomeColor={null}', text: 'Every stage in one colour, fading per stage.', render: () => mini({ outcomeColor: null }) },
        { name: 'With peer values', code: 'reference on each stage', text: 'A tick on each stage shows the peer value.', render: () => mini({ data: stages, referenceLabel: 'Industry median' }) },
      ],
      states: [
        { name: 'Loading', code: 'state="loading"', text: 'A skeleton holds the plot while the data loads.', render: () => mini({ state: 'loading' }) },
        { name: 'Empty', code: 'state="empty"', text: 'No data yet; the text says when it will appear.', render: () => mini({ state: 'empty', emptyText: 'Stages show once projects are requested.' }) },
        { name: 'Error', code: 'state="error"', text: 'The data could not load; the person can try again.', render: () => mini({ state: 'error', onRetry: () => {} }) },
      ],
    },
  };
})();
