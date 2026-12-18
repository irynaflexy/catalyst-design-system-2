/* Cooper pattern showcase (Dec 17, owner): every part of the Cooper pattern on its own, with no app around it. Generic content
   (an investment-planning app: projects, budgets, owners), part names for controls. Every visual is the real kit (IFS.*);
   drawn by assets/component-page.js. Things that float in a corner get a sized, relative box. */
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

  return {
    name: 'Cooper',
    rowsWide: true,
    rows: {
      types: [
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
        { name: 'New chat', code: '<IFS.ChatFullPanel newChat prompts={[…]} />',
          text: 'An empty chat suggests questions to start with.',
          render: () => h(I.ChatFullPanel, Object.assign({ newChat: true, prompts: ['What changed this week?', 'Summarize the risks'], style: { blockSize: '26rem' } }, panelProps)) },
        { name: 'Question and answer', code: '<IFS.UserMessage>…</IFS.UserMessage>\n<IFS.CooperMessage status="answered" text="…" metrics={[…]} sources={[…]} followUps={[…]} />',
          text: 'The person’s question, then Cooper’s answer with its figures, the sources it used and follow-up questions.',
          render: () => max(stack(
            h('div', { style: { alignSelf: 'flex-end' } }, h(I.UserMessage, null, Q)),
            h(I.CooperMessage, { status: 'answered', text: A, metrics: [{ category: 'Over budget', value: '$1.9M' }, { category: 'Projects', value: '3' }], sources: [{ label: 'Q3 budget report' }], followUps: ['Show Fleet renewal', 'Which projects are under budget?'], onFollowUp: noop })), '28rem') },
        { name: 'Answer in progress', code: 'status="analyzing" step={…}  ·  status="streaming"  ·  status="error"',
          text: 'Cooper shows the step it is running, then streams the answer; if it fails, Try again.',
          render: () => max(stack(
            h(I.CooperMessage, { status: 'analyzing', step: { n: 2, total: 3, label: 'Checking project budgets' } }),
            h(Streaming),
            h(I.CooperMessage, { status: 'error', onRetry: noop })), '28rem') },
        { name: 'Answer cards', code: '<IFS.ChatCard title="…" badges={[…]} meta={[…]} />  ·  type="metric"  ·  <IFS.ChatLink>  ·  <IFS.Attachment>',
          text: 'What Cooper answers with: a saved result, one figure, a follow-up or numbered source, and attached files.',
          render: () => max(stack(
            h(I.ChatCard, { title: 'Fleet renewal – phased', badges: ['PRJ-1024'], meta: ['$3.2M', '2 yr', 'saved 9:40 AM'], onClick: noop }),
            h('div', { style: { inlineSize: '14rem' } }, h(I.ChatCard, { type: 'metric', category: 'Cost savings', value: '28–35%' })),
            h(I.ChatLink, { onClick: noop }, 'Which projects have no owner?'),
            h(I.ChatLink, { type: 'source', number: 1 }, 'Q3 budget report'),
            line(h(I.Attachment, { name: 'Cost estimate.xlsx', meta: 'XLSX · 1 MB', onRemove: noop }), h(I.Attachment, { name: 'Q3 budget review.pdf', meta: 'PDF · 240 KB' }))), '26rem') },
        { name: 'Recommendations window', code: '<IFS.AgentWindow text="…" onAsk={…} onClose={…}>\n  <IFS.RecommendationGroup title="Cost savings">…</IFS.RecommendationGroup>\n</IFS.AgentWindow>',
          text: 'The chip opens Cooper’s recommendations; each one names the change it makes, and nothing changes until the person confirms.',
          render: () => h(I.AgentWindow, { text: 'I found 2 recommendations that could lower cost this year.', onAsk: noop, onClose: noop, secondaryAction: { label: 'Secondary button' } }, recs()) },
        { name: 'History', code: '<IFS.HistoryPanel chats={chats} folders={folders} smart={…} activeChatId="c1" />',
          text: 'Earlier chats by when they were used, the person’s folders and the smart folders, beside the chat.',
          render: () => history() },
        { name: 'Cooper in a field', code: '<IFS.TextArea cooper cooperWriting={…} />  ·  <IFS.Button type="cooper">',
          text: 'Cooper drafts the text into a field; the mark stays until the person edits it.',
          render: () => field() },
      ],
    },
  };
})();
