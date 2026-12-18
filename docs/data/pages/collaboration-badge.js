/* CollaborationBadge page spec (Dec 11): the badge in a table's collaboration column that opens a request; a tooltip says who asked. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const req = { name: 'Riley Davis', role: 'Project manager', time: '2h ago', text: '“Added the cost estimate you asked for.”', meta: 'Fleet renewal · replied' };
  const AR = { initials: 'RD', type: 'dark-pink' };
  return {
    name: 'CollaborationBadge',
    try: {
      render: () => h(I.CollaborationBadge, { label: 'View reply', avatar: AR, request: req, onOpen: () => {} }),
      code: '<IFS.CollaborationBadge label="View reply" avatar={{ initials: \'RD\', type: \'dark-pink\' }} request={request} onOpen={…} />',
    },
    rows: {
      variants: [
        { name: 'One request', text: 'Names the action you are asked for, with who asked.', render: () => h(I.CollaborationBadge, { label: 'Review the budget request', avatar: AR, request: req }) },
        { name: 'Several requests', code: 'count={3}', text: 'A counter when more than one request is waiting; the tooltip shows the newest.', render: () => h(I.CollaborationBadge, { label: 'Review the budget request', avatar: AR, count: 3, request: req }) },
      ],
    },
  };
})();
