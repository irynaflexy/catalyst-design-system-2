/* FloatingBar page spec (Dec 11; page checklist Dec 17 night). The bar at the top of the map for the current selection. Shown in place (inline).
   Two-column rows: the bar is drawn at 70 % so it fits the picture column (layout geometry, not a token). Neutral content: Category, Item 1. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const small = node => h('div', { style: { zoom: 0.7 } }, node);
  const B = p => h(I.FloatingBar, Object.assign({ inline: true, category: 'Category', item: 'Item 1', secondaryAction: { label: 'Secondary button' }, primaryAction: { label: 'Primary button' }, onClose: noop }, p));
  return {
    name: 'FloatingBar',
    try: {
      wide: true, // Dark above Light: side by side leaves no room for the whole bar
      render: () => B({ item: '3 items selected' }),
      code: '<IFS.FloatingBar category="Category" item="3 items selected" secondaryAction={{ label: "Secondary button" }} primaryAction={{ label: "Primary button" }} onClose={…} />',
    },
    rows: {
      variants: [
        { name: 'One item', code: 'category item', text: 'The type and name of the one thing picked.', render: () => small(B({})) },
        { name: 'Several items', code: 'item="3 items selected"', text: 'A count, and only the actions that work for the whole set.', render: () => small(B({ item: '3 items selected' })) },
        { name: 'With badge', code: 'badge={…}', text: 'A badge next to the item, such as its open issues.', render: () => small(B({ badge: h(I.Indicator, { type: 'red', size: 'xs' }, '3 issues'), secondaryAction: undefined })) },
        { name: 'Without close', code: 'no onClose', text: 'No ✕, when the screen clears the selection itself.', render: () => small(B({ onClose: undefined, secondaryAction: undefined })) },
      ],
      states: [
        { name: 'Open', code: 'open', text: 'Shown while something is selected; ✕ or Esc clears the selection and hides it. Its buttons keep their own states.', render: () => small(B({})) },
      ],
    },
    anatomy: {
      render: () => B({}),
      parts: [
        { selector: '.ifs-floating-bar', below: true, at: 'start' },
        { selector: '.ifs-floating-bar__category', at: 'text' },
        { selector: '.ifs-floating-bar__item', at: 'text', below: true },
        { selector: '.ifs-floating-bar__buttons .ifs-button--secondary' },
        { selector: '.ifs-floating-bar__buttons .ifs-button--primary' },
        { selector: '.ifs-floating-bar__close .ifs-icon-button' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Secondary, then one Primary', why: 'The main action for the selection stands out (rule 14.2).', render: () => small(B({})) },
      { kind: 'dont', cap: 'Two Primary buttons', why: 'Neither reads as the main action.', render: () => small(B({ secondaryAction: undefined, primaryAction: undefined, actions: h('div', { style: { display: 'flex', gap: 'var(--space-200)' } }, h(I.Button, { type: 'primary' }, 'Primary button'), h(I.Button, { type: 'primary' }, 'Primary button')) })) },
    ],
  };
})();
