/* Drawer page spec (Dec 11; page checklist Dec 17 night). A side sheet, only on the map and the canvas (DRAWER-STD, owner Dec 17;
   elsewhere a docked Panel). Shown open and in place (inline). Two-column rows: the sizes are drawn at 60 % so the large one fits
   the picture column (layout geometry, not a token). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  const D = (p, kids) => h(I.Drawer, Object.assign({ inline: true, height: 200, title: 'Drawer title' }, p), kids === undefined ? body('Details of Project 1: owner, status and budget.') : kids);
  const small = node => h('div', { style: { zoom: 0.6 } }, node);
  return {
    name: 'Drawer',
    try: {
      render: () => D({ height: 360, subtitle: 'Project 1' }),
      code: '<IFS.Drawer title="Drawer title" subtitle="Project 1">…</IFS.Drawer>',
    },
    rows: {
      variants: [
        { name: 'Actionable', code: 'collapsible', text: 'The default: fold and close, for a task or detail people come back to.', render: () => D({}) },
        { name: 'Informative', code: 'collapsible={false}', text: 'Close only, for details people read.', render: () => D({ collapsible: false }) },
        { name: 'Blocking', code: 'dismissible={false}', text: 'No ✕ and no fold: the screen closes it when the task is done.', render: () => D({ dismissible: false }, body('Importing 120 items.')) },
        { name: 'With tabs', code: 'tabs={…}', text: 'Tabs under the header switch the drawer’s views.', render: () => D({ tabs: h(I.Tabs, { 'aria-label': 'View', defaultValue: 't1', items: [{ value: 't1', label: 'Tab 1' }, { value: 't2', label: 'Tab 2' }] }) }) },
      ],
      sizes: [
        { name: 'Small', code: 'size="small"', text: 'The default, the panel width (--layout-region-panel). Drawn smaller here.', render: () => small(D({ size: 'small' })) },
        { name: 'Large', code: 'size="large"', text: 'The large panel width (--layout-region-panel-l), for wider content; the second header button switches it. Drawn smaller here.', render: () => small(D({ size: 'large' })) },
      ],
      states: [
        { name: 'Open', code: 'expanded', text: 'The header and the content.', render: () => D({}) },
        { name: 'Folded', code: 'expanded={false}', text: 'Only the header shows; the fold button opens it again.', render: () => D({ defaultExpanded: false }) },
      ],
    },
    anatomy: {
      render: () => h(I.Drawer, { inline: true, height: 220, title: 'Drawer title' }, body('Content')),
      parts: [
        { selector: '.ifs-drawer', below: true, at: 'start' },
        { selector: '.ifs-drawer .ifs-surface__title', at: 'start' },
        { selector: '.ifs-surface__actions .ifs-icon-button:nth-child(1)' },
        { selector: '.ifs-surface__actions .ifs-icon-button:nth-child(2)' },
        { selector: '.ifs-surface__actions .ifs-icon-button:nth-child(3)' },
        { selector: '.ifs-drawer__content', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Blocking only while a task must finish', why: 'The screen closes it when the task is done (rule 14.14).', render: () => D({ dismissible: false }, body('Importing 120 items.')) },
      { kind: 'dont', cap: 'Blocking for details people read', why: 'People are stuck with no way to close it. Details are informative: close only.', render: () => D({ dismissible: false }) },
    ],
  };
})();
