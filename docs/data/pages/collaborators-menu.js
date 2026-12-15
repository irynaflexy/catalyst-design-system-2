/* CollaboratorsMenu page spec (Dec 11): the drop-in for an entity header: the Collaborators button, its panel, the invite, edit and
   remove dialogs and the reminder toast, on one controller. The panel opens under the button; here it is drawn open below it. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const P = (id, name, title, type, initials, extra) => Object.assign({ id, name, title, initials, avatar: { type } }, extra);
  const people = [
    P('jl', 'Jordan Lee', 'Planning manager', 'black', 'JL', { status: 'owner', access: 'owner', online: true }),
    P('ar', 'Ana Ruiz', 'Asset manager', 'dark-pink', 'AR', { status: 'joined', access: 'editor', online: true }),
    P('sp', 'Sam Patel', 'Planning engineer', 'green', 'SP', { status: 'awaiting', access: 'editor', notifiedAt: Date.now() }),
  ];
  const suggested = [P('lf', 'Lena Fischer', 'Cost estimator', 'yellow', 'LF')];
  function Menu() {
    const c = I.useCollaboration({ people, suggested, directory: suggested, roles: ['Asset manager', 'Planning engineer', 'Cost estimator'] });
    return h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-300)' } },
      h(I.CollaboratorsMenu, { controller: c }),
      h(I.CollaboratorsPanel, { inline: true, controller: c, onInvite: () => {}, onOpen: () => {}, onRemove: () => {}, onPush: () => {} }));
  }
  return {
    name: 'CollaboratorsMenu',
    try: {
      render: () => h(Menu),
      code: '<IFS.CollaboratorsMenu controller={IFS.useCollaboration({ people, suggested, directory, roles })} />',
    },
  };
})();
