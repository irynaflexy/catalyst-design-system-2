/* Activity panel page spec (Dec 11). Try it = the panel with a record's version history; rows = its views and states.
   Real kit (IFS.*), drawn in flow (layout="static") so it sits on the page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const P = {
    rp: { name: 'R. Patel', initials: 'RP', type: 'orange' },
    lm: { name: 'L. Moreno', initials: 'LM', type: 'green' },
    kd: { name: 'K. Duval', initials: 'KD', type: 'purple' },
    cooper: { name: 'Cooper', type: 'cooper' },
  };
  const act = (id, who, type, role, text, time) => ({ id, name: P[who].name, avatar: P[who], type, role, text, time });
  const VERSIONS = [
    { id: 'v3', title: 'Version 3', current: true, description: 'Published and set as the active framework.', author: P.rp, time: '3:42 PM · May 12',
      activity: [
        act('a1', 'rp', 'action', 'Administrator', 'Published this version.', '3:42 PM'),
        act('a2', 'cooper', 'auto-action', null, 'Re-scored 12 investments after the weighting change.', '3:43 PM'),
        act('a3', 'kd', 'comment', 'Asset planner', 'Weights now match the FY27 budget guidance.', '1:10 PM'),
      ] },
    { id: 'v2', title: 'Version 2', description: 'Raised the reliability weighting.', author: P.lm, time: '11:15 AM · May 6',
      activity: [act('b1', 'lm', 'action', 'Portfolio owner', 'Raised the reliability weighting from 30% to 35%.', '11:15 AM')] },
    { id: 'v1', title: 'Version 1', description: 'First draft of the framework.', author: P.rp, time: '9:02 AM · May 2',
      activity: [act('c1', 'rp', 'action', 'Administrator', 'Created the framework.', '9:02 AM')] },
  ];
  const APPROVALS = [
    { key: 'lm', state: 'success', name: 'L. Moreno', position: 'Portfolio owner', avatar: P.lm, date: '5:10 PM · May 9' },
    { key: 'kd', state: 'awaiting', name: 'K. Duval', position: 'Asset planner', avatar: P.kd, date: 'Requested May 10' },
  ];
  const panel = p => h(I.ActivityPanel, { layout: 'static', defaultVersions: VERSIONS, approvals: APPROVALS, recordLabel: 'framework', ...p });
  const tall = node => h('div', { style: { blockSize: '40rem', display: 'flex' } }, node);
  // Rows are full width (rowsWide): each panel is drawn at its real size.
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const fit = p => h(Fit, { w: 380, hgt: 640 }, panel(p));
  return {
    name: 'Activity panel',
    rowsWide: true,
    try: {
      render: () => tall(panel({})),
      code: '<IFS.ActivityPanel layout="static" defaultVersions={versions} approvals={approvals} />',
    },
    rows: {
      variants: [
        { name: 'Version history', code: 'defaultView="versions"', text: 'Every saved version, newest first. The default view.', render: () => fit({}) },
        { name: 'Approval chain', code: 'defaultView="approvals"', text: 'Who approved this record and who is still to act.', render: () => fit({ defaultView: 'approvals' }) },
        { name: 'History only', code: 'no approvals', text: 'A record without an approval chain: no switch at the top.', render: () => fit({ approvals: undefined }) },
      ],
      states: [
        { name: 'Log open', code: 'defaultExpanded={[\'v3\']}', text: 'One version opened to show its full activity log.', render: () => fit({ defaultExpanded: ['v3'] }) },
        { name: 'Filtered', code: 'defaultQuery="Show comments only"', text: 'The search keeps only the matching entries.', render: () => fit({ defaultQuery: 'Show comments only' }) },
        { name: 'Renaming', code: 'defaultRename={{ id, value }}', text: 'A version name being edited in place.', render: () => fit({ defaultRename: { id: 'v2', value: 'Version 2' } }) },
      ],
    },
  };
})();
