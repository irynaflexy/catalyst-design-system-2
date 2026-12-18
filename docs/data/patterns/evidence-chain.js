/* Evidence chain pattern page (Dec 17 night, the component page layout; model: cooper.js). rows (variants / states): the button, the
   confidence bar, the panel and its parts, drawn live with the real kit by assets/component-page.js; generic content (a project's budget
   estimate). The chain is a docked panel (EvidenceChainPanel) everywhere except the map and the canvas, where it is the drawer
   (EvidenceChainDrawer, drawn in place with floating={false}). page: the words (read by tools/gen-pages.mjs in Node, plain data) plus the
   anatomy and do / don't pictures. Catalyst-specific content only in inContext. */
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
  const panel = p => h(I.EvidenceChainPanel, { value: 87, rationale: RATIONALE, benchmark: BENCH, onOpenChange: noop, style: { inlineSize: '100%', blockSize: '100%', display: 'flex' }, ...p });
  const fit = (p, hgt = 640) => h(Fit, { w: 380, hgt }, panel(p));
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-300)' } }, ...kids);

  // A card with the evidence button in its header (the usual entry point)
  const card = (active, onClick) => h(I.DataVizCard, { title: 'Budget estimate', movable: false, onEditWithCooper: false, autoHeight: true,
    header: { draggable: false, slot: h(I.EvidenceButton, { active, onClick, label: 'Evidence chain: Budget estimate' }) } },
    h('div', { className: 't-body-l-regular', style: { padding: '0 var(--space-250) var(--space-250)', color: 'var(--color-text-soft)' } }, 'Cooper estimates $1.34M for Fleet renewal, from three vendor quotes and the resourcing plan.'));
  function ToggleButton() {
    const [on, setOn] = React.useState(false);
    return h(I.EvidenceButton, { active: on, onClick: () => setOn(!on), label: 'Evidence chain: Budget estimate' });
  }
  // Opened from a card: the content and the docked panel side by side in one bounded box; the content shrinks beside the panel
  function FromCard() {
    const [open, setOpen] = React.useState(true);
    return h('div', { style: { display: 'flex', inlineSize: '100%', blockSize: '640px', overflow: 'hidden', borderRadius: 'var(--radius-container)', background: 'var(--color-surface-canvas)', boxShadow: 'inset 0 0 0 var(--border-width-default) var(--color-border-soft)' } },
      h('div', { style: { flex: '1 1 auto', minInlineSize: 0, padding: 'var(--space-300)' } }, card(open, () => setOpen(!open))),
      open && h('div', { style: { flex: 'none', inlineSize: '380px', maxInlineSize: '60%', display: 'flex' } },
        panel({ open: true, onOpenChange: v => setOpen(!!v) })));
  }
  const zone = v => { const z = I.evidenceZone(v); return h(I.Stack, { gap: '100' }, h(I.EvidenceStrength, { value: v, title: 'Budget estimate' }), h('span', { className: 't-body-m-regular', style: { color: 'var(--color-text-soft)' } }, `${z.label}: ${z.behaviour}`)); };
  const source = (p, text) => h(Narrow, null, h(I.SourceCard, text === undefined ? p : { ...p, children: text }));

  // In context: the workflow prototype's strip above the app is not product UI, so the shots hide it.
  const HIDE = "const st = document.querySelector('.strip'); if (st) st.style.display = 'none';";
  const OPEN = "const b = document.querySelector('[aria-label=\"Evidence chain: Executive summary\"]'); b && b.click(); await new Promise(r => setTimeout(r, 1000));";

  const PAGE = {
    overview: 'Cooper’s glass box: the sources and reasoning behind one value Cooper wrote, and how sure Cooper is. People check it before they rely on the value.',
    when: [
      'Every field, card or value Cooper filled in, at every confidence level.',
      'Showing what Cooper read: documents, people’s input and records from other systems.',
      'Comparing Cooper’s value with similar projects at peer organizations.',
    ],
    whenNot: [
      'Values people typed: they need no evidence.',
      'Opening a document: use [Documents](documents.html).',
      'Whether a whole record is ready to move on: use the [Readiness panel](readiness-panel.html).',
    ],
    variantsIntro: 'The button, the docked panel and the drawer, then the parts inside them.',
    statesIntro: 'Three confidence levels, no peer data, and a source still loading.',
    states: [
      '**Rationale:** never empty; Cooper only writes a value it has reasons for.',
    ],
    anatomy: {
      render: () => fit({}),
      edge: '.ifs-evidence-chain',
      marks: ['.ifs-panel__header', '.ifs-evidence', '.ifs-segmented', '.ifs-evidence-section__title', '.ifs-source-card'],
      parts: [
        { name: 'Header', text: '“Evidence chain” and ✕.' },
        { name: 'Confidence bar', text: 'How sure Cooper is, in words and a marker: Low, Medium or High confidence.' },
        { name: 'Tabs', text: 'Rationale | Peer benchmark. The choice stays while the chain is open.' },
        { name: 'Evidence section', text: 'Why it’s flagged, Decisions, Considered but not included.' },
        { name: 'Source card', text: 'What it led to first, then the quote or summary, then the source; the name opens it.' },
      ],
    },
    steps: [
      '**Open.** The evidence button on a value opens its chain; the button shows as expanded.',
      '**Switch.** Another value’s button switches the chain: one chain at a time.',
      '**Read.** Rationale first; Peer benchmark compares similar projects at peer organizations.',
      '**Close.** The same button, ✕ or Esc closes it, and focus goes back to the button.',
      '**What the level means.** Low: Cooper doesn’t apply the value, a person decides. Medium: Cooper fills it in and waits for a person. High: applied, and the chain stays available.',
    ],
    dd: [
      { kind: 'do', cap: 'Put the evidence button on every value Cooper wrote.', why: 'People can always check where a value came from.',
        render: () => h(Narrow, { w: '24rem' }, card(false, noop)) },
      { kind: 'dont', cap: 'Put it on values people typed.', why: 'There is nothing for Cooper to explain.' },
      { kind: 'do', cap: 'Show the button at every confidence level.', why: 'A high level still deserves a look.' },
      { kind: 'dont', cap: 'Hide the button because confidence is high.', why: 'People lose the way to check the values they rely on most.' },
      { kind: 'do', cap: 'Dock the panel beside the content; the drawer only on the map and canvas.', why: 'The value stays in view while people read why.' },
      { kind: 'dont', cap: 'Open it as a modal with a scrim, or float a drawer over a page.', why: 'It covers the value it explains.' },
    ],
    writing: [
      'Level words: Low confidence, Medium confidence, High confidence. Never Reject, Review or Approve: the bar says how sure Cooper is, not a decision.',
      'Section titles: “Why it’s flagged”, “Decisions”, “Considered but not included”.',
      'The button’s name says which value it explains: “Evidence chain: Budget estimate”.',
    ],
    placement: [
      'The evidence button sits at the end of the header of the card or panel whose value it explains.',
      'The panel docks at the end of the page, 380 wide; the content shrinks beside it. Opened from a side panel, it takes that panel’s place; closing it brings the panel back (rule 3.18).',
      'On the map and the canvas: the drawer, beside the node details panel, one `--layout-float-inset` in.',
      '**Narrow screens:** below 1024 the panel opens over the content (rule 3.19). The benchmark chart scrolls inside its section.',
    ],
    inContext: [
      { id: 'summary', view: 'review', title: 'From a summary', cap: 'The evidence button on the executive summary opens the chain in the docked panel, in the place of the Readiness panel.', alt: 'A Catalyst framework review page with the Evidence chain panel docked at the end, showing the confidence bar and the rationale.', run: HIDE + ' ' + OPEN },
      { id: 'benchmark', view: 'review', title: 'Peer benchmark', cap: 'The second tab compares the value with similar projects at peer organizations.', alt: 'The same page with the Evidence chain on its Peer benchmark tab: summary rows and a stacked bar chart.',
        run: HIDE + ' ' + OPEN + " const t = [...document.querySelectorAll('.ifs-evidence-chain button, .ifs-evidence-chain [role=radio], .ifs-evidence-chain [role=tab]')].find(x => /Peer benchmark/.test(x.textContent)); t && t.click(); await new Promise(r => setTimeout(r, 800));" },
    ],
    related: {
      patterns: ['readiness-panel', 'workflow', 'canvas', 'documents', 'cooper'],
      components: ['EvidenceButton', 'EvidenceChainPanel', 'EvidenceChainDrawer', 'EvidenceStrength', 'EvidenceSection', 'SourceCard', 'PeerBenchmark', 'SegmentedControl', 'DataVizCard'],
      later: ['Rate Cooper’s evidence'],
    },
    a11y: [
      'Esc closes the panel or drawer and focus goes back to its evidence button.',
      'The button’s accessible name says which value it explains (“Evidence chain: Budget estimate”).',
      'The level is in words as well as the marker (WCAG 1.4.1).',
      'On open, focus goes to the panel’s title (rule 9.17). Known gap: on the canvas the drawer still focuses its container.',
    ],
  };

  return {
    name: 'Evidence chain',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Evidence button', code: '<IFS.EvidenceButton onClick={…} active={open} label="Evidence chain: Budget estimate" />', text: 'On every value Cooper wrote: at rest, expanded while its chain is open, and one to try.', render: () => row(h(I.EvidenceButton, { label: 'Evidence chain: Budget estimate', onClick: noop }), h(I.EvidenceButton, { active: true, label: 'Evidence chain: Budget estimate', onClick: noop }), h(ToggleButton)) },
        { name: 'In a card header', code: '<IFS.DataVizCard title="Budget estimate" header={{ slot: <IFS.EvidenceButton … /> }} />', text: 'The button sits at the end of the header of the card whose value it explains.', render: () => h(Narrow, { w: '28rem' }, card(false, noop)) },
        { name: 'Opened from a card', code: '<AppShell panel={open && <IFS.EvidenceChainPanel open onOpenChange={setOpen} value={87} rationale={…} benchmark={…} />}>…</AppShell>', text: 'The chain docks at the end and the content shrinks beside it; the card’s button shows as expanded. The button, ✕ or Esc closes it.', render: () => h(FromCard) },
        { name: 'Panel, rationale', code: '<IFS.EvidenceChainPanel value={87} rationale={rationale} benchmark={benchmark} />', text: 'How sure Cooper is, then the sources and reasoning: why it’s flagged, decisions, what was considered.', render: () => fit({}) },
        { name: 'Panel, peer benchmark', code: 'defaultTab="benchmark"', text: 'How the value compares with similar projects at peer organizations.', render: () => fit({ defaultTab: 'benchmark' }) },
        { name: 'Drawer, map and canvas', code: '<IFS.EvidenceChainDrawer value={87} rationale={rationale} benchmark={benchmark} />', text: 'On the map and the canvas only: the same content in the drawer, beside the node details panel.', render: () => h(Fit, { w: 380, hgt: 640 }, drawer({})) },
        { name: 'Confidence bar', code: '<IFS.EvidenceStrength value={87} /> · IFS.evidenceZone(87)', text: 'Under 70% Low, 70–90% Medium, over 90% High confidence, always with the words.', render: () => h(Narrow, null, h(I.Stack, { gap: '500' }, zone(60), zone(87), zone(96))) },
        { name: 'Evidence section', code: '<IFS.EvidenceSection title="Why it’s flagged" items={sources} />', text: 'A titled group of source cards in the rationale, 8 apart under a top rule.', render: () => h(Narrow, null, h(I.EvidenceSection, { title: 'Why it’s flagged', items: FLAGGED })) },
        { name: 'Source: document quote', code: '<IFS.SourceCard title="Vendor quotes.pdf" href="…" finding="Cost risk rising">“…”</IFS.SourceCard>', text: 'A line quoted from a document, with what it led to first; the name opens the document.', render: () => source(FLAGGED[0]) },
        { name: 'Source: document summary', code: 'content="text"', text: 'A plain summary of what a source decided.', render: () => source(DECISIONS[0]) },
        { name: 'Source: person', code: 'type="user" user={{ name: "Sam Lee" }}', text: 'What a person said, with their avatar and name.', render: () => source(CONSIDERED[0]) },
        { name: 'Source: system record', code: 'icon={null} date="Mar 4, 2027"', text: 'A record from another system, named without a file icon, with the date it is from.', render: () => source({ title: 'Change log', icon: null, date: 'Mar 4, 2027' }, '4 scope changes in 90 days, against about 1 a quarter before.') },
        { name: 'Peer benchmark', code: '<IFS.PeerBenchmark description="…" summary={summary} scope={scope} />', text: 'The benchmark tab on its own: summary rows and the spread of scope across peers.', render: () => h(Narrow, null, h(I.PeerBenchmark, BENCH)) },
      ],
      states: [
        { name: 'Confidence states', code: 'value={60} · value={87} · value={96}', text: 'Same layout at every level; only the marker and what Cooper does with the value change.', render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-400)', alignItems: 'flex-start' } },
          ...[60, 87, 96].map(v => h(Fit, { key: v, w: 380, hgt: 300 }, panel({ value: v })))) },
        { name: 'Panel, no peer data', code: 'benchmark={{ empty: true }}', text: 'Too few comparable projects: Cooper says so instead of guessing. The tab stays selectable.', render: () => fit({ defaultTab: 'benchmark', benchmark: NO_PEERS }) },
        { name: 'Source: loading', code: 'loading', text: 'A skeleton while Cooper gathers the source.', render: () => source({ loading: true }) },
        { name: 'Peer benchmark, empty', code: '<IFS.PeerBenchmark empty />', text: 'No action: nothing the person does fills it.', render: () => h(Narrow, null, h(I.PeerBenchmark, NO_PEERS)) },
      ],
    },
    page: PAGE,
  };
})();
