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
      render: () => card({ title: 'Q3 budget review.pdf', onOpen: noop, badge: 'Costs trending up' },
        '“Three projects are forecast to run over budget this year.”'),
      code: '<IFS.SourceCard title="Q3 budget review.pdf" onOpen={…} badge="Costs trending up">“Three projects are forecast to run over budget…”</IFS.SourceCard>',
    },
    rows: {
      variants: [
        { name: 'Document quote', code: 'type="file" content="quote"', text: 'A line quoted from a document; the title opens it. The default.', render: () => card({ title: 'Project charter.docx', onOpen: noop, badge: 'Scope agreed' }, '“The scope covers 40 vans over two years.”') },
        { name: 'Document summary', code: 'content="text"', text: 'A plain summary of what a source decided.', render: () => card({ title: 'Cost estimate.xlsx', content: 'text', onOpen: noop, badge: 'Cost focus' }, 'Prioritise the projects with the highest cost overrun.') },
        { name: 'Person', code: 'type="user"', text: 'What a person said, with their avatar and name.', render: () => card({ type: 'user', user: { name: 'Riley Davis', initials: 'RD', type: 'blue' } }, '“Deferring a year pushes costs up about 6%.”') },
        { name: 'With date', code: 'date="Mar 4, 2026"', text: 'When the source is from, at the end of the head row.', render: () => card({ title: 'Change log', icon: null, date: 'Mar 4, 2026' }, '4 scope changes in 90 days, against about 1 a quarter before.') },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'A skeleton while Cooper gathers the source.', render: () => card({ loading: true }) },
      ],
    },
  };
})();
