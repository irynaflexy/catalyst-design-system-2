/* Chat card page spec (Dec 11): one example in Try it, named variants as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = (node, max = '24rem') => h('div', { style: { inlineSize: '100%', maxInlineSize: max } }, node);
  const scenario = { title: 'North feeder upgrade – balanced', badges: ['FDR-12'], meta: ['$3.2M', '2 yr', 'saved 9:40 AM'] };
  return {
    name: 'Chat card',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => wrap(h(I.ChatCard, Object.assign({ onClick: () => {} }, scenario))), code: '<IFS.ChatCard title="North feeder upgrade – balanced" badges={[\'FDR-12\']} meta={[\'$3.2M\', \'2 yr\', \'saved 9:40 AM\']} onClick={…} />' },
    rows: {
      variants: [
        { name: 'Scenario', code: 'type="scenario"', text: 'A saved scenario in Cooper’s answer, with its tags and key facts. The default.', render: () => wrap(h(I.ChatCard, scenario)) },
        { name: 'With receipt', code: 'receipt="…"', text: 'Shows the receipt the scenario was saved under.', render: () => wrap(h(I.ChatCard, Object.assign({ receipt: 'Receipt #438' }, scenario))) },
        { name: 'Metric', code: 'type="metric"', text: 'One figure from the answer, with its name.', render: () => wrap(h(I.ChatCard, { type: 'metric', category: 'Risk reduction', value: '28–35%' }), '14rem') },
      ],
    },
  };
})();
