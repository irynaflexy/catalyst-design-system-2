/* CollaborationBadge page spec (Dec 11): the badge in a table's collaboration column that opens a request; a tooltip says who asked. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const req = { name: 'Ana Ruiz', role: 'Asset planning', time: '2h ago', text: '“Added the outage history you asked for.”', meta: 'Substation upgrade · replied' };
  const AR = { initials: 'AR', type: 'dark-pink' };
  return {
    name: 'CollaborationBadge',
    try: {
      render: () => h(I.CollaborationBadge, { label: 'View reply', avatar: AR, request: req, onOpen: () => {} }),
      code: '<IFS.CollaborationBadge label="View reply" avatar={{ initials: \'AR\', type: \'dark-pink\' }} request={request} onOpen={…} />',
    },
    rows: {
      variants: [
        { name: 'One request', text: 'Names the action you are asked for, with who asked.', render: () => h(I.CollaborationBadge, { label: 'Review alternative B', avatar: AR, request: req }) },
        { name: 'Several requests', code: 'count={3}', text: 'A counter when more than one request is waiting; the tooltip shows the newest.', render: () => h(I.CollaborationBadge, { label: 'Review alternative B', avatar: AR, count: 3, request: req }) },
      ],
    },
  };
})();
