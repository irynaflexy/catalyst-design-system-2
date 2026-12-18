/* Cooper pattern page (Dec 17 night, owner: the component page layout; the model page for every pattern). Two halves:
   - rows (variants / sizes / states): every part of the pattern on its own, drawn live with the real kit by assets/component-page.js.
     Generic content (an investment-planning app: projects, budgets, owners), part names for controls; Cooper stays Cooper.
   - page: the words of the page (read by tools/gen-pages.mjs in Node, so keep them plain data) plus the few pictures pattern-page.js
     draws (anatomy, do / don't). Catalyst-specific content only in inContext (real screens from the prototype).
   Things that float in a corner get a sized, relative box. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const max = (node, w) => h('div', { style: { inlineSize: '100%', maxInlineSize: w } }, node);
  const box = (node, block) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: block } }, node);
  const line = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-400)' } }, ...kids);
  const stack = (...kids) => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-300)', inlineSize: '100%' } }, ...kids);

  const Q = 'Which projects are over budget this quarter?';
  const A = 'Three projects are over budget, by $1.9M in total. Fleet renewal accounts for most of it.';
  // The streaming answer types itself, word by word, and starts again after a pause, so the example shows the motion (reduced motion: half shown, still)
  function Streaming() {
    const words = A.split(' '), still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [n, setN] = React.useState(still ? Math.ceil(words.length / 2) : 1);
    React.useEffect(() => { if (still) return undefined; const t = setInterval(() => setN(k => (k >= words.length + 8 ? 1 : k + 1)), 160); return () => clearInterval(t); }, []);
    return h(I.CooperMessage, { status: 'streaming', text: A, streamed: words.slice(0, Math.min(n, words.length)).join(' ').length });
  }
  const convo = () => [
    h(I.UserMessage, { key: 'u' }, Q),
    h(I.CooperMessage, { key: 'c', status: 'answered', text: A, followUps: ['Show Fleet renewal'], onFollowUp: noop }),
  ];
  const panelProps = { type: 'text', onSend: noop, onNewChat: noop, onHistory: noop, onResize: noop, onClose: noop };

  const impact = [{ label: 'Total budget', value: '$1.24M', delta: '0.2%' }, { label: 'Projects on track', value: '94%', delta: '3%' }];
  const recs = () => h(I.RecommendationGroup, { title: 'Cost savings' },
    h(I.RecommendationItem, { title: 'Consolidate vendor contracts', description: 'Lowers annual operating cost across the portfolio.', impact, action: { label: 'Action' } }),
    h(I.RecommendationItem, { title: 'Delay the office upgrade', description: 'Frees budget for higher-priority projects this year.', impact, action: { label: 'Action' } }));

  const chats = [
    { id: 'c1', title: 'Q3 budget review', time: '3h ago', group: 'today' },
    { id: 'c2', title: 'Fleet renewal risks', time: '6h ago', group: 'today' },
    { id: 'c3', title: 'Vendor cost options', time: '3d ago', group: 'week' },
    { id: 'c4', title: 'Spend summary', time: 'Mar 26', group: 'earlier' },
  ];
  const folders = [{ id: 'f1', name: 'Budget planning', count: 4, icon: 'chat-folder' }, { id: 'f2', name: 'Board prep', count: 2, icon: 'system-briefcase' }];
  const history = () => h('div', { className: 'ifs-cooper-surface', style: { blockSize: '30rem', borderRadius: 'var(--radius-floating-l)', overflow: 'hidden', display: 'flex' } },
    h(I.HistoryPanel, { chats, folders, smart: { reminders: 2, recommendations: 3, trash: 1 }, activeChatId: 'c1', onOpenChat: noop, onNewChat: noop, onSearch: noop, onOpenFolder: noop, onCollapse: noop, onChatMore: noop, onFolderMore: noop }));

  const DRAFT = 'Replaces 40 delivery vans with electric models over two years, cutting fuel and maintenance cost.';
  const field = () => max(stack(
    h(I.TextArea, { size: 'm', label: 'Description', defaultValue: DRAFT, cooper: true, onCooperChange: noop, style: { inlineSize: '100%' } }),
    h(I.Button, { type: 'cooper', size: 's' }, 'Redraft with Cooper')), '28rem');

  // The anatomy picture: the floating window with one question and its answer.
  const anatomyWindow = () => h(I.ChatCompactPanel, Object.assign({ title: 'Q3 budget review' }, panelProps),
    h(I.UserMessage, { key: 'u' }, 'Which projects are over budget?'),
    h(I.CooperMessage, { key: 'c', status: 'answered', text: 'Three projects, by $1.9M in total.', followUps: ['Show the largest'], onFollowUp: noop }));

  const PAGE = {
    overview: 'Cooper is the AI assistant on every screen where people work. It answers questions about what is on the screen, runs steps for them and suggests changes. It never changes anything until the person confirms.',
    when: [
      'Questions about what is on this screen: “Which projects are over budget?”',
      'Suggested changes to a record, as recommendations people accept or decline.',
      'Drafting text into a field, such as a description.',
    ],
    whenNot: [
      'Results that belong on the page: show them in the page’s own table, chart or panel.',
      'Finding records across the product: use [Global search](global-search.html).',
      'Messages from the system or other people: use [Notifications](notifications.html).',
    ],
    variantsIntro: 'Three ways in (the orb, the recommendations chip and Cooper in a field) and what opens from them.',
    sizesIntro: 'One chat in three sizes. People move between them with the resize button; ✕ closes the chat back to the orb.',
    statesIntro: 'An empty chat, and an answer while Cooper works.',
    states: [
      '**No recommendations:** the chip is hidden.',
      '**Stopped:** the answer shows “Stopped” with Regenerate.',
      '**Offline:** the kit’s offline note in the chat.',
      '**Read-only:** Cooper still answers, but the recommendations window doesn’t offer changes the person can’t make.',
    ],
    anatomy: {
      render: anatomyWindow,
      edge: '.ifs-chat-panel',
      marks: ['.ifs-chat-header', '.ifs-user-msg__bubble', '.ifs-cooper-msg__text', '.ifs-chat-link', '.ifs-chat-panel__bottom'],
      parts: [
        { name: 'Header', text: 'The chat’s title, then new chat, history, resize and close, in that order.' },
        { name: 'Question', text: 'What the person asked, on the end side.' },
        { name: 'Answer', text: 'Streams in with its steps, then the text, its figures and the sources Cooper used.' },
        { name: 'Follow-ups', text: 'Questions to ask next. One click sends them.' },
        { name: 'Input', text: 'Type, speak or attach a file. Voice and text swap in place.' },
      ],
    },
    steps: [
      '**Ask.** The orb (or Ctrl+. / ⌘.) opens the chat bar, listening. Type, speak or pick a prompt: the chat grows into the floating window and the answer streams in.',
      '**Resize.** “Expand to sidebar” docks the chat at the end of the page; “Collapse to floating window” brings it back.',
      '**Look back.** The history button opens past chats beside the chat: pin, rename, move to a folder or delete. Deleted chats stay in Trash for 30 days.',
      '**Act on recommendations.** The chip closes the chat and opens the recommendations window. The button names the change (“Add objective”); a snackbar confirms it with Undo.',
      '**Keep a record.** Every recommendation stays in the Recommendations folder with what happened: added, declined or undone (rule 8.60).',
    ],
    dd: [
      { kind: 'do', cap: 'Let people confirm every change.', why: 'The button names the change; nothing happens until it is pressed.',
        render: () => max(h(I.AgentWindow, { text: 'I found 1 recommendation that could lower cost this year.', onAsk: noop, onClose: noop },
          h(I.RecommendationGroup, { title: 'Cost savings' }, h(I.RecommendationItem, { title: 'Consolidate vendor contracts', description: 'Lowers annual operating cost.', defaultExpanded: true, action: { label: 'Consolidate contracts' } }))), '24rem') },
      { kind: 'dont', cap: 'Let Cooper apply anything on its own.', why: 'Trust comes from control: a change people didn’t ask for undoes it.' },
      { kind: 'do', cap: 'Show what Cooper read: its steps and sources.', why: 'People can check the answer.',
        render: () => max(h(I.CooperMessage, { status: 'answered', text: A, sources: [{ label: 'Q3 budget report' }] }), '24rem') },
      { kind: 'dont', cap: 'Show an answer with no way to check it.', why: 'An answer without sources can’t be trusted.',
        render: () => max(h(I.CooperMessage, { status: 'answered', text: A }), '24rem') },
      { kind: 'do', cap: 'Keep one Cooper window open at a time.', why: 'The chip closes the chat before the recommendations window opens.' },
      { kind: 'dont', cap: 'Open the chat and the recommendations window together.', why: 'Two Cooper windows compete for the same corner.' },
    ],
    writing: [
      'Prompts are real questions people ask (“What hasn’t been updated in a while?”), never “Ask anything about…” (rule 8.46).',
      'Buttons name the change (“Add objective”), never OK or Apply.',
      'Snackbars after a change: past tense, object first (“Objective added”).',
      'History times are relative (“2 hours ago”, “yesterday”); older ones are dates (rule 8.30).',
    ],
    placement: [
      '**Inside a record:** the orb and prompts sit in the context bar at the bottom; the recommendations chip sits in the record’s header.',
      '**On a page with no record:** the orb and up to two prompts float in the end-bottom corner, the same place on every screen.',
      'The chat bar, the floating window and the sidebar sit `--space-400` from the window edge and `--space-400` above the context bar, so the chat stands out from the page.',
      'Cooper in a field: the Cooper button sits under the field it writes into.',
      '**Narrow screens:** the sidebar becomes the floating window, and the floating window fills the width with the page margin around it.',
    ],
    inContext: [
      { id: 'record', view: 'record', title: 'A page inside a record', cap: 'The orb and prompts in the context bar, and the recommendations chip in the header.', alt: 'A record page in Catalyst: the context bar at the bottom holds the Cooper orb and two prompts; the header shows a recommendations chip.' },
      { id: 'chat', view: 'record', title: 'Asking about the record', cap: 'A prompt opens the floating window above the context bar, and the answer streams in with its sources.', alt: 'The same record page with the Cooper floating window open in the bottom end corner, showing a question and Cooper’s answer.',
        run: "const b = [...document.querySelectorAll('button')].find(x => /updated in a while/.test(x.textContent)); b && b.click(); await new Promise(r => setTimeout(r, 7000));" },
    ],
    related: {
      patterns: ['global-search', 'notifications', 'comments', 'evidence-chain', 'app-shell'],
      components: ['FtaButton', 'PromptButton', 'CooperChip', 'ChatCollapsedBar', 'ChatCompactPanel', 'ChatFullPanel', 'CooperMessage', 'UserMessage', 'HistoryPanel', 'AgentWindow', 'ContextBar', 'TextArea'],
      later: ['Copy Cooper’s answer', 'A separate privacy / EU AI Act notice', 'Rating an answer', '“Ask Cooper to explain” on selected text', 'Jump to latest in a long chat'],
    },
    a11y: [
      'Every way in is a named kit button. Ctrl+. / ⌘. opens the chat bar.',
      'Esc closes a Cooper window and returns focus to what opened it.',
      'The chat and the recommendations window are labelled regions. Focus moves into them only when the person opens them.',
      'Cooper’s mark on a field is a ring plus text, not colour alone. The done label is announced when the draft finishes.',
      'Known gap: new answers are not announced to screen readers yet (WCAG 4.1.3).',
    ],
  };

  return {
    name: 'Cooper',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Orb and prompts', code: '<IFS.CooperFloat prompts={[…]} onPrompt={…} onCooper={…} />',
          text: 'The way in on a page with no record: the orb and up to two prompts float in the end corner of the page.',
          render: () => box(h(I.CooperFloat, { prompts: ['Compare to last year', 'What changed this week?'], onPrompt: noop, onCooper: noop, cooperIndicator: true }), '7rem') },
        { name: 'Orb', code: '<IFS.FtaButton onClick={…} />  ·  indicator={false}  ·  stroke={false}',
          text: 'The Cooper button on its own: the dot says Cooper has something new; the bare sphere goes on a black surface.',
          render: () => line(h(I.FtaButton, { tooltip: false, onClick: noop }), h(I.FtaButton, { tooltip: false, indicator: false }), h(I.FtaButton, { tooltip: false, stroke: false })) },
        { name: 'Prompt buttons', code: '<IFS.PromptButton size="m">Compare to last quarter</IFS.PromptButton>',
          text: 'Suggested questions that send straight to Cooper: M next to the orb, L in an empty chat.',
          render: () => line(h(I.PromptButton, { size: 'm', onClick: noop }, 'Compare to last quarter'), h(I.PromptButton, { size: 'l', onClick: noop }, 'What changed this week?')) },
        { name: 'Recommendations chip', code: '<IFS.CooperChip onClick={…}>3 recommendations</IFS.CooperChip>',
          text: 'In a record’s header: how many recommendations are waiting. Hidden when there are none.',
          render: () => line(h(I.CooperChip, { onClick: noop }, '3 recommendations'), h(I.CooperChip, { selected: true }, '3 recommendations')) },
        { name: 'Recommendations window', code: '<IFS.AgentWindow text="…" onAsk={…} onClose={…}>\n  <IFS.RecommendationGroup title="Cost savings">…</IFS.RecommendationGroup>\n</IFS.AgentWindow>',
          text: 'The chip opens Cooper’s recommendations; each one names the change it makes, and nothing changes until the person confirms.',
          render: () => h(I.AgentWindow, { text: 'I found 2 recommendations that could lower cost this year.', onAsk: noop, onClose: noop, secondaryAction: { label: 'Secondary button' } }, recs()) },
        { name: 'History', code: '<IFS.HistoryPanel chats={chats} folders={folders} smart={…} activeChatId="c1" />',
          text: 'Earlier chats by when they were used, the person’s folders and the smart folders, beside the chat.',
          render: () => history() },
        { name: 'Answer cards', code: '<IFS.ChatCard title="…" badges={[…]} meta={[…]} />  ·  type="metric"  ·  <IFS.ChatLink>  ·  <IFS.Attachment>',
          text: 'What Cooper answers with: a saved result, one figure, a follow-up or numbered source, and attached files.',
          render: () => max(stack(
            h(I.ChatCard, { title: 'Fleet renewal – phased', badges: ['PRJ-1024'], meta: ['$3.2M', '2 yr', 'saved 9:40 AM'], onClick: noop }),
            h('div', { style: { inlineSize: '14rem' } }, h(I.ChatCard, { type: 'metric', category: 'Cost savings', value: '28–35%' })),
            h(I.ChatLink, { onClick: noop }, 'Which projects have no owner?'),
            h(I.ChatLink, { type: 'source', number: 1 }, 'Q3 budget report'),
            line(h(I.Attachment, { name: 'Cost estimate.xlsx', meta: 'XLSX · 1 MB', onRemove: noop }), h(I.Attachment, { name: 'Q3 budget review.pdf', meta: 'PDF · 240 KB' }))), '26rem') },
        { name: 'Cooper in a field', code: '<IFS.TextArea cooper cooperWriting={…} />  ·  <IFS.Button type="cooper">',
          text: 'Cooper drafts the text into a field; the mark stays until the person edits it.',
          render: () => field() },
      ],
      sizes: [
        { name: 'Chat bar', code: '<IFS.ChatCollapsedBar type="voice" onSend={…} onTypeChange={…} onAttach={…} />',
          text: 'The orb opens the bar, listening: a quick question without leaving the page. The keyboard switches to text.',
          render: () => stack(
            max(h(I.ChatCollapsedBar, { type: 'voice', onSend: noop, onTypeChange: noop, onAttach: noop, style: { inlineSize: '100%' } }), '20rem'),
            max(h(I.ChatCollapsedBar, { type: 'text', onSend: noop, onTypeChange: noop, onAttach: noop, style: { inlineSize: '100%' } }), '20rem')) },
        { name: 'Floating window', code: '<IFS.ChatCompactPanel type="text" title="Q3 budget review" onSend={…} onResize={…} onClose={…}>…</IFS.ChatCompactPanel>',
          text: 'Once a conversation starts, the chat grows into a floating window in the corner.',
          render: () => h(I.ChatCompactPanel, Object.assign({ title: 'Q3 budget review' }, panelProps), convo()) },
        { name: 'Sidebar', code: '<IFS.ChatFullPanel type="text" title="Q3 budget review" onHistory={…} onResize={…} onClose={…}>…</IFS.ChatFullPanel>',
          text: 'Expand to sidebar for a longer conversation; it docks at the end of the page.',
          render: () => h(I.ChatFullPanel, Object.assign({ title: 'Q3 budget review', style: { blockSize: '32rem' } }, panelProps), convo()) },
      ],
      states: [
        { name: 'New chat', code: '<IFS.ChatFullPanel newChat prompts={[…]} />',
          text: 'An empty chat suggests questions to start with.',
          render: () => h(I.ChatFullPanel, Object.assign({ newChat: true, prompts: ['What changed this week?', 'Summarize the risks'], style: { blockSize: '26rem' } }, panelProps)) },
        { name: 'Answer in progress', code: 'status="analyzing" step={…}  ·  status="streaming"  ·  status="error"',
          text: 'Cooper shows the step it is running, then streams the answer; if it fails, Try again.',
          render: () => max(stack(
            h(I.CooperMessage, { status: 'analyzing', step: { n: 2, total: 3, label: 'Checking project budgets' } }),
            h(Streaming),
            h(I.CooperMessage, { status: 'error', onRetry: noop })), '28rem') },
      ],
    },
    page: PAGE,
  };
})();
