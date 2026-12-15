/* Folder item page spec (Dec 11): one list in Try it, named variants and states as rows. Shown on Cooper's glass
   surface, as in the history column. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = (...kids) => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: 'var(--layout-region-sidenav)', padding: 'var(--space-200)', borderRadius: 'var(--radius-floating)' } },
    h('div', { className: 'ifs-history__list' }, ...kids));
  const item = (p, name = 'Board prep') => h(I.FolderItem, Object.assign({ count: 4, onClick: () => {} }, p), name);
  return {
    name: 'Folder item',
    try: {
      render: () => glass(item({ active: true, onMore: () => {} })),
      code: '<IFS.FolderItem count={4} active onClick={…} onMore={…}>Board prep</IFS.FolderItem>',
    },
    rows: {
      variants: [
        { name: 'User folder', code: 'icon="chat-folder"', text: 'A folder someone made. The default icon.', render: () => glass(item({})) },
        { name: 'Smart folder', code: 'icon="system-clock-time"', text: 'Reminders, Recommendations or Trash; Cooper manages these.', render: () => glass(item({ icon: 'system-clock-time', count: 3 }, 'Reminders')) },
        { name: 'Without count', code: 'no count', text: 'A row that is an action, such as Search.', render: () => glass(item({ icon: 'system-search', count: undefined }, 'Search')) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The more button appears.', render: () => glass(item({ state: 'hover', onMore: () => {} })) },
        { name: 'Active', code: 'active', text: 'The folder that is open.', render: () => glass(item({ active: true })) },
        { name: 'Select mode', code: 'selectable', text: 'A checkbox replaces the icon to pick folders.', render: () => glass(item({ selectable: true })) },
        { name: 'Selected', code: 'selectable selected', text: 'Picked in select mode.', render: () => glass(item({ selectable: true, selected: true })) },
        { name: 'Renaming', code: 'renaming', text: 'The name opens for editing.', render: () => glass(item({ renaming: true, onRename: () => {}, onCancelRename: () => {} })) },
      ],
    },
  };
})();
