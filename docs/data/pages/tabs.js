/* Tabs page spec (Dec 11; checklist pass Dec 17 night: pinned anatomy, do and don't). Peer views of one page, or the filter of a list (tabs with counts). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const STATUS = [{ value: 'all', label: 'Tab 1', count: 42 }, { value: 'draft', label: 'Tab 2', count: 12 }, { value: 'review', label: 'Tab 3', count: 8 }];
  const VIEWS = [{ value: 'overview', label: 'Tab 1' }, { value: 'details', label: 'Tab 2' }, { value: 'history', label: 'Tab 3' }];
  const one = (p, label) => h('div', { role: 'tablist', 'aria-label': 'Status' }, h(I.Tab, Object.assign({ count: 12 }, p), label || 'Tab 1'));
  return {
    name: 'Tabs',
    try: {
      render: () => wrap(h(I.Tabs, { 'aria-label': 'Status', defaultValue: 'all', items: [...STATUS, { value: 'approved', label: 'Tab 4', count: 22 }] })),
      code: '<IFS.Tabs aria-label="Status" defaultValue="all" items={[{ value: "all", label: "Tab 1", count: 42 }, …]} />',
    },
    rows: {
      variants: [
        { name: 'Views', code: 'items (no count)', text: 'Peer views of one page.', render: () => wrap(h(I.Tabs, { 'aria-label': 'View', defaultValue: 'overview', items: VIEWS })) },
        { name: 'With counts', code: 'count', text: 'Each tab says how many items it holds; for filtering a list.', render: () => wrap(h(I.Tabs, { 'aria-label': 'Status', defaultValue: 'all', items: STATUS.slice(0, 2) })) },
        { name: 'More', code: 'moreLabel', text: 'Tabs that do not fit go into “More”, which opens a menu.', render: () => wrap(h(I.Tabs, { 'aria-label': 'Tabs', defaultValue: 'tab-1', items: [{ value: 'tab-1', label: 'Tab 1', count: 21 }, { value: 'tab-2', label: 'Tab 2', count: 12 }, { value: 'tab-3', label: 'Tab 3', count: 6 }, { value: 'tab-4', label: 'Tab 4', count: 5 }] })) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, in page headers and above tables.', render: () => wrap(h(I.Tabs, { 'aria-label': 'View', defaultValue: 'overview', items: VIEWS.slice(0, 2) })) },
        { name: 'L', code: 'size="l"', text: 'Larger tabs for the main views of a page or area.', render: () => wrap(h(I.Tabs, { size: 'l', 'aria-label': 'View', defaultValue: 'overview', items: VIEWS.slice(0, 2) })) },
      ],
      states: [
        { name: 'Rest', code: '', text: 'Not selected.', render: () => one({}) },
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer.', render: () => one({ state: 'hover' }) },
        { name: 'Selected', code: 'selected', text: 'The view on screen: the line under the label.', render: () => one({ selected: true }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => one({ state: 'focus' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not open to pick. Rare: an empty tab stays enabled and shows 0.', render: () => one({ disabled: true }, 'Tab 1') },
      ],
    },
    anatomy: {
      render: () => h('div', { style: { inlineSize: '22rem', display: 'flex', flexDirection: 'column', gap: 'var(--space-1000)' } },
        h(I.Tabs, { id: 'anat-tabs', 'aria-label': 'Status', defaultValue: 't1', items: [{ value: 't1', label: 'Tab 1', count: 42 }, { value: 't2', label: 'Tab 2', count: 12 }, { value: 't3', label: 'Tab 3', count: 8 }, { value: 't4', label: 'Tab 4', count: 5 }, { value: 't5', label: 'Tab 5', count: 3 }] }),
        h(I.TabPanel, { tabsId: 'anat-tabs', value: 't1' }, h('p', { className: 't-body-m-regular' }, 'Content of Tab 1'))),
      parts: [
        { selector: '.ifs-tab[aria-selected="true"]', at: 'start' },
        { selector: '.ifs-tab[aria-selected="true"] .ifs-tab__counter' },
        { selector: '.ifs-tab[aria-selected="true"]', below: true },
        { selector: '.ifs-tab[aria-selected="false"]' },
        { selector: '.ifs-tabs__more' },
        { selector: '.ifs-tab-panel', below: true, at: 'start' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Peer views of one page', why: 'Each tab shows the same page another way.', render: () => wrap(h(I.Tabs, { 'aria-label': 'View', defaultValue: 'a', items: [{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Details' }, { value: 'c', label: 'History' }] })) },
      { kind: 'dont', cap: 'Steps of a flow', why: 'Steps are a StageProgress; tabs never stand for steps.', render: () => wrap(h(I.Tabs, { 'aria-label': 'Steps', defaultValue: 'a', items: [{ value: 'a', label: '1. Details' }, { value: 'b', label: '2. Costs' }, { value: 'c', label: '3. Review' }] })) },
      { kind: 'do', cap: 'An empty tab shows 0', why: 'It stays enabled and says it holds nothing (rule 14.6).', render: () => wrap(h(I.Tabs, { 'aria-label': 'Status', defaultValue: 'a', items: [{ value: 'a', label: 'Tab 1', count: 12 }, { value: 'b', label: 'Tab 2', count: 0 }] })) },
      { kind: 'dont', cap: 'Disable an empty tab', why: 'A disabled tab hides why it can’t open.', render: () => wrap(h(I.Tabs, { 'aria-label': 'Status', defaultValue: 'a', items: [{ value: 'a', label: 'Tab 1', count: 12 }, { value: 'b', label: 'Tab 2', count: 0, disabled: true }] })) },
    ],
  };
})();
