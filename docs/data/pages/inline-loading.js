/* InlineLoading page spec (Dec 11; page checklist Dec 17 night): one real example in Try it, pinned anatomy, pairs.
   One look and one size: the text is the only thing that changes. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // A short list frame for the pairs (plain rows; only the loader is the kit)
  const frame = (...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', inlineSize: '16rem', blockSize: '9rem', padding: 'var(--space-200)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-raised)' } }, ...kids);
  const line = t => h('div', { key: t, style: { paddingBlock: 'var(--space-150)', font: 'var(--font-body-m-regular)', color: 'var(--color-text)', boxShadow: 'inset 0 calc(-1 * var(--border-width-default)) 0 var(--color-border-soft)' } }, t);
  const pad = node => h('div', { style: { paddingBlock: 'var(--space-200)' } }, node);
  return {
    name: 'InlineLoading',
    try: {
      render: () => h(I.InlineLoading, null, 'Loading more projects…'),
      code: '<IFS.InlineLoading>Loading more projects…</IFS.InlineLoading>',
    },
    rows: {},
    anatomy: {
      render: () => h(I.InlineLoading, null, 'Loading more…'),
      parts: [
        { selector: '.ifs-loader' },
        { selector: '.ifs-loading-more > span', at: 'start', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'At the end of a list that is growing', why: 'The rows that loaded stay; the loader shows where more will come (rule 8.23).', render: () => frame(line('Project 1'), line('Project 2'), line('Project 3'), pad(h(I.InlineLoading, null, 'Loading more…'))) },
      { kind: 'dont', cap: 'For a whole region', why: 'A region with nothing yet shows a skeleton or a RegionState, not a small line.', render: () => frame(h('div', { style: { flex: 1, display: 'grid', placeItems: 'center' } }, h(I.InlineLoading, null, 'Loading…'))) },
      { kind: 'do', cap: 'Say what is loading', why: '“Loading more projects…”, with the … character (rule 8.23).', render: () => h(I.InlineLoading, null, 'Loading more projects…') },
      { kind: 'dont', cap: 'A vague wait', why: '“Please wait” doesn’t say what is happening.', render: () => h(I.InlineLoading, null, 'Please wait') },
    ],
  };
})();
