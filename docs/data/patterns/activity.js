/* Activity pattern page (Dec 17 night, the component page layout; model: cooper.js). rows (variants / states): a record's history,
   approvals and compare, drawn live with the real kit by assets/component-page.js; generic content (a project's budget versions).
   page: the words (read by tools/gen-pages.mjs in Node, plain data) plus the anatomy and do / don't pictures (assets/pattern-page.js).
   Catalyst-specific content only in inContext.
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

  // In context: open the Activity panel from the title ▾ › Activity, as people do.
  const OPEN_PANEL = "const t = document.querySelector('.ifs-page-header__menu'); t && t.click(); await new Promise(r => setTimeout(r, 500)); const m = [...document.querySelectorAll('[role=menuitem]')].find(x => /^\\s*Activity/.test(x.textContent)); m && m.click(); await new Promise(r => setTimeout(r, 1200));";

  const PAGE = {
    overview: 'A record’s history: its saved versions, its approval chain, and what people can do with an older version. The same history shows in a docked panel and on the record’s Activity tab.',
    when: [
      'Records that keep versions: people check what changed, who changed it and who approved it.',
      'Going back to an older version: open it, compare it, or restore it as a new draft.',
      'The approval history of a record, display-only.',
    ],
    whenNot: [
      'Messages about the whole product: use [Notifications](notifications.html).',
      'Comments on one item: use [Comments](comments.html).',
      'The approval chain people act on, with Remind and notes: use [Workflow](workflow.html).',
    ],
    variantsIntro: 'The docked panel and its two views, the same history on a page, and Compare.',
    statesIntro: 'A version opened up, search, rename and empty records.',
    states: [
      '**Read-only version:** a version opened from the history says “Read-only” in its status; Restore is the way to change it.',
      '**Active or archived record:** read-only; Download stays.',
    ],
    anatomy: {
      render: () => panel({ defaultExpanded: ['v3'] }, 600),
      edge: '.ifs-activity-panel',
      marks: ['.ifs-activity-panel__close', '.ifs-segmented', '.ifs-activity-panel__search', '.ifs-version__head', '.ifs-version__activity'],
      parts: [
        { name: 'Header', text: '“Activity” and ✕.' },
        { name: 'View switch', text: 'Version history | Approval chain, only when the record has both.' },
        { name: 'Cooper search', text: 'Filters the list in place: the same list with fewer items, not a chat answer.' },
        { name: 'Version', text: 'Title and Current badge, the change note, who and when. ⋮ holds Compare, Duplicate, Rename and Restore.' },
        { name: 'Activity log', text: 'One row per event: the person or Cooper, the event type, role and time.' },
      ],
    },
    steps: [
      '**Open the panel.** The title ▾ in the record’s header › Activity, or ⋮ › Activity on a library row. The page shrinks beside it.',
      '**Open a version.** Click the card or its name: it opens read-only, with no question first.',
      '**See what happened.** The caret on a version opens its activity log, newest first.',
      '**Compare.** ⋮ › Compare: an older version against the current one; the current one against the one before.',
      '**Rename.** ⋮ › Rename turns the name into a field. Enter saves, Esc cancels; a snackbar offers Undo.',
      '**Restore or duplicate.** Restore asks first, then makes a new draft that goes through approval again. Duplicate makes a new record. The history never changes.',
    ],
    dd: [
      { kind: 'do', cap: 'Open a version straight away on click.', why: 'Opening changes nothing, so it needs no question (rule 8.24).' },
      { kind: 'dont', cap: 'Ask “Open Version 2?” first.', why: 'A question before a safe action only slows people down.' },
      { kind: 'do', cap: 'Ask before Restore, then make a new draft.', why: 'The history stays true and the draft goes through approval again.' },
      { kind: 'dont', cap: 'Restore a version in place.', why: 'It rewrites what happened and skips approval.' },
      { kind: 'do', cap: 'Hide the view switch when a record has no approval chain.', why: 'The panel opens straight on its history.',
        render: () => panel({ approvals: undefined }, 380) },
      { kind: 'dont', cap: 'Show an Approval chain view that can never fill up.', why: 'An empty view people can’t change is noise.',
        render: () => panel({ approvals: [], defaultView: 'approvals' }, 380) },
      { kind: 'do', cap: 'Keep the approval chain here display-only.', why: 'It is history: who approved and when (rule 14.9).',
        render: () => pageCol(h(I.ApprovalChain, { steps: STEPS.slice(0, 3) })) },
      { kind: 'dont', cap: 'Add Remind or Approve to it.', why: 'People act on the chain in the approval flow ([Workflow](workflow.html)).' },
    ],
    writing: [
      'Version names say what changed (“Contingency raised”), not “New version”.',
      'Change notes are one sentence in the past tense: “Raised the contingency from 5% to 8%.”',
      'Times are relative up to a week (“3 hours ago”), then the date; the exact time is in the tooltip.',
      'Restore and Duplicate say what they made: “Version 2 restored as a new draft”.',
    ],
    placement: [
      'The panel docks at the end of the page, 380 wide and full height under the header; the content shrinks beside it (rule 3.18).',
      'One panel on the end side at a time: opening Activity closes the panel that was open.',
      'On the Activity tab the timeline column is at most 640 wide.',
      '**Narrow screens:** below 1024 the panel sits over the end of the content, never wider than the content area. Library tables scroll sideways inside their card (rule 3.22).',
    ],
    inContext: [
      { id: 'panel', view: 'framework-fy27', title: 'The Activity panel on a record', cap: 'Docked at the end: the record shrinks beside it.', alt: 'A Catalyst strategy framework with the Activity panel docked at the end, showing its version history.', run: OPEN_PANEL },
      { id: 'version', view: 'framework-fy27/v3', title: 'An older version, read-only', cap: 'Opened from the history: the status says Read-only, and Restore is the way back.', alt: 'A Catalyst strategy framework opened at an older version, marked read-only, with a Restore button.' },
      { id: 'timeline', view: 'timeline', title: 'The Activity tab', cap: 'The same history on the page, in a readable column.', alt: 'A Catalyst investment’s Activity tab: the version history as a timeline in a column.' },
      { id: 'compare', view: 'compare-fy27', title: 'Compare with a baseline', cap: 'A version against an earlier one: the changes first, then how the money flows.', alt: 'A Catalyst compare screen: a baseline picker, stat cards with changes and a flow chart.' },
    ],
    related: {
      patterns: ['workflow', 'comments', 'notifications', 'documents', 'tables'],
      components: ['ActivityPanel', 'VersionEntry', 'Timeline', 'ApprovalChain', 'CompareHeader', 'CompareDropdown', 'CompareView', 'SegmentedControl', 'EntityHeader'],
      later: ['Load more for long logs', 'Field-level differences inside a version', 'Export the activity log', 'Compare for every kind of record'],
    },
    a11y: [
      'The title ▾ and the row ⋮ › Activity are buttons; Esc and ✕ close the panel.',
      'On each version the title is the one button that opens it (“Open Version 3 (read-only)”); the caret and ⋮ are their own tab stops and show on focus, not only on hover.',
      'Times are `<time>` elements; the exact date is in a tooltip that keyboard focus opens too.',
      'States have words, never colour alone: approved, awaiting, rejected, “Read-only”.',
      'Known gap: opening the panel from the ▾ leaves focus on the ▾ (rule 9.17).',
    ],
  };

  return {
    name: 'Activity',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Activity panel', code: '<IFS.ActivityPanel layout="docked" versions={versions} approvals={approvals} />  // drawn here with layout="static"', text: 'A record’s history in a docked panel: the page shrinks beside it. Version history and Approval chain behind the switch, with a Cooper search.',
          render: () => panel({}) },
        { name: 'Approval chain view', code: 'defaultView="approvals"', text: 'Who approves, in order: approved, awaiting and not started, with dates. Display only.',
          render: () => panel({ defaultView: 'approvals' }) },
        { name: 'Version history only', code: 'approvals={undefined}', text: 'A record with no approval chain opens straight on its history, with no switch.',
          render: () => panel({ approvals: undefined }) },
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
      states: [
        { name: 'Version log open', code: 'defaultExpanded={["v3"]}', text: 'The caret on a version opens everything that happened in it, newest first; ⋮ holds Compare, Duplicate, Rename and Restore.',
          render: () => panel({ defaultExpanded: ['v3'] }) },
        { name: 'Activity log filtered', code: 'defaultQuery="Show comments only"', text: 'The search filters the list in place, by person, type, date or what changed: the same list with fewer items, not a chat answer.',
          render: () => panel({ defaultQuery: 'Show comments only' }) },
        { name: 'No search results', code: 'defaultQuery="Pricing"', text: 'Nothing matches: it says so and suggests questions that do.',
          render: () => panel({ defaultQuery: 'Pricing' }) },
        { name: 'Renaming a version', code: 'defaultRename={{ id, value, error }}', text: 'The name turns into a field in place; a name that already exists keeps it open with the reason.',
          render: () => panel({ defaultRename: { id: 'v2', value: 'Version 3', error: 'A version with this name already exists' } }) },
        { name: 'Empty', code: 'defaultVersions={[]} · approvals={[]}', text: 'A new record: “No versions yet” and, before it is sent for approval, “No approval chain yet”. No search on an empty view.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)' } },
            h('div', { key: 'a' }, panel({ defaultVersions: [], approvals: undefined }, 300)),
            h('div', { key: 'b' }, panel({ approvals: [], defaultView: 'approvals' }, 300))) },
      ],
    },
    page: PAGE,
  };
})();
