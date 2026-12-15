/* Evidence strength page spec (Dec 11). Try it = one bar (Dark and Light side by side); rows = the three types, each with its
   value and one line. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const es = value => wrap(h(I.EvidenceStrength, { value }));
  return {
    name: 'Evidence strength',
    try: {
      render: () => es(87),
      code: '<IFS.EvidenceStrength value={87} />',
    },
    rows: {
      variants: [
        { name: 'Reject', code: 'value={60}', text: 'Below the review threshold: the evidence is too weak to act on.', render: () => es(60) },
        { name: 'Review', code: 'value={87}', text: 'Between the thresholds: a person should check the evidence.', render: () => es(87) },
        { name: 'Approve', code: 'value={96}', text: 'Above the approve threshold: strong enough to approve.', render: () => es(96) },
      ],
    },
  };
})();
