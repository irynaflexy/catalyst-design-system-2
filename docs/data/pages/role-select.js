/* RoleSelect page spec (Dec 11): a collaborator's access: Editor or Viewer, and Remove. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'RoleSelect',
    try: {
      render: () => h(I.RoleSelect, { defaultValue: 'editor', onChange: () => {}, onRemove: () => {}, label: 'Ana Ruiz access' }),
      code: '<IFS.RoleSelect defaultValue="editor" onChange={role => …} onRemove={…} label="Ana Ruiz access" />',
    },
    rows: {
      variants: [
        { name: 'Editor', code: 'value="editor"', text: 'Can change the item. The default.', render: () => h(I.RoleSelect, { defaultValue: 'editor', onRemove: () => {} }) },
        { name: 'Viewer', code: 'value="viewer"', text: 'Can only read it.', render: () => h(I.RoleSelect, { defaultValue: 'viewer', onRemove: () => {} }) },
        { name: 'Without remove', code: 'no onRemove', text: 'Only Editor and Viewer, as in the invite dialog.', render: () => h(I.RoleSelect, { defaultValue: 'editor' }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to open.', render: () => h(I.RoleSelect, { defaultValue: 'editor', onRemove: () => {} }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but you cannot change this person’s access.', render: () => h(I.RoleSelect, { defaultValue: 'editor', disabled: true }) },
      ],
    },
  };
})();
