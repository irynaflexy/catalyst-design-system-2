/* VersionCard page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const ITEMS = [{ name: 'FY2026 budget, version 2', meta: 'Alex Kim · No date set' }];
  const card = extra => wrap(h(I.Card, Object.assign({ kind: 'version', items: ITEMS }, extra)));
  return {
    name: 'VersionCard',
    try: {
      render: () => card({}),
      code: '<IFS.Card kind="version" items={[{ name: "FY2026 budget, version 2", meta: "Alex Kim · No date set" }]} />',
    },
    rows: {
      states: [
        { name: 'Rest', text: 'A version ready to publish or schedule.', render: () => card({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer, when the card opens the version.', render: () => card({ state: 'hover', onClick: () => {} }) },
        { name: 'Loading', code: 'loading', text: 'The version is still loading.', render: () => card({ loading: true }) },
      ],
    },
  };
})();
