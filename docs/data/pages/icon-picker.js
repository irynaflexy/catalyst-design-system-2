/* IconPicker page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   IconPicker has no size prop. One icon is always picked, so each state row shows two icons. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem' } }, node);
  const PAIR = ['system-book', 'chat-folder'];
  const pair = p => h(I.IconPicker, Object.assign({ bare: true, columns: 2, icons: PAIR, defaultValue: 'chat-folder', label: 'Folder icon' }, p));
  return {
    name: 'IconPicker',
    try: {
      render: () => wrap(h(I.IconPicker, { label: 'Folder icon', defaultValue: 'chat-folder' })),
      code: '<IFS.IconPicker label="Folder icon" defaultValue="chat-folder" />',
    },
    rows: {
      variants: [
        { name: 'Fills the width', code: 'columns (unset)', text: 'As many columns as fit its container. The default.', render: () => wrap(h(I.IconPicker, { label: 'Folder icon', defaultValue: 'system-briefcase' })) },
        { name: 'Fixed columns', code: 'columns={3}', text: 'A set number of columns, whatever the width.', render: () => h(I.IconPicker, { label: 'Folder icon', columns: 3, icons: ['chat-folder', 'system-book', 'system-briefcase', 'system-building', 'system-calendar-date', 'system-bulb'], defaultValue: 'system-briefcase' }) },
        { name: 'Bare', code: 'bare', text: 'No padding of its own, inside a Popover that already has it.', render: () => h(I.IconPicker, { label: 'Folder icon', bare: true, columns: 4, defaultValue: 'chat-folder' }) },
        { name: 'Own icon set', code: "icons={['asset-type-substation', …]}", text: 'Only the icons the screen offers.', render: () => h(I.IconPicker, { label: 'Project icon', defaultValue: 'asset-type-substation', icons: ['asset-type-substation', 'asset-type-transformer', 'asset-type-pole', 'asset-type-cable', 'asset-type-tower'] }) },
      ],
      states: [
        { name: 'Rest', text: 'An icon that can be picked (the book).', render: () => pair({}) },
        { name: 'Hover', code: "itemState={{ 'system-book': 'hover' }}", text: 'The cell under the pointer (the book).', render: () => pair({ itemState: { 'system-book': 'hover' } }) },
        { name: 'Selected', code: 'value', text: 'The picked icon (the folder); there is always one.', render: () => pair({}) },
        { name: 'Focus', code: "itemState={{ 'system-book': 'focus' }}", text: 'Keyboard focus shows the ring; arrows move it (the book).', render: () => pair({ itemState: { 'system-book': 'focus' } }) },
        { name: 'Disabled', code: 'disabled', text: 'The whole picker, or one icon with { disabled: true }.', render: () => pair({ disabled: true }) },
      ],
    },
    dd: [
      { kind: 'do', cap: 'An icon for something people create', why: 'Such as a folder; the icon helps them find it again.', render: () => h(I.IconPicker, { label: 'Folder icon', bare: true, columns: 4, icons: ['chat-folder', 'system-book', 'system-briefcase', 'system-building'], defaultValue: 'chat-folder' }) },
      { kind: 'dont', cap: 'Icons to pick a status or type', why: 'A status or type is a value: use a Select.', render: () => h(I.IconPicker, { label: 'Status', bare: true, columns: 4, icons: ['status-success-filled', 'status-warning-filled', 'status-error-filled', 'status-info-filled'], defaultValue: 'status-success-filled' }) },
    ],
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h(I.IconPicker, { label: 'Folder icon', columns: 4, icons: ['chat-folder', 'system-book', 'system-briefcase', 'system-building'], defaultValue: 'system-book' }),
      parts: [
        { selector: '.ifs-icon-picker__item:nth-child(1)' },
        { selector: '.ifs-icon-picker__item:nth-child(2)' },
      ],
    },
  };
})();
