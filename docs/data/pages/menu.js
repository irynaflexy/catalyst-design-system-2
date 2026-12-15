/* Menu page spec (Dec 11). The one list of commands and choices. Shown open and in place (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ACTIONS = [{ label: 'Rename', icon: 'system-edit-rename' }, { label: 'Download', icon: 'system-download' }, { label: 'Delete', icon: 'system-trash-delete', destructive: true }];
  const menu = (items, p) => h(I.Menu, Object.assign({ inline: true, label: 'Actions', items }, p));
  const one = p => menu([Object.assign({ label: 'Rename', icon: 'system-edit-rename' }, p)]);
  return {
    rowsWide: true,
    name: 'Menu',
    try: {
      render: () => menu([{ label: 'Rename', icon: 'system-edit-rename' }, { label: 'Compare', icon: 'compare' }, { label: 'Download', icon: 'system-download' }, { label: 'Delete', icon: 'system-trash-delete', destructive: true }], { label: 'Investment actions' }),
      code: '<IFS.Menu trigger={…} items={[{ label: "Rename", icon: "system-edit-rename" }, …, { label: "Delete", icon: "system-trash-delete", destructive: true }]} />',
    },
    rows: {
      variants: [
        { name: 'Actions', code: 'items', text: 'Commands, each with an icon; a destructive one goes last.', render: () => menu(ACTIONS) },
        { name: 'With descriptions', code: 'description', text: 'A second line says what each choice does.', render: () => menu([{ label: 'Approve', description: 'Moves it to the next stage' }, { label: 'Approve with note', description: 'Adds a note for the next approver' }], { label: 'Approve' }) },
        { name: 'Groups', code: "{ title: '…' }", text: 'Group titles, with a divider before each new group.', render: () => menu([{ title: 'Portfolio' }, { label: 'Investments' }, { label: 'Scenarios' }, { title: 'Assets' }, { label: 'Risk register' }], { label: 'Go to' }) },
        { name: 'Shortcuts', code: 'shortcut', text: 'The keyboard shortcut at the end of the row.', render: () => menu([{ label: 'Copy', shortcut: '⌘C' }, { label: 'Paste', shortcut: '⌘V' }], { label: 'Edit' }) },
        { name: 'Submenu', code: 'items: […]', text: 'A row that opens a second list.', render: () => menu([{ label: 'Resize', icon: 'arrow-diagonal-expand', items: [{ label: 'Small' }, { label: 'Large' }] }, { label: 'Remove', icon: 'system-trash-delete', danger: true }], { label: 'Widget actions' }) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'Ready to pick.', render: () => one({}) },
        { name: 'Hover', code: "state: 'hover'", text: 'Under the pointer or the arrow keys.', render: () => one({ state: 'hover' }) },
        { name: 'Selected', code: 'selected', text: 'The current choice: a check at the end.', render: () => one({ selected: true }) },
        { name: 'Disabled', code: 'disabled reason', text: 'Not available; a tooltip says why.', render: () => one({ disabled: true, reason: 'Only owners can rename' }) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'The default (200 px), for action menus.', render: () => menu(ACTIONS) },
        { name: 'L', code: 'size="l"', text: 'The popover width (320 px), for items with descriptions.', render: () => menu([{ label: 'Approve', description: 'Moves it to the next stage' }, { label: 'Approve with note', description: 'Adds a note for the next approver' }], { size: 'l', label: 'Approve' }) },
      ],
    },
  };
})();
