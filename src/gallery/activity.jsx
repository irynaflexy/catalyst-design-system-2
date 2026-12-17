import React from 'react';
import { IFS } from '../components/index.js';

const IFS_GALLERY = [];
export default IFS_GALLERY;

{
  const { TimelineMarker, TimelineConnector, TimelineItem, Timeline, ApprovalChain, VersionEntry, VersionHistory,
    Comment, CommentComposer, CommentThread, Card } = IFS;
  const Row = ({ label, children, style }) => <div className="g-row" style={{ alignItems: 'flex-start', ...style }}><span className="g-label t-body-m-regular">{label}</span>{children}</div>;
  const Col = ({ w = 354, children, style }) => <IFS.Stack gap="300" style={{ width: w, ...style }}>{children}</IFS.Stack>;
  const LOREM = 'There are people within organizations that have a say in the results of scenarios but are not Copperleaf users.';

  const ACTIVITY = [
    { avatar: { initials: 'JC', type: 'dark-orange' }, title: 'J. Carter', badge: 'Comment', subtitle: 'Administrator', time: '3:42 PM · May 12', children: 'Published this version and set it as the active framework.' },
    { avatar: { type: 'cooper', name: 'Cooper' }, title: 'Cooper', badge: 'Auto-action', time: '3:42 PM · May 12', children: 'Previous active framework "2024 Strategy v2" moved to archived.' },
    { avatar: { type: 'cooper', name: 'Cooper' }, title: 'Cooper', badge: 'Auto-action', time: '5:10 PM · May 9', children: 'Status changed to Ready to Publish. All 5 approvals collected.' },
    { avatar: { initials: 'LF', type: 'blue' }, title: 'Loid Forger', badge: 'Action', subtitle: 'Field team lead', time: '5:10 PM · May 9', children: 'Approved.' },
    { avatar: { initials: 'SC', type: 'dark-pink' }, title: 'Shiny C.', badge: 'Comment', subtitle: 'Planning engineer', time: '7:10 PM · May 9', children: 'Approved.' },
  ];

  IFS_GALLERY.push({ name: 'Timeline', figma: 'activity-organism (3713:13396) + marker-atom (3713:12836) + connector-atom (3713:12835)', render: () => <>
    <Row label="marker s / m">
      <TimelineMarker size="m" /><TimelineMarker size="s" />
      <TimelineMarker size="m"><IFS.Avatar size="m" initials="JC" type="dark-orange" /></TimelineMarker>
      <TimelineMarker size="s"><IFS.Avatar size="s" type="cooper" name="Cooper" /></TimelineMarker>
    </Row>
    <Row label="connector"><IFS.Inline gap="600" style={{ height: 120 }}><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector /></div><div style={{ width: 24, display: 'flex', flexDirection: 'column' }}><TimelineConnector type="dash" /></div></IFS.Inline></Row>
    <Row label="organism">
      <Col><div role="list" aria-label="Timeline item" /* A11Y L5: an item shown alone sits in its list */><TimelineItem avatar={{ type: 'cooper', name: 'Cooper' }} title="Cooper" badge="Auto-action" subtitle="Agent" time="3:42 AM · Feb 5">
        Surfaced T-902 as top contributor to Hydro Feed Line 3 cluster risk. Scaled Inference — 87% evidence strength. Computational Receipt #441-WD generated.
      </TimelineItem></div></Col>
    </Row>
    <Row label="in use (list)"><Col><Timeline items={ACTIVITY} /></Col><Col><Timeline connector="dash" items={ACTIVITY.slice(0, 3)} /></Col></Row>
  </> });

  IFS_GALLERY.push({ name: 'ApprovalChain', figma: 'approval-chain-timeline (1440:6174) (legacy) — built on activity-organism', render: () => <>
    <Row label="interactive (actions turned on; Zoe Kim replaced Lee Chen)">
      <Col w={432}>
        <ApprovalChain defaultSteps={[
          { state: 'success', name: 'Aubrey Larkin', position: 'Investment owner', avatar: { initials: 'AL', type: 'purple' }, date: 'May 9', comment: 'Looks good to me.' },
          { state: 'awaiting', name: 'Zoe Kim', position: 'Finance lead', avatar: { initials: 'ZK', type: 'light-purple' }, actions: true, replaced: { name: 'Lee Chen', avatar: { initials: 'LC', type: 'orange' } } },
          { state: 'empty', name: 'Ivan Grant', position: 'Portfolio manager', avatar: { initials: 'IG', type: 'blue' } },
        ]} />
      </Col>
    </Row>
    <Row label="stages (F-22 B): one group row per stage, an approved stage starts folded">
      <Col w={432}>
        <ApprovalChain stages={[
          { id: 'tech', label: 'Technical review', steps: [{ state: 'success', name: 'Aubrey Larkin', position: 'Asset engineer', avatar: { initials: 'AL', type: 'purple' }, date: 'May 9' }] },
          { id: 'fin', label: 'Finance', steps: [
            { state: 'awaiting', name: 'Zoe Kim', position: 'Finance lead', avatar: { initials: 'ZK', type: 'light-purple' } },
            { state: 'empty', name: 'Ivan Grant', position: 'Portfolio manager', avatar: { initials: 'IG', type: 'blue' } }] },
        ]} />
      </Col>
    </Row>
    <Row label="all states">
      <Col w={432}>
        <ApprovalChain steps={[
          { state: 'awaiting', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'light-purple' }, actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'success', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-pink' }, date: 'Date', comment: 'Comment', actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'disabled', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-pink' }, date: 'Date', comment: 'Comment', actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'rejected', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-blue' }, date: 'Date', comment: 'Comment', actions: { secondary: 'Secondary', primary: 'Primary' } },
          { state: 'empty', name: 'Name', position: 'Position', avatar: { initials: 'ZK', type: 'dark-blue' } },
          { state: 'setting', name: 'Name', position: 'Position', avatar: { initials: 'IG', type: 'green' }, roles: ['label', 'Approver', 'Reviewer'], role: 'label',
            brief: 'Q1 Strategy Framework needs regulatory sign-off on 3 points…' },
        ]} onChange={() => {}} />
      </Col>
    </Row>
  </> });

  const VER = { description: 'Adjusted reliability KPI thresholds.', author: { name: 'J. Carter', avatar: { initials: 'UN', type: 'black' } } };
  IFS_GALLERY.push({ name: 'VersionHistory', figma: 'version-history-timeline (2277:5299) (legacy) — built on activity-organism', render: () => <>
    <Row label="collapsed: default / hover / rename">
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 2', time: '11:15 AM · May 6' }]} /></Col>
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 3', time: '2:40 PM · May 10', state: 'hover' }]} /></Col>
      <Col w={348}><VersionHistory versions={[{ ...VER, title: 'Version 3', time: '2:40 PM · May 10', state: 'rename' }]} /></Col>
    </Row>
    <Row label="⋯ menu slot / open / rename error (duplicate name)">
      <Col w={348}><div role="list" className="ifs-timeline"><VersionEntry {...VER} title="Version 3" badge="Current" time="2:40 PM · May 10" last state="hover"
        onOpen={() => {}} menu={<IFS.Menu more label="Version 3 actions" items={[{ label: 'Compare', icon: 'compare' }, { label: 'Rename', icon: 'system-edit-rename' }]} />} /></div></Col>
      <Col w={348}><div role="list" className="ifs-timeline"><VersionEntry {...VER} title="Version 3" time="2:40 PM · May 10" last
        renaming renameValue="Version 2" renameError="A version with this name already exists" onRenameChange={() => {}} /></div></Col>
    </Row>
    <Row label="expanded (click marker)">
      <Col w={348}><VersionHistory versions={[
        { ...VER, title: 'Version 3', time: '2:40 PM · May 10', badge: 'Active', defaultExpanded: true, activity: ACTIVITY },
        { ...VER, title: 'Version 2', time: '11:15 AM · May 6', activity: ACTIVITY.slice(3) },
      ]} /></Col>
    </Row>
  </> });

  IFS_GALLERY.push({ name: 'Comment', figma: 'comment-content-card (260:86722)', render: () => <>
    <Row label="default / hover">
      <Col w={363}><Comment name="{Name}" time="{time ago}" avatar={{ initials: 'UN', type: 'yellow' }}>{LOREM}</Comment></Col>
      <Col w={363}><Comment name="{Name}" time="{time ago}" avatar={{ initials: 'UN', type: 'yellow' }} onMenu={() => {}} state="hover">{LOREM}</Comment></Col>
    </Row>
    <Row label="tagged user">
      <Col w={363}><Comment name="{Name}" time="{time ago}" avatar={{ initials: 'UN', type: 'yellow' }} mentions={['Tagged user']}>{'@Tagged user ' + LOREM}</Comment></Col>
      <Col w={363}><Comment name="Aubrey Larkin" time="Just now" you avatar={{ initials: 'AL', type: 'black' }} state="hover"
        menuItems={[{ label: 'Edit', icon: 'system-edit-rename' }, { label: 'Delete', icon: 'system-trash-delete' }]}>{'Thanks @Everett, updating the scenario now.'}</Comment></Col>
    </Row>
  </> });

  IFS_GALLERY.push({ name: 'CommentComposer', figma: 'comment-input-atom (2290:15642) + comment-input-molecule (1660:10933)', render: () => <>
    {['text', 'voice', 'cooper'].map(m => (
      <Row key={m} label={m}>
        <Col w={450}><CommentComposer mode={m} onModeChange={() => {}} generating={m === 'cooper'} /></Col>
        <Col w={450}><CommentComposer mode={m} onModeChange={() => {}} defaultValue="Show me transformer" /></Col>
      </Row>
    ))}
    <Row label="multi line">
      <Col w={450}><CommentComposer defaultValue="Show me transformer T-902 on the map, the one near the Riverside substation that had the oil leak last quarter" /></Col>
      <Col w={450}><CommentComposer defaultMode="cooper" defaultValue="Show me transformer T-902 on the map, the one near the Riverside substation that had the oil leak last quarter" /></Col>
    </Row>
    <Row label="molecule / disabled">
      <Col w={361}><CommentComposer avatar={{ initials: 'AL', type: 'black' }} /></Col>
      <Col w={361}><CommentComposer disabled /></Col>
    </Row>
    <Row label="@ mention picker (type @)">
      <Col w={361}><CommentComposer avatar={{ initials: 'AL', type: 'black' }} defaultValue="Thanks @"
        mentionables={[{ name: 'Lara Green', role: 'Planning engineer', avatar: { type: 'green' } }, { name: 'Maria Chen', role: 'Finance lead', avatar: { type: 'purple' } }]} /></Col>
    </Row>
  </> });

  const THREAD = [
    { id: 1, name: 'Kaelin Tristian', time: '7 days ago', avatar: { initials: 'KT', type: 'dark-pink' }, text: LOREM },
    { id: 2, name: 'Everett Botsford', time: '30 min ago', avatar: { initials: 'EB', type: 'yellow' }, text: '@Aubrey Larkin ' + LOREM, mentions: ['Aubrey Larkin'] },
    { id: 3, name: 'Aubrey Larkin', time: 'Just now', avatar: { initials: 'AL', type: 'black' }, text: LOREM, you: true },
  ];
  const ME = { name: 'Aubrey Larkin', avatar: { initials: 'AL', type: 'black' } };
  IFS_GALLERY.push({ name: 'CommentThread', figma: 'comment-popover-organism (260:88500)', render: () => <>
    <Row label="default / cooper / edit">
      <CommentThread defaultComments={THREAD} currentUser={ME} />
      <CommentThread defaultComments={THREAD.slice(0, 2)} currentUser={ME} cooperSuggestion={{ label: 'Let’s do it with Cooper' }} />
      <CommentThread number="#55" defaultComments={THREAD} currentUser={ME} editingId={3} />
    </Row>
    <Row label="resolved (⋯ = Unresolve / Copy link)"><CommentThread number="#52" defaultComments={THREAD} currentUser={ME} defaultResolved /></Row>
  </> });

  // UserCard and Collaborator are deprecated (owner Dec 14; each warns once): a row about one person is CollaboratorRow (patterns-collaboration).

  IFS_GALLERY.push({ name: 'FileCard', figma: 'file-card (1440:5465) (legacy)', render: () => <>
    {/* NEUTRAL refined (owner Dec 17): the first look names the parts; the real-looking names come later, in context */}
    <Row label="states / long name (middle truncation) + actions slot">
      <Col w={300}>
        <Card kind="file" name="File name.pdf" date="Date" onDownload={() => {}} />
        <Card kind="file" name="File name.pdf" date="Date" onDownload={() => {}} state="hover" />
        <Card kind="file" loading />
        <Card kind="file" name="File name.pdf" date="Date" error onDelete={() => {}} onRetry={() => {}} />
      </Col>
      <Col w={300}>
        <Card kind="file" name="A long file name that is cut in the middle.pdf" date="Date" onDownload={() => {}} />
        <Card kind="file" name="A long file name that is cut in the middle.pdf" date="Date" active
          actions={<IFS.Menu more label="More actions" items={[{ label: 'Download', icon: 'system-download' }, { label: 'Remove', icon: 'system-trash-delete', destructive: true }]} />} />
      </Col>
    </Row>
    <Row label="in context: a document on an investment">
      <Col w={300}>
        <Card kind="file" name="2025 Board Planning Presentation — Strategic Business Case.pdf" date="Jan 15, 2025" onDownload={() => {}} />
      </Col>
    </Row>
  </> });

  const ITEMS = [{ name: 'Version name', meta: 'Author · Date' }];
  IFS_GALLERY.push({ name: 'VersionCard', figma: 'version-card (2104:4022) (legacy)', render: () => <>
    <Row label="default / hover / loading">
      <Col w={376}><Card kind="version" items={ITEMS} /></Col>
      <Col w={376}><Card kind="version" items={ITEMS} state="hover" /></Col>
      <Col w={376}><Card kind="version" items={ITEMS} loading /></Col>
    </Row>
    <Row label="in context: a strategy version">
      <Col w={376}><Card kind="version" items={[{ name: '2025 Strategy v2', meta: 'A. Singh · No date set' }]} /></Col>
    </Row>
  </> });
}
