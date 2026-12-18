/* Skeleton page spec (Dec 11; page checklist Dec 17 night): Try it with every shape, named rows, pinned anatomy, pairs.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const stat = () => h(I.Card, { kind: 'stat', size: 's', title: 'Budget', value: '$4.2M', trend: '4%' });
  const statSk = () => h(I.Card, { kind: 'stat', size: 's', loading: true });
  const shape = (s, size) => s === 'circle' ? h(I.Skeleton, { shape: 'circle', width: 32, height: 32 })
    : s === 'block' ? wrap(h(I.Skeleton, { shape: 'block', width: '100%', height: 56 }))
    : s === 'field' ? wrap(h(I.Skeleton, { shape: 'field', size }))
    : wrap(h(I.Skeleton, { width: '100%', height: 14 }));
  // A small card frame for the pairs: a real label with its value still loading
  const labelled = (labelNode, valueNode) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-150)', inlineSize: '12rem', padding: 'var(--space-300)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-raised)' } }, labelNode, valueNode);
  const label = t => h('span', { style: { font: 'var(--font-label-m-medium)', color: 'var(--color-text-soft)' } }, t);
  return {
    name: 'Skeleton',
    playground: {
      controls: [
        { prop: 'shape', label: 'Shape', kind: 'segmented', default: 'bar', options: [{ value: 'bar', label: 'Bar' }, { value: 'circle', label: 'Circle' }, { value: 'block', label: 'Block' }, { value: 'field', label: 'Field' }] },
        { prop: 'size', label: 'Field size', kind: 'segmented', default: 'l', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }] },
      ],
      render: p => shape(p.shape, p.size),
      code: p => p.shape === 'circle' ? '<IFS.Skeleton shape="circle" width={32} height={32} />'
        : p.shape === 'block' ? '<IFS.Skeleton shape="block" height={56} />'
        : p.shape === 'field' ? `<IFS.Skeleton shape="field"${p.size === 'm' ? ' size="m"' : ''} />`
        : '<IFS.Skeleton height={14} />',
    },
    rows: {
      variants: [
        { name: 'Bar', code: 'shape="bar"', text: 'A line of text still loading. The default.', render: () => shape('bar') },
        { name: 'Circle', code: 'shape="circle"', text: 'An avatar or icon still loading.', render: () => shape('circle') },
        { name: 'Block', code: 'shape="block"', text: 'A picture, chart or card area still loading.', render: () => shape('block') },
        { name: 'Field', code: 'shape="field"', text: 'A form field still loading: a label bar over a box.', render: () => shape('field', 'l') },
      ],
      sizes: [
        { name: 'L', code: 'shape="field" size="l"', text: 'The height of an L field. The default.', render: () => shape('field', 'l') },
        { name: 'M', code: 'shape="field" size="m"', text: 'The height of an M field.', render: () => shape('field', 'm') },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'The skeleton stands in for the content.', render: () => wrap(h(I.Skeleton, { loading: true, delay: 0, label: 'budget', skeleton: statSk() }, stat())) },
        { name: 'Loaded', code: 'loading={false}', text: 'The content replaces the skeleton.', render: () => wrap(h(I.Skeleton, { loading: false, label: 'budget', skeleton: statSk() }, stat())) },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '12rem', paddingBlock: 'var(--space-800)' } }, h(I.Skeleton, { shape: 'field' })),
      parts: [
        { selector: '.ifs-sk-field__label', at: 'start' },
        { selector: '.ifs-sk-field__box', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Match the layout of the content', why: 'The page doesn’t jump when the content arrives (rule 8.23).', render: () => wrap(statSk()) },
      { kind: 'dont', cap: 'One block for everything', why: 'People can’t tell what is coming, and the layout shifts.', render: () => wrap(h(I.Skeleton, { shape: 'block', width: '100%', height: 72 })) },
      { kind: 'do', cap: 'Show static labels at once', why: 'Only the data that is loading gets a skeleton (rule 7.2).', render: () => labelled(label('Budget'), h(I.Skeleton, { width: '60%', height: 20 })) },
      { kind: 'dont', cap: 'Hide labels the page already knows', why: 'Headers, labels and navigation never wait for data.', render: () => labelled(h(I.Skeleton, { width: '40%', height: 14 }), h(I.Skeleton, { width: '60%', height: 20 })) },
    ],
  };
})();
