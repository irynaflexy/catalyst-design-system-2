/* Skeleton page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '18rem' } }, node);
  const stat = () => h(I.Card, { kind: 'stat', size: 's', title: 'Total capex', value: '$4.2M', trend: '4%' });
  return {
    name: 'Skeleton',
    try: {
      render: () => wrap(h(I.Skeleton, { loading: true, delay: 0, label: 'budget', skeleton: h(I.Card, { kind: 'stat', size: 's', loading: true }) }, stat())),
      code: '<IFS.Skeleton loading label="budget" skeleton={<IFS.Card kind="stat" size="s" loading />}><IFS.Card kind="stat" size="s" title="Total capex" value="$4.2M" trend="4%" /></IFS.Skeleton>',
    },
    rows: {
      variants: [
        { name: 'Bar', code: 'shape="bar"', text: 'A line of text still loading. The default.', render: () => wrap(h(I.Skeleton, { width: '100%', height: 14 })) },
        { name: 'Circle', code: 'shape="circle"', text: 'An avatar or icon still loading.', render: () => h(I.Skeleton, { shape: 'circle', width: 32, height: 32 }) },
        { name: 'Block', code: 'shape="block"', text: 'A picture, chart or card area still loading.', render: () => wrap(h(I.Skeleton, { shape: 'block', width: '100%', height: 56 })) },
        { name: 'Field', code: 'shape="field"', text: 'A form field still loading: a label bar over a box.', render: () => wrap(h(I.Skeleton, { shape: 'field' })) },
      ],
      sizes: [
        { name: 'L', code: 'shape="field" size="l"', text: 'The height of an L field. The default.', render: () => wrap(h(I.Skeleton, { shape: 'field', size: 'l' })) },
        { name: 'M', code: 'shape="field" size="m"', text: 'The height of an M field.', render: () => wrap(h(I.Skeleton, { shape: 'field', size: 'm' })) },
      ],
      states: [
        { name: 'Loading', code: 'loading', text: 'The skeleton stands in for the content.', render: () => wrap(h(I.Skeleton, { loading: true, delay: 0, label: 'budget', skeleton: h(I.Card, { kind: 'stat', size: 's', loading: true }) }, stat())) },
        { name: 'Loaded', code: 'loading={false}', text: 'The content replaces the skeleton.', render: () => wrap(h(I.Skeleton, { loading: false, label: 'budget', skeleton: h(I.Card, { kind: 'stat', size: 's', loading: true }) }, stat())) },
      ],
    },
  };
})();
