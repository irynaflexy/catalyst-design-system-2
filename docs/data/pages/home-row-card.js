/* HomeRowCard page spec (Dec 11). One ranked item on the Home list. Try it = the top item (wide). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const metrics = [{ value: '$18.1M', label: 'Budget' }, { value: '24%', label: 'ROI' }];
  const item = { title: 'Fleet renewal · Electric vans', badge: 'At risk', description: 'Vendor quotes came in 18% over the estimate.' };
  const row = p => wrap(h(I.HomeRowCard, Object.assign({ rank: 2, title: 'Data platform · Cloud migration', badge: 'In review', description: 'Licences renew in Q2; the decision is due this month.', metrics: [{ value: '$8.6M', label: 'Budget' }, { value: '31%', label: 'ROI' }], onOpen: noop }, p)));
  return {
    rowsWide: true,
    name: 'HomeRowCard',
    try: {
      wide: true,
      render: () => wrap(h(I.HomeRowCard, Object.assign({ type: 'primary', rank: 1, metrics, onOpen: noop }, item))),
      code: '<IFS.HomeRowCard type="primary" rank={1} title="Fleet renewal · Electric vans" badge="At risk" description="…" metrics={[{ value: "$18.1M", label: "Budget" }, …]} onOpen={…} />',
    },
    rows: {
      variants: [
        { name: 'Secondary', code: 'type="secondary"', text: 'Every item after the first: shorter, metrics in their own columns.', render: () => row({}) },
        { name: 'Live alert', code: 'liveAlert={…}', text: 'A live event on the item, such as a storm warning.', render: () => row({ liveAlert: { type: 'storm', state: 'confirmed', label: 'Storm warning' } }) },
        { name: 'Collaboration', code: 'collaboration={…}', text: 'The avatar of someone working on it now.', render: () => row({ collaboration: { initials: 'AK', type: 'blue', size: 's' } }) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer: the ⋯ menu shows before the open button.', render: () => row({ state: 'hover', menu: [{ label: 'Item 1', icon: 'system-close' }] }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => row({ state: 'focus', menu: [{ label: 'Item 1', icon: 'system-close' }] }) },
        { name: 'Loading', code: 'loading', text: 'A skeleton while the item loads.', render: () => wrap(h(I.HomeRowCard, { rank: 2, loading: true })) },
      ],
    },
  };
})();
