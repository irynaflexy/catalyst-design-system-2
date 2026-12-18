/* Activity pattern showcase (Dec 17, owner): a record's history, approvals and compare, in every kind and state, with no app around it.
   Generic content (a project's budget versions), part names for controls. Every visual is the real kit (IFS.*); drawn by assets/component-page.js.
   The panel is drawn in flow (layout="static"); on a screen it is docked in AppShell's panel slot (layout="docked"). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const P = {
    jp: { name: 'Jordan Patel', initials: 'JP', type: 'orange' },
    sl: { name: 'Sam Lee', initials: 'SL', type: 'green' },
    ak: { name: 'Alex Kim', initials: 'AK', type: 'purple' },
    rc: { name: 'Riley Chen', initials: 'RC', type: 'blue' },
    cooper: { name: 'Cooper', type: 'cooper' },
  };
  const act = (id, who, type, role, text, time) => ({ id, name: P[who].name, avatar: P[who], type, role, text, time });
  const VERSIONS = [
    { id: 'v3', title: 'Version 3', current: true, description: 'Budget request approved.', author: P.jp, time: '3:42 PM · May 12',
      activity: [
        act('a1', 'jp', 'action', 'Project manager', 'Published this version.', '3:42 PM'),
        act('a2', 'cooper', 'auto-action', null, 'Recalculated the spend by quarter after the rate change.', '3:43 PM'),
        act('a3', 'ak', 'comment', 'Reviewer', 'Totals now match the FY27 budget guidance.', '1:10 PM'),
      ] },
    { id: 'v2', title: 'Version 2', description: 'Raised the contingency.', author: P.sl, time: '11:15 AM · May 6',
      activity: [act('b1', 'sl', 'action', 'Finance lead', 'Raised the contingency from 5% to 8%.', '11:15 AM'), act('b2', 'rc', 'comment', 'Sponsor', 'Can we keep the contingency under 10%?', '10:02 AM')] },
    { id: 'v1', title: 'Version 1', description: 'First draft of the budget.', author: P.jp, time: '9:02 AM · May 2',
      activity: [act('c1', 'jp', 'action', 'Project manager', 'Created the budget.', '9:02 AM')] },
  ];
  const APPROVALS = [
    { key: 'sl', state: 'success', name: 'Sam Lee', position: 'Finance lead', avatar: P.sl, date: '5:10 PM · May 9' },
    { key: 'ak', state: 'awaiting', name: 'Alex Kim', position: 'Reviewer', avatar: P.ak, date: 'Requested May 10' },
    { key: 'rc', state: 'empty', name: 'Riley Chen', position: 'Sponsor', avatar: P.rc },
  ];
  const VS = ['Show comments only', 'What did Cooper change automatically?', 'What did Sam Lee do?', 'Which version is current?'];
  const AS = ['Who hasn’t responded yet?', 'Who requested changes?', 'Who still needs to approve?'];
  const panel = (p, hgt = 560) => h('div', { style: { inlineSize: '380px', maxInlineSize: '100%', blockSize: hgt + 'px', flex: 'none', display: 'flex' } },
    h(I.ActivityPanel, Object.assign({ layout: 'static', defaultVersions: VERSIONS, approvals: APPROVALS, recordLabel: 'project', versionSuggestions: VS, approvalSuggestions: AS,
      onOpenVersion: noop, onCompare: noop, onDuplicate: noop, onRestore: noop, onRename: noop }, p)));
  const pageCol = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '28rem' } }, node);

  const LOG = [
    { key: 'a', avatar: { initials: 'JP', type: 'orange' }, title: 'Jordan Patel', badge: 'Action', subtitle: 'Project manager', time: '3:42 PM · May 12', children: 'Sent the budget request for approval.' },
    { key: 'b', avatar: { type: 'cooper', name: 'Cooper' }, title: 'Cooper', badge: 'Auto-action', time: '3:43 PM · May 12', children: 'Moved the previous draft to archived.' },
    { key: 'c', avatar: { initials: 'AK', type: 'purple' }, title: 'Alex Kim', badge: 'Comment', subtitle: 'Reviewer', time: '1:10 PM · May 12', children: 'Totals now match the FY27 budget guidance.' },
  ];
  const STEPS = [
    { key: 'a', state: 'success', name: 'Sam Lee', position: 'Finance lead', avatar: P.sl, date: 'May 9', comment: 'Costs check out.' },
    { key: 'b', state: 'rejected', name: 'Alex Kim', position: 'Reviewer', avatar: P.ak, date: 'May 10', comment: 'Split the scope into two phases.' },
    { key: 'c', state: 'awaiting', name: 'Riley Chen', position: 'Sponsor', avatar: P.rc },
    { key: 'd', state: 'empty', name: 'Jordan Patel', position: 'Portfolio manager', avatar: P.jp },
  ];

  const GROUPS = [
    { title: 'Benchmarks', items: [{ value: 'best', label: 'Best in class' }, { value: 'peer', label: 'Peer average' }] },
    { title: 'Earlier versions', items: [{ value: 'v2', label: 'Version 2', status: { type: 'archive', label: 'Archived' } }, { value: 'v1', label: 'Version 1', status: { type: 'archive', label: 'Archived' } }] },
  ];
  const STATS = [
    { key: 'scored', title: 'Projects scored', trend: '6%', trendDirection: 'up', fromLabel: 'Version 2', from: '84%', toLabel: 'Version 3', to: '90%', description: 'of projects scored' },
    { key: 'budget', title: 'Total budget ($M)', trend: '4.2%', trendDirection: 'up', fromLabel: 'Version 2', from: '11.8', toLabel: 'Version 3', to: '12.3' },
    { key: 'bcr', title: 'Benefit-cost ratio', trend: '0.3', trendDirection: 'up', fromLabel: 'Version 2', from: '2.1', toLabel: 'Version 3', to: '2.4' },
    { key: 'risk', title: 'Projects at risk', trend: '1', trendDirection: 'down', fromLabel: 'Version 2', from: '6', toLabel: 'Version 3', to: '5' },
  ];
  const SANKEY = {
    columns: [{ id: 'g', label: 'Budget' }, { id: 'o', label: 'Area' }, { id: 'm', label: 'Project' }],
    nodes: [
      { id: 'g1', column: 'g', type: 'source', color: 'violet', count: 3, countLabel: 'Areas', label: 'Version 3' },
      { id: 'g2', column: 'g', type: 'source', color: 'green', count: 3, countLabel: 'Areas', label: 'Version 2' },
      { id: 'o1', column: 'o', label: 'Operations', from: '$4.2M', to: '$4.6M' },
      { id: 'o2', column: 'o', label: 'Technology', from: '$3.1M', to: '$3.0M' },
      { id: 'o3', column: 'o', label: 'Facilities', from: '$1.8M', to: '$1.9M' },
      { id: 'm1', column: 'm', type: 'measure', label: 'Fleet renewal', from: '$2.6M', to: '$2.8M' },
      { id: 'm2', column: 'm', type: 'measure', label: 'Warehouse expansion', from: '$1.6M', to: '$1.7M' },
      { id: 'm3', column: 'm', type: 'measure', label: 'Data platform', from: '$3.1M', to: '$3.0M' },
      { id: 'm4', column: 'm', type: 'measure', label: 'Office upgrade', from: '$1.8M', to: '$1.9M' },
    ],
    links: [['g1', 'o1', 2], ['g1', 'o2', 1], ['g2', 'o2', 1], ['g2', 'o3', 2], ['o1', 'm1', 1], ['o1', 'm2', 1], ['o2', 'm3', 2], ['o3', 'm4', 2]]
      .map(([source, target, value]) => ({ source, target, value })),
  };
  const full = node => h('div', { style: { inlineSize: '100%' } }, node);

  return {
    name: 'Activity',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Activity panel', code: '<IFS.ActivityPanel layout="docked" versions={versions} approvals={approvals} />  // drawn here with layout="static"', text: 'A record’s history in a push panel beside the content: Version history and Approval chain behind the switch, with a Cooper search.',
          render: () => panel({}) },
        { name: 'Version log open', code: 'defaultExpanded={["v3"]}', text: 'The caret on a version opens everything that happened in it, newest first; ⋮ holds Compare, Duplicate, Rename and Restore.',
          render: () => panel({ defaultExpanded: ['v3'] }) },
        { name: 'Activity log filtered', code: 'defaultQuery="Show comments only"', text: 'The search filters the list in place, by person, type, date or what changed: the same list with fewer items, not a chat answer.',
          render: () => panel({ defaultQuery: 'Show comments only' }) },
        { name: 'No search results', code: 'defaultQuery="Pricing"', text: 'Nothing matches: it says so and suggests questions that do.',
          render: () => panel({ defaultQuery: 'Pricing' }) },
        { name: 'Renaming a version', code: 'defaultRename={{ id, value, error }}', text: 'The name turns into a field in place; a name that already exists keeps it open with the reason.',
          render: () => panel({ defaultRename: { id: 'v2', value: 'Version 3', error: 'A version with this name already exists' } }) },
        { name: 'Approval chain', code: 'defaultView="approvals"', text: 'Who approves, in order: approved, awaiting and not started, with dates. Display only.',
          render: () => panel({ defaultView: 'approvals' }) },
        { name: 'Version history only', code: 'approvals={undefined}', text: 'A record with no approval chain opens straight on its history, with no switch.',
          render: () => panel({ approvals: undefined }) },
        { name: 'Empty', code: 'defaultVersions={[]} · approvals={[]}', text: 'A new record: “No versions yet” and, before it is sent for approval, “No approval chain yet”. No search on an empty view.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)' } },
            h('div', { key: 'a' }, panel({ defaultVersions: [], approvals: undefined }, 300)),
            h('div', { key: 'b' }, panel({ approvals: [], defaultView: 'approvals' }, 300))) },
        { name: 'Activity on a page', code: '<IFS.Timeline items={items} />', text: 'The same log on the record’s Activity tab: one row per event with person or Cooper, the event type, role and time.',
          render: () => pageCol(h(I.Timeline, { items: LOG })) },
        { name: 'Approval chain on a page', code: '<IFS.ApprovalChain steps={steps} />', text: 'The approval chain on the page, with each reviewer’s state; a rejection shows the reviewer’s comment.',
          render: () => pageCol(h(I.ApprovalChain, { steps: STEPS })) },
        { name: 'Compare to', code: '<IFS.CompareHeader groups={baselines} defaultValue="v2" /> · <IFS.CompareDropdown defaultOpen />', text: 'Pick what to compare with: an earlier version, best in class or the peer average.',
          render: () => h('div', { style: { inlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-400)' } },
            h(I.CompareHeader, { key: 'hd', groups: GROUPS, defaultValue: 'v2', onChange: noop }),
            h('div', { key: 'dd', style: { inlineSize: '15rem', minBlockSize: '20rem' } }, h(I.CompareDropdown, { groups: GROUPS, defaultValue: 'v2', defaultOpen: true, width: 240, onChange: noop }))) },
        { name: 'Compare view', code: '<IFS.CompareView groups={baselines} defaultValue="v2" stats={stats} sankey={sankey} />', text: 'The version against its baseline: stat cards with the change, then how the budget flows from area to project.',
          render: () => full(h(I.CompareView, { groups: GROUPS, defaultValue: 'v2', stats: STATS, sankey: SANKEY, height: 340, onChange: noop })) },
      ],
    },
  };
})();
