/* Drawer page spec (Dec 11). A side sheet over the page. Shown open and in place (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  return {
    rowsWide: true,
    name: 'Drawer',
    try: {
      render: () => h(I.Drawer, { inline: true, height: 360, title: 'Investment details', subtitle: 'Substation upgrade' }, body('Replaces two transformers at the north yard. Cost estimate $4.2M, in review.')),
      code: '<IFS.Drawer title="Investment details" subtitle="Substation upgrade">…</IFS.Drawer>',
    },
    rows: {
      variants: [
        { name: 'Folded', code: 'expanded={false}', text: 'Only the header shows; the fold button opens it again.', render: () => h(I.Drawer, { inline: true, title: 'Investment details', defaultExpanded: false }) },
        { name: 'With tabs', code: 'tabs={…}', text: 'Tabs under the header switch the drawer’s views.', render: () => h(I.Drawer, { inline: true, height: 200, title: 'Details', tabs: h(I.Tabs, { 'aria-label': 'View', defaultValue: 'summary', items: [{ value: 'summary', label: 'Summary' }, { value: 'costs', label: 'Costs' }] }) }) },
        { name: 'Blocking', code: 'dismissible={false}', text: 'No ✕ and no fold, for a task that must finish first.', render: () => h(I.Drawer, { inline: true, height: 160, title: 'Finish the import', dismissible: false }, body('Importing 120 assets.')) },
      ],
      sizes: [
        { name: 'Small', code: 'size="small"', text: 'The default, the panel width (380 px).', render: () => h(I.Drawer, { inline: true, height: 180, title: 'Investment details', size: 'small' }, body('Replaces two transformers at the north yard.')) },
        { name: 'Large', code: 'size="large"', text: 'The large panel width (600 px), for wider content; the second header button switches it.', render: () => h(I.Drawer, { inline: true, height: 180, title: 'Investment details', size: 'large' }, body('Replaces two transformers at the north yard. Cost estimate $4.2M, in review.')) },
      ],
    },
  };
})();
