/* CollaboratorsPanel page spec (Dec 11): the Collaborators popover: who has access, who is awaiting, who Cooper suggests, and
   search to invite. Shown inline (open). Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const P = (id, name, title, type, initials, extra) => Object.assign({ id, name, title, initials, avatar: { type } }, extra);
  const OWNER = P('jl', 'Jordan Patel', 'Project manager', 'black', 'JP', { status: 'owner', access: 'owner', online: true });
  const ANA = P('ar', 'Alex Kim', 'Portfolio analyst', 'dark-pink', 'AK', { status: 'joined', access: 'editor', online: true });
  const SAM = P('sp', 'Sam Lee', 'Finance lead', 'green', 'SL', { status: 'awaiting', access: 'editor', notifiedAt: Date.now() });
  const LENA = P('lf', 'Taylor Brooks', 'Reviewer', 'yellow', 'TB');
  const OMAR = P('oh', 'Morgan Chen', 'Sponsor', 'blue', 'MC');
  const PRIYA = P('pn', 'Riley Davis', 'Portfolio analyst', 'orange', 'RD');
  const directory = [LENA, OMAR, PRIYA];
  const roles = ['Portfolio analyst', 'Finance lead', 'Reviewer', 'Sponsor'];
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
        { name: 'Search results', code: 'defaultQuery="Analyst"', text: 'Typing a name or role lists the matching people to invite.', render: () => h(Panel, { people: [OWNER, ANA], suggested: [], q: 'Analyst' }) },
        { name: 'No results', code: 'defaultQuery="Hafs"', text: 'Nothing matches: suggestions fill the search.', render: () => h(Panel, { people: [OWNER, ANA], suggested: [], q: 'Hafs' }) },
      ],
    },
  };
})();
