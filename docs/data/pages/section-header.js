/* Section header page spec (Dec 11): one example in Try it, named variants and states as rows. Shown on Cooper's glass
   surface, as in the history column. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const glass = node => h('div', { className: 'ifs-cooper-surface', style: { inlineSize: '100%', maxInlineSize: 'var(--layout-region-sidenav)', padding: 'var(--space-200)', borderRadius: 'var(--radius-floating)' } }, node);
  const actions = [{ icon: 'chat-folder-add', label: 'Create folder' }, { icon: 'system-dots-horizont', label: 'More' }];
  return {
    name: 'Section header',
    try: { render: () => glass(h(I.SectionHeader, { heading: 'Folders', count: 3, icon: 'chat-folder', actions })), code: '<IFS.SectionHeader heading="Folders" count={3} icon="chat-folder" actions={[…]} />' },
    rows: {
      variants: [
        { name: 'Heading and count', code: 'heading count', text: 'Names a list in history and counts it.', render: () => glass(h(I.SectionHeader, { heading: 'Chats', count: 12 })) },
        { name: 'With icon', code: 'icon="chat-folder"', text: 'An icon before the heading.', render: () => glass(h(I.SectionHeader, { heading: 'Folders', count: 3, icon: 'chat-folder' })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover" actions={[…]}', text: 'Its actions show under the pointer.', render: () => glass(h(I.SectionHeader, { heading: 'Folders', count: 3, icon: 'chat-folder', state: 'hover', actions })) },
      ],
    },
  };
})();
