/* Tabs page spec (Dec 11). Peer views of one page, or the filter of a list (tabs with counts). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const STATUS = [{ value: 'all', label: 'All', count: 42 }, { value: 'draft', label: 'Draft', count: 12 }, { value: 'review', label: 'In review', count: 8 }];
  const VIEWS = [{ value: 'overview', label: 'Overview' }, { value: 'details', label: 'Details' }, { value: 'history', label: 'History' }];
  const one = (p, label) => h('div', { role: 'tablist', 'aria-label': 'Status' }, h(I.Tab, Object.assign({ count: 12 }, p), label || 'Open'));
  return {
    name: 'Tabs',
    try: {
      render: () => wrap(h(I.Tabs, { 'aria-label': 'Status', defaultValue: 'all', items: [...STATUS, { value: 'approved', label: 'Approved', count: 22 }] })),
      code: '<IFS.Tabs aria-label="Status" defaultValue="all" items={[{ value: "all", label: "All", count: 42 }, …]} />',
    },
    rows: {
      variants: [
        { name: 'Views', code: 'items (no count)', text: 'Peer views of one page.', render: () => wrap(h(I.Tabs, { 'aria-label': 'View', defaultValue: 'overview', items: VIEWS })) },
        { name: 'With counts', code: 'count', text: 'Each tab says how many items it holds; for filtering a list.', render: () => wrap(h(I.Tabs, { 'aria-label': 'Status', defaultValue: 'all', items: STATUS.slice(0, 2) })) },
        { name: 'More', code: 'moreLabel', text: 'Tabs that do not fit go into “More”, which opens a menu.', render: () => wrap(h(I.Tabs, { 'aria-label': 'Libraries', defaultValue: 'inv', items: [{ value: 'inv', label: 'Investments', count: 21 }, { value: 'assets', label: 'Assets', count: 12 }, { value: 'plans', label: 'Plans', count: 6 }, { value: 'risks', label: 'Risks', count: 5 }] })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, in page headers and above tables.', render: () => wrap(h(I.Tabs, { 'aria-label': 'View', defaultValue: 'overview', items: VIEWS.slice(0, 2) })) },
        { name: 'L', code: 'size="l"', text: 'Larger tabs for the main views of a stage, such as Idea pad and Investments.', render: () => wrap(h(I.Tabs, { size: 'l', 'aria-label': 'View', defaultValue: 'overview', items: VIEWS.slice(0, 2) })) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'Not selected.', render: () => one({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => one({ state: 'hover' }) },
        { name: 'Selected', code: 'selected', text: 'The view on screen: the line under the label.', render: () => one({ selected: true }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => one({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not open to pick.', render: () => one({ disabled: true, count: 0 }, 'Archived') },
      ],
    },
    parts: {
      Tab: { code: '<IFS.Tab selected count={12}>Open</IFS.Tab>', text: 'One tab; Tabs draws them from items.', render: () => one({ selected: true }) },
      TabPanel: {
        code: '<IFS.TabPanel tabsId="status" value="open">…</IFS.TabPanel>',
        text: 'The content under a tab, linked to it for screen readers.',
        render: () => h('div', { style: { inlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } },
          h(I.Tabs, { id: 'tabpanel-demo', 'aria-label': 'Status', defaultValue: 'open', items: [{ value: 'open', label: 'Open', count: 3 }, { value: 'closed', label: 'Closed', count: 9 }] }),
          h(I.TabPanel, { tabsId: 'tabpanel-demo', value: 'open' }, h('p', { className: 't-body-m-regular' }, 'Three open risks need an owner.'))),
      },
    },
  };
})();
