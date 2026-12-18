/* Drawer page spec (Dec 11). A side sheet, only on the map and the canvas (DRAWER-STD, owner Dec 17; elsewhere a docked Panel). Shown open and in place (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  return {
    rowsWide: true,
    name: 'Drawer',
    try: {
      render: () => h(I.Drawer, { inline: true, height: 360, title: 'Project details', subtitle: 'Fleet renewal' }, body('Replaces 40 delivery vans with electric models. Cost estimate $4.2M, in review.')),
      code: '<IFS.Drawer title="Project details" subtitle="Fleet renewal">…</IFS.Drawer>',
    },
    rows: {
      variants: [
        { name: 'Folded', code: 'expanded={false}', text: 'Only the header shows; the fold button opens it again.', render: () => h(I.Drawer, { inline: true, title: 'Project details', defaultExpanded: false }) },
        { name: 'With tabs', code: 'tabs={…}', text: 'Tabs under the header switch the drawer’s views.', render: () => h(I.Drawer, { inline: true, height: 200, title: 'Details', tabs: h(I.Tabs, { 'aria-label': 'View', defaultValue: 'summary', items: [{ value: 'summary', label: 'Tab 1' }, { value: 'costs', label: 'Tab 2' }] }) }) },
        { name: 'Blocking', code: 'dismissible={false}', text: 'No ✕ and no fold, for a task that must finish first.', render: () => h(I.Drawer, { inline: true, height: 160, title: 'Finish the import', dismissible: false }, body('Importing 120 projects.')) },
      ],
      sizes: [
        { name: 'Small', code: 'size="small"', text: 'The default, the panel width (380 px).', render: () => h(I.Drawer, { inline: true, height: 180, title: 'Project details', size: 'small' }, body('Replaces 40 delivery vans with electric models.')) },
        { name: 'Large', code: 'size="large"', text: 'The large panel width (600 px), for wider content; the second header button switches it.', render: () => h(I.Drawer, { inline: true, height: 180, title: 'Project details', size: 'large' }, body('Replaces 40 delivery vans with electric models. Cost estimate $4.2M, in review.')) },
      ],
    },
  };
})();
