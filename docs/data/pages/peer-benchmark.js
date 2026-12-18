/* Peer benchmark page spec (Dec 11). Try it = how similar ideas at peers compare; rows = with data and empty. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const C = ['var(--color-data-viz-categorical-1)', 'var(--color-data-viz-categorical-3)', 'var(--color-data-viz-categorical-5)', 'var(--color-data-viz-categorical-7)'];
  const BENCH = {
    description: 'Similar projects most often cover 5–10 sites and cost $3M–$6M.',
    summary: [{ label: 'Similar past projects', value: '340 projects' }, { label: 'Peer organizations', value: '27 organizations' }, { label: 'Typical cost range', value: '$3M–$6M' }],
    scope: {
      label: 'Typical scope', value: '5–10 sites',
      legend: [{ label: '1–5 sites', color: C[0] }, { label: '5–10 sites', color: C[1] }, { label: '10–15 sites', color: C[2] }, { label: '15+ sites', color: C[3] }],
      columns: [['<40', [1, 8, 11, 8]], ['40–50', [15, 8, 45, 22]], ['50–60', [6, 10, 24, 34]], ['>60', [3, 13, 10, 10]]]
        .map(([label, v]) => ({ label, segments: [C[3], C[2], C[1], C[0]].map((color, i) => ({ value: v[i], color })) })),
    },
  };
  return {
    name: 'Peer benchmark',
    try: {
      render: () => wrap(h(I.PeerBenchmark, BENCH)),
      code: '<IFS.PeerBenchmark description="…" summary={summary} scope={scope} />',
    },
    rows: {
      variants: [
        { name: 'With peers', code: 'scope={scope}', text: 'A summary and the spread of scope across peers.', render: () => wrap(h(I.PeerBenchmark, { ...BENCH, description: undefined })) },
        { name: 'Empty', code: 'empty', text: 'Too few comparable ideas: Cooper says so instead of guessing.', render: () => wrap(h(I.PeerBenchmark, { empty: true })) },
      ],
    },
  };
})();
