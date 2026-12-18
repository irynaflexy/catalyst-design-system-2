/* Evidence chain pattern showcase (Dec 17, owner): the button, the confidence bar, the drawer and its parts on their own, with no app
   around it. Generic content (a project's budget estimate in a planning app), part names for controls. Every visual is the real kit
   (IFS.*); drawn by assets/component-page.js. The drawer is drawn in place (floating={false}) inside a bounded box, never over the page. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};

  const FLAGGED = [
    { key: 'a', title: 'Vendor quotes.pdf', href: '#', finding: 'Cost risk rising', children: '“Three vendor quotes came in 18% over the first estimate.”' },
    { key: 'b', title: 'Resourcing plan.xlsx', href: '#', finding: 'Limited team capacity', children: '“The delivery team is fully booked until the third quarter.”' },
  ];
  const DECISIONS = [
    { key: 'c', title: 'Steering meeting notes.docx', href: '#', content: 'text', finding: 'Phased delivery agreed', children: 'Deliver the work in two phases so spend stays inside each year’s budget.' },
  ];
  const CONSIDERED = [
    { key: 'd', type: 'user', user: { name: 'Sam Lee', initials: 'SL', type: 'green' }, children: '“Waiting a year was ruled out: the cost would pass the budget.”' },
  ];
  const RATIONALE = [
    { title: 'Why it’s flagged', items: FLAGGED },
    { title: 'Decisions', items: DECISIONS },
    { title: 'Considered but not included', items: CONSIDERED },
  ];
  const C = ['var(--color-data-viz-categorical-1)', 'var(--color-data-viz-categorical-3)', 'var(--color-data-viz-categorical-5)', 'var(--color-data-viz-categorical-7)'];
  const EMPTY_BODY = 'There are too few comparable projects to compare fairly. Cooper won’t show a benchmark it can’t stand behind.';
  const BENCH = {
    description: 'Similar projects most often cover 5–10 sites, cost $3M–$6M and take 12–18 months.',
    summary: [{ label: 'Similar past projects', value: '340 projects' }, { label: 'Peer organizations', value: '27 organizations' }, { label: 'Typical cost range', value: '$3M–$6M' }, { label: 'Most common duration', value: '12–18 mo' }],
    scope: {
      label: 'Typical scope', value: '5–10 sites', yTitle: 'Number of projects', xTitle: 'Budget',
      legend: [{ label: '1–5 sites', color: C[0] }, { label: '5–10 sites', color: C[1] }, { label: '10–15 sites', color: C[2] }, { label: '15+ sites', color: C[3] }],
      columns: [['<$1M', [1, 8, 11, 8]], ['$1–3M', [15, 8, 45, 22]], ['$3–6M', [6, 10, 24, 34]], ['>$6M', [3, 13, 10, 10]]]
        .map(([label, v]) => ({ label, segments: [C[3], C[2], C[1], C[0]].map((color, i) => ({ value: v[i], color })) })),
    },
  };
  const NO_PEERS = { empty: true, emptyBody: EMPTY_BODY };

  const Narrow = ({ children, w }) => h('div', { style: { inlineSize: '100%', maxInlineSize: w || '22rem' } }, children);
  const Fit = ({ w, hgt, children }) => h('div', { style: { inlineSize: w + 'px', maxInlineSize: '100%', blockSize: hgt ? hgt + 'px' : undefined, flex: 'none', display: 'flex' } }, children);
  const drawer = p => h(I.EvidenceChainDrawer, { floating: false, value: 87, rationale: RATIONALE, benchmark: BENCH, onOpenChange: noop, ...p });
  const fit = p => h(Fit, { w: 380, hgt: 640 }, drawer(p));
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-300)' } }, ...kids);

  // A card with the evidence button in its header (the usual entry point)
  const card = (active, onClick) => h(I.DataVizCard, { title: 'Budget estimate', movable: false, onEditWithCooper: false, autoHeight: true,
    header: { draggable: false, slot: h(I.EvidenceButton, { active, onClick, label: 'Evidence chain: Budget estimate' }) } },
    h('div', { className: 't-body-l-regular', style: { padding: '0 var(--space-250) var(--space-250)', color: 'var(--color-text-soft)' } }, 'Cooper estimates $1.34M for Fleet renewal, from three vendor quotes and the resourcing plan.'));
  function ToggleButton() {
    const [on, setOn] = React.useState(false);
    return h(I.EvidenceButton, { active: on, onClick: () => setOn(!on), label: 'Evidence chain: Budget estimate' });
  }
  // Opened from a card: the card and the drawer in one bounded box, the drawer at the top end as on a page
  function FromCard() {
    const [open, setOpen] = React.useState(true);
    return h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: '640px', overflow: 'hidden', borderRadius: 'var(--radius-container)', background: 'var(--color-surface-canvas)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)' } },
      h('div', { style: { position: 'absolute', insetBlockStart: 'var(--space-300)', insetInlineStart: 'var(--space-300)', inlineSize: '420px', maxInlineSize: 'calc(100% - 440px)' } }, card(open, () => setOpen(!open))),
      open && h('div', { style: { position: 'absolute', insetBlockStart: 'var(--space-300)', insetBlockEnd: 'var(--space-300)', insetInlineEnd: 'var(--space-300)', inlineSize: '380px', display: 'flex' } },
        drawer({ open: true, onOpenChange: v => setOpen(!!v), style: { blockSize: '100%' } })));
  }
  const zone = v => { const z = I.evidenceZone(v); return h(I.Stack, { gap: '100' }, h(I.EvidenceStrength, { value: v, title: 'Budget estimate' }), h('span', { className: 't-body-m-regular', style: { color: 'var(--color-text-soft)' } }, `${z.label}: ${z.behaviour}`)); };
  const source = (p, text) => h(Narrow, null, h(I.SourceCard, text === undefined ? p : { ...p, children: text }));

  return {
    name: 'Evidence chain',
    rowsWide: true,
    rows: {
      types: [
        { name: 'Evidence button', code: '<IFS.EvidenceButton onClick={…} active={open} label="Evidence chain: Budget estimate" />', text: 'On every value Cooper wrote: at rest, expanded while its chain is open, and one to try.', render: () => row(h(I.EvidenceButton, { label: 'Evidence chain: Budget estimate', onClick: noop }), h(I.EvidenceButton, { active: true, label: 'Evidence chain: Budget estimate', onClick: noop }), h(ToggleButton)) },
        { name: 'In a card header', code: '<IFS.DataVizCard title="Budget estimate" header={{ slot: <IFS.EvidenceButton … /> }} />', text: 'The button sits at the end of the header of the card whose value it explains.', render: () => h(Narrow, { w: '28rem' }, card(false, noop)) },
        { name: 'Opened from a card', code: '{open && <IFS.EvidenceChainDrawer open onOpenChange={setOpen} value={87} rationale={…} benchmark={…} />}', text: 'The drawer floats over the content at the top end; the card’s button shows as expanded. ✕, Esc or the button closes it.', render: () => h(FromCard) },
        { name: 'Drawer, rationale', code: '<IFS.EvidenceChainDrawer floating={false} value={87} rationale={rationale} benchmark={benchmark} />', text: 'How sure Cooper is, then the sources and reasoning: why it’s flagged, decisions, what was considered.', render: () => fit({}) },
        { name: 'Drawer, peer benchmark', code: 'defaultTab="benchmark"', text: 'How the value compares with similar projects at peer organizations.', render: () => fit({ defaultTab: 'benchmark' }) },
        { name: 'Drawer, no peer data', code: 'benchmark={{ empty: true }}', text: 'Too few comparable projects: Cooper says so instead of guessing. The tab stays selectable.', render: () => fit({ defaultTab: 'benchmark', benchmark: NO_PEERS }) },
        { name: 'Confidence states', code: 'value={60} · value={87} · value={96}', text: 'Same layout at every level; only the marker and what Cooper does with the value change.', render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-400)', alignItems: 'flex-start' } },
          ...[60, 87, 96].map(v => h(Fit, { key: v, w: 380, hgt: 300 }, drawer({ value: v })))) },
        { name: 'Confidence bar', code: '<IFS.EvidenceStrength value={87} /> · IFS.evidenceZone(87)', text: 'Under 70% Low, 70–90% Medium, over 90% High confidence, always with the words.', render: () => h(Narrow, null, h(I.Stack, { gap: '500' }, zone(60), zone(87), zone(96))) },
        { name: 'Evidence section', code: '<IFS.EvidenceSection title="Why it’s flagged" items={sources} />', text: 'A titled group of source cards in the rationale, 8 apart under a top rule.', render: () => h(Narrow, null, h(I.EvidenceSection, { title: 'Why it’s flagged', items: FLAGGED })) },
        { name: 'Source: document quote', code: '<IFS.SourceCard title="Vendor quotes.pdf" href="…" finding="Cost risk rising">“…”</IFS.SourceCard>', text: 'A line quoted from a document, with what it led to first; the name opens the document.', render: () => source(FLAGGED[0]) },
        { name: 'Source: document summary', code: 'content="text"', text: 'A plain summary of what a source decided.', render: () => source(DECISIONS[0]) },
        { name: 'Source: person', code: 'type="user" user={{ name: "Sam Lee" }}', text: 'What a person said, with their avatar and name.', render: () => source(CONSIDERED[0]) },
        { name: 'Source: system record', code: 'icon={null} date="Mar 4, 2027"', text: 'A record from another system, named without a file icon, with the date it is from.', render: () => source({ title: 'Change log', icon: null, date: 'Mar 4, 2027' }, '4 scope changes in 90 days, against about 1 a quarter before.') },
        { name: 'Source: loading', code: 'loading', text: 'A skeleton while Cooper gathers the source.', render: () => source({ loading: true }) },
        { name: 'Peer benchmark', code: '<IFS.PeerBenchmark description="…" summary={summary} scope={scope} />', text: 'The benchmark tab on its own: summary rows and the spread of scope across peers.', render: () => h(Narrow, null, h(I.PeerBenchmark, BENCH)) },
        { name: 'Peer benchmark, empty', code: '<IFS.PeerBenchmark empty />', text: 'No action: nothing the person does fills it.', render: () => h(Narrow, null, h(I.PeerBenchmark, NO_PEERS)) },
      ],
    },
  };
})();
