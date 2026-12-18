/* Counter page spec (Dec 11; page checklist Dec 17 night): Try it with every switch, named rows, pinned anatomy, pairs.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...k) => h('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-100)', font: 'var(--font-label-m-medium)', color: 'var(--color-text)' } }, ...k);
  return {
    name: 'Counter',
    playground: {
      controls: [
        { prop: 'size', label: 'Size', kind: 'segmented', default: 's', options: [{ value: 's', label: 'S' }, { value: 'm', label: 'M' }] },
        { prop: 'big', label: 'Over 999', kind: 'switch', default: false },
        { prop: 'exact', label: 'Exact', kind: 'switch', default: false },
        { prop: 'indicator', label: 'Dot', kind: 'switch', default: false },
      ],
      render: p => h(I.Counter, { size: p.size, exact: p.exact, indicator: p.indicator }, p.big ? 1548 : 12),
      code: p => `<IFS.Counter${p.size !== 's' ? ` size="${p.size}"` : ''}${p.exact ? ' exact' : ''}${p.indicator ? ' indicator' : ''}>{${p.big ? 1548 : 12}}</IFS.Counter>`,
    },
    rows: {
      variants: [
        { name: 'Number', code: 'children', text: 'How many items there are. Exact up to 999.', render: () => h(I.Counter, null, 12) },
        { name: 'With dot', code: 'indicator', text: 'Something new among them; the dot is also said in words.', render: () => h(I.Counter, { indicator: true }, 3) },
        { name: 'Compact', code: '{1548}', text: 'From 1,000 it shortens to 1.5K; the exact number stays in its name and tooltip.', render: () => h(I.Counter, null, 1548) },
        { name: 'Exact', code: 'exact', text: 'Shows the full number where it must be read exactly.', render: () => h(I.Counter, { exact: true }, 1548) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'In tabs, chips and S controls. The default.', render: () => h(I.Counter, { size: 's' }, 128) },
        { name: 'M', code: 'size="m"', text: 'Next to M text and headings.', render: () => h(I.Counter, { size: 'm' }, 128) },
      ],
    },
    anatomy: {
      render: () => h(I.Counter, { size: 'm', indicator: true }, 128),
      parts: [
        { selector: '.ifs-counter', at: 'start', below: true },
        { selector: '.ifs-counter', at: 'start' },
        { selector: '.ifs-counter > .ifs-status-indicator' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Shorten from 1,000', why: '1.5K fits and reads fast; the exact number is in its name and tooltip.', render: () => h(I.Counter, { size: 'm' }, 1548) },
      { kind: 'dont', cap: '“99+”', why: '99 is too low a limit; people can’t tell 100 from 10,000.', render: () => h(I.Counter, { size: 'm' }, '99+') },
      { kind: 'do', cap: 'Next to the label it counts', why: 'The label says what is counted.', render: () => row('Open approvals', h(I.Counter, null, 12)) },
      { kind: 'dont', cap: 'A number on its own', why: 'A bare number doesn’t say what it counts.', render: () => row(h(I.Counter, null, 12)) },
    ],
  };
})();
