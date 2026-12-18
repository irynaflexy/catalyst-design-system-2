/* UserCard page spec (Dec 11; Dec 17: deprecated, a short page that points to CollaboratorRow). One real example in Try it.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  return {
    name: 'UserCard',
    try: {
      render: () => wrap(h(I.UserCard, { name: 'Sam Lee', position: 'Project manager', avatar: { initials: 'SL', type: 'green' }, onEdit: () => {} })),
      code: '<IFS.UserCard name="Sam Lee" position="Project manager" avatar={{ initials: "SL" }} onEdit={…} />',
    },
  };
})();
