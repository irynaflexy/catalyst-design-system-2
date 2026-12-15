/* Source card page spec (Dec 11). Try it = one document quoted as evidence for a Cooper value; rows = its source and content kinds,
   and loading. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const card = (p, text) => wrap(h(I.SourceCard, p, text));
  return {
    name: 'Source card',
    try: {
      render: () => card({ title: 'Feeder condition assessment', onOpen: noop, badge: 'Aging asset risk increasing' },
        '“7 feeder sections show worsening condition and a rising chance of outages.”'),
      code: '<IFS.SourceCard title="Feeder condition assessment" onOpen={…} badge="Aging asset risk increasing">“7 feeder sections show worsening condition…”</IFS.SourceCard>',
    },
    rows: {
      variants: [
        { name: 'Document quote', code: 'type="file" content="quote"', text: 'A line quoted from a document; the title opens it. The default.', render: () => card({ title: 'Network capacity study', onOpen: noop, badge: 'Limited network flexibility' }, '“Feeder loading is close to its limits.”') },
        { name: 'Document summary', code: 'content="text"', text: 'A plain summary of what a source decided.', render: () => card({ title: 'Reliability risk review', content: 'text', onOpen: noop, badge: 'Focused risk reduction' }, 'Prioritise the feeder sections with the highest failure risk.') },
        { name: 'Person', code: 'type="user"', text: 'What a person said, with their avatar and name.', render: () => card({ type: 'user', user: { name: 'L. Moreno', initials: 'LM', type: 'blue' } }, '“Deferring three years crosses our risk tolerance in about 14 months.”') },
        { name: 'With date', code: 'date="Mar 4, 2026"', text: 'When the source is from, at the end of the head row.', render: () => card({ title: 'Outage log', icon: null, date: 'Mar 4, 2026' }, '4 sustained outages in 90 days, against about 1 a quarter before.') },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'A skeleton while Cooper gathers the source.', render: () => card({ loading: true }) },
      ],
    },
  };
})();
