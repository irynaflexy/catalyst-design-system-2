/* Card page spec (Dec 17 night, page checklist). One Card with a kind (content, the default, also ranked; stat; file;
   notification). Every visual is the real kit (IFS.Card). Neutral content: Project / Owner / Status / Budget. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const CONTENT = { title: 'Project 1', description: 'Owner · Status', meta: '$4.2M' };
  const content = p => wrap(h(I.Card, Object.assign({}, CONTENT, p)));
  const STAT = { kind: 'stat', title: 'Budget', value: '$48.2M', description: 'Across 36 projects', trend: '3%', trendTone: 'bad' };
  const stat = p => wrap(h(I.Card, Object.assign({}, STAT, p)));
  const file = p => wrap(h(I.Card, Object.assign({ kind: 'file', name: 'Document 1.pdf', date: 'Updated May 2', onClick: noop, onDownload: noop }, p)));
  const note = p => wrap(h(I.Card, Object.assign({ kind: 'notification', title: 'Project 1 was approved', details: 'Status changed to Approved', meta: 'Project 1 · Plan', time: '2h ago', avatar: { initials: 'AB' }, onClick: noop }, p)));
  // Ranked (owner Dec 18, was the Home row card): rank + badge above the title, numbers under it; row = the thin one-line version.
  const R1 = { rank: 1, badge: 'Stage', title: 'Project 1', description: 'Why it comes first.', metrics: [{ value: '$4.2M', label: 'Budget' }, { value: '24%', label: 'Value' }], iconRight: 'arrow-chevron-right', href: '#project-1' };
  const ranked = p => wrap(h(I.Card, Object.assign({}, R1, p)));
  const rankedRows = () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-100)', inlineSize: '100%' } },
    [2, 3].map(n => h(I.Card, { key: n, row: true, rank: n, badge: 'Stage', title: 'Project ' + n, metrics: [{ value: n === 2 ? '$1.8M' : '$0.9M', label: 'Budget' }], iconRight: 'arrow-chevron-right', href: '#project-' + n })));
  const KINDS = [{ value: 'content', label: 'Content' }, { value: 'stat', label: 'Stat' }, { value: 'file', label: 'File' }, { value: 'notification', label: 'Notification' }];
  const SIZED = { content: true, stat: true };

  return {
    name: 'Card',
    playground: {
      controls: [
        { prop: 'kind', label: 'Kind', kind: 'segmented', default: 'content', options: KINDS },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 'm', options: [{ value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'edge', label: 'Edge', kind: 'switch', default: true },
        { prop: 'loading', label: 'Loading', kind: 'switch', default: false },
      ],
      render: (p, act) => {
        const s = SIZED[p.kind] ? { size: p.size, edge: p.edge } : {};
        const L = { loading: p.loading };
        if (p.kind === 'stat') return stat(Object.assign(s, L));
        if (p.kind === 'file') return file(Object.assign(L, { onClick: () => act('Opened “Document 1.pdf”') }));
        if (p.kind === 'notification') return note(Object.assign(L, { onClick: () => act('Opened the update') }));
        return content(Object.assign(s, L, { onClick: () => act('Opened “Project 1”') }));
      },
      code: p => {
        const a = [];
        if (p.kind !== 'content') a.push(`kind="${p.kind}"`);
        if (SIZED[p.kind] && p.size !== 'm') a.push(`size="${p.size}"`);
        if (SIZED[p.kind] && !p.edge) a.push('edge={false}');
        if (p.loading) a.push('loading');
        const own = { content: 'title="Project 1" description="Owner · Status" meta="$4.2M" onClick={…}', stat: 'title="Budget" value="$48.2M" description="Across 36 projects" trend="3%" trendTone="bad"',
          file: 'name="Document 1.pdf" date="Updated May 2" onClick={…}', notification: 'title="Project 1 was approved" details="…" time="2h ago" onClick={…}' }[p.kind];
        return `<IFS.Card ${a.concat(own).join(' ')} />`;
      },
    },

    rows: {
      variants: [
        { name: 'Content', code: 'kind="content"', text: 'The default: a title, a description and optional parts (see Anatomy).', render: () => content({ onClick: noop }) },
        { name: 'Stat', code: 'kind="stat"', text: 'One key number with its title, description and trend. Read-only.', render: () => stat({}) },
        { name: 'Ranked', code: 'rank={1} badge="Stage" metrics={[{ value, label }, …]}', text: 'An item in a ranked list, such as the Home priorities: its rank and stage above the title, its numbers below. The whole card opens the item.', render: () => ranked({}) },
        { name: 'Ranked, thin row', code: 'row rank={2} badge="Stage" metrics={[…]}', text: 'The one-line version for the items after the first: rank, title, stage and the first number.', render: () => rankedRows() },
        { name: 'File', code: 'kind="file"', text: 'One document: its name and date; download and delete show on hover.', render: () => file({}) },
        { name: 'Notification', code: 'kind="notification"', text: 'One update in the notification tray. It keeps its own look.', render: () => note({}) },
        { name: 'No edge', code: 'edge={false}', text: 'Content and stat cards stacked in a list inside a panel, drawer, popover or tray.', render: () => content({ edge: false, onClick: noop }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default: primary areas, dashboards and full-width lists.', render: () => content({ size: 'm' }) },
        { name: 'S', code: 'size="s"', text: 'Nested in drawers, side panels, popovers and dense lists.', render: () => content({ size: 's' }) },
      ],
      states: [
        { name: 'Rest', text: 'Its fill and edge.', render: () => content({ onClick: noop }) },
        { name: 'Hover', code: 'state="hover"', text: 'Only a clickable card has hover; the edge never shows it.', render: () => content({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => content({ state: 'pressed' }) },
        { name: 'Focus', code: 'state="focus"', text: 'One ring on the edge, keyboard only (rule 7.3).', render: () => content({ state: 'focus' }) },
        { name: 'Selected', code: 'selected', text: 'The picked card, as with a checkbox or radio in it.', render: () => content({ selected: true }) },
        { name: 'Cooper', code: 'cooper', text: 'Cooper suggests this card.', render: () => content({ cooper: true }) },
        { name: 'Dragging', code: 'state="drag"', text: 'While it is moved.', render: () => content({ state: 'drag' }) },
        { name: 'Loading', code: 'loading', text: 'A skeleton in the card’s shape. The only state of a stat card.', render: () => content({ loading: true }) },
      ],
    },

    anatomy: {
      render: () => h('div', { style: { inlineSize: '24rem' } }, h(I.Card, { title: 'Project 1', description: 'Owner · Status', meta: '$4.2M', avatar: { initials: 'AB' },
        iconButton: { icon: 'system-settings', label: 'Settings' } })),
      parts: [
        { selector: '.ifs-content-card', below: true, at: 'start' },
        { selector: '.ifs-content-card .ifs-avatar' },
        { selector: '.ifs-content-card__title-text', at: 'start' },
        { selector: '.ifs-content-card__meta' },
        { selector: '.ifs-content-card__head .ifs-icon-button' },
        { selector: '.ifs-content-card__desc', at: 'start', below: true },
      ],
    },

    dd: [
      { kind: 'do', cap: 'Short info beside the title in meta', why: 'A count, a date or a value of up to four words, at the end of the title row (rule 14.17).',
        render: () => content({ description: 'Owner · Status', meta: '9d left' }) },
      { kind: 'dont', cap: 'Short info packed into the description', why: 'It hides in running text, and the description truncates (rule 14.17).',
        render: () => content({ description: '9d left · Owner · Status', meta: undefined }) },
      { kind: 'do', cap: 'One Primary per card', why: 'Tertiary for the other action, the Primary last (rule 14.2).',
        render: () => content({ meta: undefined, tertiaryAction: { children: 'Delete' }, primaryAction: { children: 'Select' } }) },
      { kind: 'dont', cap: 'Two Primary buttons', why: 'Neither reads as the main action of the card.',
        render: () => content({ meta: undefined, tertiaryAction: { children: 'Delete', type: 'primary' }, primaryAction: { children: 'Select' } }) },
    ],
  };
})();
