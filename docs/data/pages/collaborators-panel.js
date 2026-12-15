/* CollaboratorsPanel page spec (Dec 11): the Collaborators popover: who has access, who is awaiting, who Cooper suggests, and
   search to invite. Shown inline (open). Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const P = (id, name, title, type, initials, extra) => Object.assign({ id, name, title, initials, avatar: { type } }, extra);
  const OWNER = P('jl', 'Jordan Lee', 'Planning manager', 'black', 'JL', { status: 'owner', access: 'owner', online: true });
  const ANA = P('ar', 'Ana Ruiz', 'Asset manager', 'dark-pink', 'AR', { status: 'joined', access: 'editor', online: true });
  const SAM = P('sp', 'Sam Patel', 'Planning engineer', 'green', 'SP', { status: 'awaiting', access: 'editor', notifiedAt: Date.now() });
  const LENA = P('lf', 'Lena Fischer', 'Cost estimator', 'yellow', 'LF');
  const OMAR = P('oh', 'Omar Haddad', 'Field team lead', 'blue', 'OH');
  const PRIYA = P('pn', 'Priya Nair', 'Asset manager', 'orange', 'PN');
  const directory = [LENA, OMAR, PRIYA];
  const roles = ['Asset manager', 'Planning engineer', 'Cost estimator', 'Field team lead'];
  function Panel({ people, suggested, q }) {
    const c = I.useCollaboration({ people, suggested, directory, recent: [PRIYA], roles });
    return h(I.CollaboratorsPanel, { inline: true, controller: c, defaultQuery: q, onInvite: () => {}, onOpen: () => {}, onRemove: () => {}, onPush: () => {} });
  }
  return {
    name: 'CollaboratorsPanel',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => h(Panel, { people: [OWNER, ANA, SAM], suggested: [LENA] }),
      code: '<IFS.CollaboratorsPanel inline controller={IFS.useCollaboration({ people, suggested, directory, roles })} onInvite={person => …} />',
    },
    rows: {
      variants: [
        { name: 'Owner only', text: 'Nobody invited yet; Cooper suggests who to add.', render: () => h(Panel, { people: [OWNER], suggested: [LENA, OMAR] }) },
        { name: 'With collaborators', text: 'People with access, then those awaiting, then suggestions.', render: () => h(Panel, { people: [OWNER, ANA, SAM], suggested: [LENA] }) },
        { name: 'Search results', code: 'defaultQuery="Asset"', text: 'Typing a name or role lists the matching people to invite.', render: () => h(Panel, { people: [OWNER, ANA], suggested: [], q: 'Asset' }) },
        { name: 'No results', code: 'defaultQuery="Hafs"', text: 'Nothing matches: suggestions fill the search.', render: () => h(Panel, { people: [OWNER, ANA], suggested: [], q: 'Hafs' }) },
      ],
    },
  };
})();
