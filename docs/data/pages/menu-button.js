/* MenuButton page spec (Dec 10 page format, as Button). A MenuButton is any Button or IconButton passed as a Menu's trigger
   (owner Dec 8); every visual is the real kit (IFS.Menu + IFS.Button / IFS.IconButton). The caret and the open state moved
   here from the Button page (Dec 10). Try it / rows say "Menu button" with Item 1–3 (part names);
   the do/don't pair keeps the real-use "Create ▾" (rule 14.2). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const ITEMS = [{ label: 'Item 1' }, { label: 'Item 2' }, { label: 'Item 3' }];
  const MORE = [{ label: 'Item 1' }, { label: 'Item 2' }, { divider: true }, { label: 'Item 3', danger: true }];
  const caret = 'arrow-caret-down-filled';
  // The Open row shows a trigger open without its list: the attributes Menu sets while open, as the kit gallery draws it.
  const menu = (t, size, text) => h(I.Menu, { label: text || 'Menu button', items: ITEMS, trigger: h(I.Button, { type: t, size: size || 'm', iconRight: caret }, text || 'Menu button') });
  const LBL = t => t.charAt(0).toUpperCase() + t.slice(1);
  const ST = f => row(...['primary', 'secondary', 'tertiary', 'ghost'].map(t => h(React.Fragment, { key: t }, f(t))));
  const TYPES = [{ value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }, { value: 'tertiary', label: 'Tertiary' }, { value: 'ghost', label: 'Ghost' }];

  return {
    name: 'MenuButton',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'secondary', options: TYPES },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 'm', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'icon', label: 'Icon only', kind: 'switch', default: false },
      ],
      render: (p, act) => p.icon
        ? h(I.Menu, { items: MORE, onSelect: it => act(`Picked “${it.label}”`), trigger: h(I.IconButton, { type: p.type === 'secondary' ? 'secondary' : p.type, size: p.size, icon: 'system-dots-horizont', label: 'More actions' }) })
        : h(I.Menu, { label: 'Menu button', items: ITEMS, onSelect: it => act(`Picked “${it.label}”`), trigger: h(I.Button, { type: p.type, size: p.size, iconRight: caret }, 'Menu button') }),
      code: p => p.icon
        ? `<IFS.Menu items={[…]} trigger={<IFS.IconButton type="${p.type}"${p.size !== 's' ? ` size="${p.size}"` : ''} icon="system-dots-horizont" label="More actions" />} />`
        : `<IFS.Menu label="Menu button" items={[…]} trigger={<IFS.Button type="${p.type}"${p.size !== 'm' ? ` size="${p.size}"` : ''} iconRight="${caret}">Menu button</IFS.Button>} />`,
    },

    live: {
      'v-label': () => row(menu('primary'), menu('secondary'), menu('tertiary'), menu('ghost')),
      'v-icon': () => h(I.Menu, { more: 'More actions', items: MORE }),
      's-l': () => menu('secondary', 'l'),
      's-m': () => menu('secondary', 'm'),
      's-s': () => menu('secondary', 's'),
      'wf-menu': () => menu('secondary', 'm'),
    },

    // States (page checklist, Dec 17 night): two-column rows; each row shows every type in that state; Open is one of them
    rows: {
      states: [
        { name: 'Rest', text: 'The look of its type, with the caret at the end.', render: () => ST(t => h(I.Button, { type: t, iconRight: caret, 'aria-haspopup': 'menu', 'aria-expanded': false }, LBL(t))) },
        { name: 'Hover', code: 'state="hover"', text: 'The hover of its type (rule 7.1).', render: () => ST(t => h(I.Button, { type: t, iconRight: caret, state: 'hover' }, LBL(t))) },
        { name: 'Focus', code: 'state="focus"', text: 'One 2 px ring on the edge, keyboard only (rule 7.3).', render: () => ST(t => h(I.Button, { type: t, iconRight: caret, state: 'focus' }, LBL(t))) },
        { name: 'Open', code: 'aria-expanded', text: 'While its menu shows: one step above hover (--color-background-button-secondary-open, --color-state-control-open for Tertiary and Ghost, --color-background-button-primary-open). The label keeps its rest colour; the caret turns up (200 ms, none with reduced motion).', render: () => ST(t => h(I.Button, { type: t, iconRight: caret, 'aria-haspopup': 'menu', 'aria-expanded': true, state: 'pressed' }, LBL(t))) },
        { name: 'Disabled', code: 'disabled disabledReason', text: 'Only with a reason in a tooltip (rule 9.10).', render: () => ST(t => h(I.Button, { type: t, iconRight: caret, disabled: true, disabledReason: 'Tooltip text' }, LBL(t))) },
      ],
    },

    anatomy: {
      render: () => h(I.Button, { type: 'secondary', size: 'm', iconRight: caret, tabIndex: -1, 'aria-hidden': true }, 'Menu button'),
      parts: [
        { selector: '.ifs-button', below: true, at: 'start' },
        { selector: '.ifs-button__label' },
        { selector: '.ifs-button__caret' },
      ],
    },

    dd: [
      { kind: 'do', cap: 'One “Create ▾” for several things to create', why: 'The page header keeps one action; the menu lists what it can create (rule 14.2).',
        render: () => row(menu('secondary', 'm', 'Create')) },
      { kind: 'dont', cap: 'A row of Create buttons', why: 'Each one competes for attention, and the header runs out of room (rule 14.2).',
        render: () => row(h(I.Button, { type: 'secondary' }, 'Create item 1'), h(I.Button, { type: 'secondary' }, 'Create item 2'), h(I.Button, { type: 'secondary' }, 'Create item 3')) },
    ],
  };
})();
