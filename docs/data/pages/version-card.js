/* VersionCard page spec (Dec 11; Dec 17 checklist pass): Card kind="version", the "Ready to publish" card. One real example in Try it,
   named rows, pinned anatomy, do and don't. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const ITEMS = [{ name: 'Budget 2027, version 2', meta: 'Alex Kim · No date set' }];
  const card = extra => wrap(h(I.Card, Object.assign({ kind: 'version', items: ITEMS }, extra)));
  return {
    name: 'VersionCard',
    try: {
      render: () => card({ onClick: () => {} }),
      code: '<IFS.Card kind="version" items={[{ name: "Budget 2027, version 2", meta: "Alex Kim · No date set" }]} onClick={…} />',
    },
    rows: {
      variants: [
        { name: 'One version', code: 'items={[…1]}', text: 'One version waiting to be published or scheduled.', render: () => card({}) },
        { name: 'Several versions', code: 'items={[…]}', text: 'Each version on its own line, with its dot, name and details.', render: () => card({ items: ITEMS.concat([{ name: 'Schedule 2027, version 4', meta: 'Sam Lee · Jun 1, 2027' }]) }) },
      ],
      states: [
        { name: 'Rest', text: 'A version ready to publish or schedule.', render: () => card({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer, when the card opens the version.', render: () => card({ state: 'hover', onClick: () => {} }) },
        { name: 'Loading', code: 'loading', text: 'The version is still loading.', render: () => card({ loading: true }) },
      ],
    },
    anatomy: {
      render: () => card({}),
      parts: [
        { selector: '.ifs-version-card__label', at: 'text' },
        { selector: '.ifs-version-card__ind .ifs-status-indicator' },
        { selector: '.ifs-version-card__ind > span:last-child', at: 'text' },
        { selector: '.ifs-version-card__meta', at: 'text' },
        { selector: '.ifs-version-card__buttons', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Publish as the one Primary', why: 'Schedule stays Secondary beside it.', render: () => card({}) },
      { kind: 'dont', cap: 'Two Primary buttons', why: 'One Primary for the main action of an area.', render: () => card({ secondaryAction: { children: 'Schedule', type: 'primary' } }) },
    ],
  };
})();
