/* Confirm delete card page spec (Dec 11): the list in a Delete dialog in Try it, named variants as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const list = (...kids) => h('div', { className: 'ifs-confirm-list', style: { inlineSize: '100%', maxInlineSize: '26rem' } }, ...kids);
  return {
    name: 'Confirm delete card',
    try: {
      render: () => list(h(I.ConfirmDeleteCard, { onRemove: () => {} }, 'Q3 forecast review')),
      code: '<IFS.ConfirmDeleteCard onRemove={…}>Q3 forecast review</IFS.ConfirmDeleteCard>',
    },
    rows: {
      variants: [
        { name: 'Chat', text: 'A selected chat, by its title. The ✕ takes it off the list; nothing is deleted.', render: () => list(h(I.ConfirmDeleteCard, { onRemove: () => {} }, 'Q3 forecast review')) },
        { name: 'Folder', code: 'icon="chat-folder"', text: 'A selected folder, with its icon.', render: () => list(h(I.ConfirmDeleteCard, { icon: 'chat-folder', onRemove: () => {} }, 'Board prep')) },
      ],
    },
  };
})();
