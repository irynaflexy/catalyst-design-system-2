/* Menu page spec (Dec 11; page checklist Dec 17 night). The one list of commands and choices. Shown open and in place (inline).
   Two-column rows (owner Dec 17): a menu is 200 or 320 wide and fits the picture column. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ACTIONS = [{ label: 'Item 1', icon: 'system-edit-rename' }, { label: 'Item 2', icon: 'system-download' }, { label: 'Item 3', icon: 'system-trash-delete', destructive: true }];
  const menu = (items, p) => h(I.Menu, Object.assign({ inline: true, label: 'Menu', items }, p));
  const one = p => menu([Object.assign({ label: 'Item 1', icon: 'system-edit-rename' }, p)]);
  return {
    name: 'Menu',
    try: {
      render: () => menu([{ label: 'Item 1', icon: 'system-edit-rename' }, { label: 'Item 2', icon: 'compare' }, { label: 'Item 3', icon: 'system-download' }, { label: 'Item 4', icon: 'system-trash-delete', destructive: true }], { label: 'Menu' }),
      code: '<IFS.Menu trigger={…} items={[{ label: "Item 1", icon: "system-edit-rename" }, …, { label: "Item 4", icon: "system-trash-delete", destructive: true }]} />',
    },
    anatomy: {
      render: () => menu([{ label: 'Item 1', icon: 'system-download', shortcut: '⌘D' }, { divider: true }, { label: 'Item 2', icon: 'system-trash-delete', destructive: true }, { label: 'Item 3', description: 'Description', selected: true }], { size: 'l' }),
      parts: [
        { selector: '.ifs-menu__panel', below: true, at: 'start' },
        { selector: '.ifs-menu__item .ifs-menu__icon' },
        { selector: '.ifs-menu__item .ifs-menu__label', at: 'start' },
        { selector: '.ifs-menu__shortcut' },
        { selector: '.ifs-menu__description', below: true, at: 'start' },
        { selector: '.ifs-menu__check', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A destructive item last, after a divider', why: 'People don’t hit it by mistake on the way to another item (rule 14.9).',
        render: () => menu([{ label: 'Item 1', icon: 'system-edit-rename' }, { label: 'Item 2', icon: 'system-download' }, { divider: true }, { label: 'Delete', icon: 'system-trash-delete', danger: true }]) },
      { kind: 'dont', cap: 'A destructive item among the others', why: 'It sits where people expect a safe action.',
        render: () => menu([{ label: 'Item 1', icon: 'system-edit-rename' }, { label: 'Delete', icon: 'system-trash-delete', danger: true }, { label: 'Item 2', icon: 'system-download' }, { label: 'Item 3', icon: 'compare' }]) },
    ],
    rows: {
      variants: [
        { name: 'Actions', code: 'items', text: 'Commands, each with an icon; a destructive one goes last.', render: () => menu(ACTIONS) },
        { name: 'With descriptions', code: 'description', text: 'A second line says what each choice does.', render: () => menu([{ label: 'Item 1', description: 'Description' }, { label: 'Item 2', description: 'Description' }], { label: 'Menu' }) },
        { name: 'Groups', code: "{ title: '…' }", text: 'Group titles, with a divider before each new group.', render: () => menu([{ title: 'Group 1' }, { label: 'Page 1' }, { label: 'Page 2' }, { title: 'Group 2' }, { label: 'Page 3' }], { label: 'Menu' }) },
        { name: 'Shortcuts', code: 'shortcut', text: 'The keyboard shortcut at the end of the row.', render: () => menu([{ label: 'Item 1', shortcut: '⌘C' }, { label: 'Item 2', shortcut: '⌘V' }], { label: 'Menu' }) },
        { name: 'Submenu', code: 'items: […]', text: 'A row that opens a second list.', render: () => menu([{ label: 'Item 1', icon: 'arrow-diagonal-expand', items: [{ label: 'Subitem 1' }, { label: 'Subitem 2' }] }, { label: 'Item 2', icon: 'system-trash-delete', danger: true }], { label: 'Menu' }) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'Ready to pick.', render: () => one({}) },
        { name: 'Hover', code: "state: 'hover'", text: 'Under the pointer or the arrow keys.', render: () => one({ state: 'hover' }) },
        { name: 'Selected', code: 'selected', text: 'The current choice: a check at the end.', render: () => one({ selected: true }) },
        { name: 'Disabled', code: 'disabled reason', text: 'Not available; a tooltip says why.', render: () => one({ disabled: true, reason: 'Tooltip text' }) },
      ],
      sizes: [
        { name: 'S', code: 'size="s"', text: 'The default (200 px), for action menus.', render: () => menu(ACTIONS) },
        { name: 'L', code: 'size="l"', text: 'The popover width (320 px), for items with descriptions.', render: () => menu([{ label: 'Item 1', description: 'Description' }, { label: 'Item 2', description: 'Description' }], { size: 'l', label: 'Menu' }) },
      ],
    },
  };
})();
