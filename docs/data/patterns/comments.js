/* Comments pattern page (Dec 17 night: the component page layout, cooper.js is the model). Commenting on any screen, canvas or not.
   - rows (variants / states): every part on its own, drawn live with the real kit by assets/component-page.js.
     Generic content (comments on a project), part names for controls.
   - page: the words of the page (read by tools/gen-pages.mjs) plus the anatomy and do / don't pictures (pattern-page.js).
     Catalyst content only in inContext (real screens from the prototype). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const AK = { initials: 'AK', type: 'dark-pink' }, SL = { initials: 'SL', type: 'green' }, RC = { initials: 'RC', type: 'yellow' }, JP = { initials: 'JP', type: 'blue' };
  const ME = { name: 'Jordan Patel', avatar: JP };
  const PEOPLE = [
    { name: 'Alex Kim', role: 'Portfolio analyst', avatar: AK },
    { name: 'Sam Lee', role: 'Finance lead', avatar: SL },
    { name: 'Riley Chen', role: 'Reviewer', avatar: RC },
  ];
  const preview = { name: 'Alex Kim', time: '2 days ago', text: 'Can we move the start date to Q2?', replies: '2 replies' };
  const canvas = (kids, minH = 120) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 'var(--space-700)', padding: 'var(--space-500)', minBlockSize: minH + 'px',
    inlineSize: '100%', boxSizing: 'border-box', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-canvas)' } }, kids);
  const labelled = (label, node) => h('div', { key: label, style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-200)' } },
    node, h('span', { className: 't-body-s-regular', style: { color: 'var(--color-text-softer)' } }, label));
  const col = (w, kids) => h('div', { style: { inlineSize: w, maxInlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-300)' } }, kids);

  const C = [
    { id: 'a', name: 'Alex Kim', time: '2 days ago', avatar: AK, text: 'Can we move the start date to Q2?' },
    { id: 'b', name: 'Sam Lee', time: '1 hour ago', avatar: SL, text: '@Jordan Patel the supplier confirmed the new date.', mentions: ['Jordan Patel'] },
  ];
  function Callout({ start, cooperSuggestion }) {
    const [t, setT] = React.useState(start);
    return h(I.CommentCallout, { thread: t, currentUser: ME, people: PEOPLE, cooperSuggestion, onClose: noop,
      onCommentsChange: cm => setT(Object.assign({}, t, { comments: cm })), onResolve: () => setT(Object.assign({}, t, { resolved: true })), onUnresolve: () => setT(Object.assign({}, t, { resolved: false })) });
  }
  const thread = extra => Object.assign({ id: 't42', number: '#42', comments: C }, extra);

  const cm = (name, avatar, time, text) => [{ id: 'a', name, avatar, time, text }];
  const THREADS = [
    { id: 't42', number: '#42', place: 'Budget', type: 'action', unread: true, comments: cm('Alex Kim', AK, '2 days ago', 'Can we move the start date to Q2?') },
    { id: 't41', number: '#41', place: 'Schedule', type: 'question', unread: true, comments: cm('Sam Lee', SL, '3 days ago', 'Should the contingency be 10% or 15%?') },
    { id: 't40', number: '#40', place: 'Overview', type: 'info', comments: cm('Riley Chen', RC, '1 week ago', 'Costs now match the vendor quote.') },
    { id: 't39', number: '#39', place: 'Budget', type: 'info', resolved: true, comments: cm('Sam Lee', SL, '2 weeks ago', 'The budget split is updated.') },
  ];
  const panel = p => h('div', { style: { inlineSize: '24rem', maxInlineSize: '100%', blockSize: '30rem', display: 'flex', flexDirection: 'column', flex: 'none' } },
    h(I.CommentsPanel, Object.assign({ threads: THREADS, currentUser: ME, onOpen: noop, onResolve: noop, onUnresolve: noop, onClose: noop, style: { flex: '1 1 auto', minBlockSize: 0 } }, p)));

  const card = (p, text = 'Can we move the start date to Q2?') => h(I.CommentDrawerCard, Object.assign({ type: 'read', number: '#42', place: 'Budget', name: 'Alex Kim', time: '2 days ago', avatar: AK,
    onResolve: noop, menu: [{ copy: true }] }, p), text);

  // Comment mode on a page area: the comment cursor and the pins on their spots.
  function Layer() {
    const [pins, setPins] = React.useState([{ id: 'p1', x: 210, y: 40, type: 'read', avatars: [AK], label: 'Comment by Alex Kim' }, { id: 'p2', x: 330, y: 120, type: 'unread', avatars: [SL, RC], label: 'Comment by Sam Lee' }]);
    return h('div', { style: { inlineSize: '30rem', maxInlineSize: '100%', paddingBlockStart: 'var(--space-700)' } },
      h(I.CommentLayer, { active: true, onActiveChange: noop, pins, onPlace: pt => setPins(ps => ps.concat([{ id: 'p' + (ps.length + 1), x: pt.x, y: pt.y, type: 'unread', avatars: [JP] }])) },
        h(I.Card, { title: 'Fleet renewal', description: 'Replace 40 delivery vans with electric models by Q4. Budget $4.2M, owner Alex Kim.', style: { minBlockSize: '10rem' } })));
  }

  // Anatomy: the comment button, a pin on its spot and the open thread beside it.
  const anatomy = () => h('div', { 'data-anat': '', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'var(--space-700)', marginInlineStart: 'var(--space-700)' } },
    h('div', { key: 'l', style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-700)', paddingBlockStart: 'var(--space-200)' } },
      h(I.CommentButton, { hasNew: true, onClick: noop }),
      h(I.CommentPin, { type: 'read', avatars: [AK, SL], label: 'Comment #42 by Alex Kim' })),
    col('22rem', [h(Callout, { key: 'c', start: thread() })]));

  const PAGE = {
    overview: 'Threaded comments pinned to the spot they are about: a section, a table row or a node on a canvas. They work the same on every screen, so the next person sees the talk in place.',
    when: [
      'People review something together and the talk belongs to one part of it.',
      'Someone has to change something before review: mark the thread Action required.',
      'A question or a note for others on the record.',
    ],
    whenNot: [
      'A chat with the assistant: use [Cooper](cooper.html).',
      'Changes the system or people made: use [Activity](activity.html).',
      'Approving or sending for review: use [Workflow](workflow.html).',
      'Messages that are not about one spot: use [Notifications](notifications.html).',
    ],
    variantsIntro: 'The ways in (the comment button and comment mode), the pins, the thread and the Comments panel.',
    statesIntro: 'A finished thread, and a record with nothing left open.',
    states: [
      '**No comments yet:** the panel’s empty state; no pins on the screen.',
      '**Search without a match:** “No results for …” with a suggestion.',
      '**Read-only:** threads can be read and replied to; comment mode is off.',
      '**Loading:** pins appear with the content they sit on.',
    ],
    anatomy: {
      render: anatomy,
      edge: '[data-anat]',
      marks: ['.ifs-dot-button--comment', '.ifs-cpin', '.ifs-thread__header', '.ifs-comment', '.ifs-composer'],
      parts: [
        { name: 'Comment button', text: 'In the header: turns on comment mode and opens the panel. The dot means unread comments.' },
        { name: 'Pin', text: 'One per thread, on its spot. Blue unread, glass read, copper written by Cooper.' },
        { name: 'Thread header', text: 'The number, Resolve, ⋯ (Copy link) and close.' },
        { name: 'Comment', text: 'Author, time and text. A Cooper reply shows Cooper’s avatar inside the person’s thread.' },
        { name: 'Composer', text: 'Reply by text or voice, or let Cooper draft it. @ mentions a person.' },
      ],
    },
    steps: [
      '**Turn on comment mode.** The comment button or C: the pointer becomes the comment cursor and the panel opens.',
      '**Place a pin.** Click a spot, or Tab to an item and press Enter. Type, @ someone if they need to know, press Enter.',
      '**Open a thread.** A pin opens its thread beside it; a panel card takes people to the pin. One thread is open at a time; Esc closes it.',
      '**Resolve.** ✓ in the thread or on the card. The thread moves to Resolved, its pin leaves the screen, and a snackbar offers Undo.',
      '**Reopen or share.** ⋯ › Unresolve on a resolved thread; ⋯ › Copy link opens the screen with the thread open.',
    ],
    dd: [
      { kind: 'do', cap: 'Pin a comment to the thing it is about.', why: 'The next person finds the talk in place.',
        render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22rem', paddingBlockStart: 'var(--space-600)' } },
          h(I.CommentLayer, { active: false, onActiveChange: noop, pins: [{ id: 'p1', x: 150, y: 14, type: 'unread', avatars: [AK], label: 'Comment by Alex Kim on Budget' }] },
            h(I.Card, { title: 'Budget', description: '$4.2M over two years, approved for Q1.' }))) },
      { kind: 'dont', cap: 'Leave comments floating on an empty spot when an item is meant.', why: 'Nobody can tell what the comment is about.' },
      { kind: 'do', cap: 'Mark only Action required threads with a chip.', why: 'The chip stands out because it is the only one.',
        render: () => col('22rem', [h('div', { key: 'n' }, card({ type: 'new', actionRequired: true }))]) },
      { kind: 'dont', cap: 'Give questions and notes a chip too.', why: 'When every card has a chip, the one that matters is lost.' },
      { kind: 'do', cap: 'Let a panel card take people to the comment in place.', why: 'The pin shows what the thread is about.' },
      { kind: 'dont', cap: 'Expand whole threads inside the panel.', why: 'The panel becomes a second, longer copy of the screen.' },
    ],
    writing: [
      'Snackbars after your own action, past tense: “Comment #12 resolved” with Undo; “Comment #12 reopened”.',
      'No snackbar for a comment you just added: the pin and the card show it (rule 8.20).',
      'The composer says “Add a comment”; the panel search says “Search comments”.',
      'Times are relative (“2 days ago”), with the exact date in a tooltip (rule 8.30).',
    ],
    placement: [
      'The comment button sits in the record’s header, next to the collaborators button.',
      'A pin sits on its spot and stays there as the page scrolls or the canvas pans.',
      'The thread opens beside its pin, never over the item it is about.',
      'The Comments panel is a docked panel at the end of the page: it pushes the content, so nothing hides behind it.',
      '**Narrow screens:** below 1100 the panel sits over the content; on a phone the panel is the way to read threads.',
    ],
    inContext: [
      { id: 'map', view: 'map', title: 'Comments on a canvas', cap: 'A roll-up pin opens its column; the pins sit on their nodes and the Comments panel docks at the end.', alt: 'The framework map in Catalyst with comment pins on nodes and the Comments panel open on the end side.',
        run: "const p = [...document.querySelectorAll('.ifs-cpin')].find(x => /^Open /.test(x.getAttribute('aria-label') || '') && /2 unresolved/.test(x.getAttribute('aria-label'))); p && p.click(); await new Promise(r => setTimeout(r, 2500));" },
      { id: 'thread', view: 'map', title: 'An open thread', cap: 'A pin opens its thread beside it, with the reply field and Resolve.', alt: 'The framework map with one comment thread open next to its pin and the Comments panel on the end side.',
        run: "const w = ms => new Promise(r => setTimeout(r, ms)); const p = [...document.querySelectorAll('.ifs-cpin')].find(x => /^Open /.test(x.getAttribute('aria-label') || '') && /2 unresolved/.test(x.getAttribute('aria-label'))); p && p.click(); await w(2500); const c = [...document.querySelectorAll('.ifs-cpin')].find(x => /^Comment /.test(x.getAttribute('aria-label') || '')); c && c.click(); await w(2000);" },
      { id: 'record', view: 'record', title: 'Comments on a record page', cap: 'Outside a canvas it works the same: a card in the panel opens its thread on the spot it is about.', alt: 'An investment record page in Catalyst with a comment thread open on a section and the Comments panel on the end side.',
        run: "const c = document.querySelector('.ifs-cdcard__open'); c && c.click(); await new Promise(r => setTimeout(r, 2000));" },
    ],
    related: {
      patterns: ['canvas', 'collaboration', 'notifications', 'cooper', 'workflow', 'activity'],
      components: ['CommentButton', 'CommentPin', 'CommentCallout', 'CommentsPanel', 'CommentDrawerCard', 'CommentComposer', 'CommentMentionMenu', 'CommentLayer', 'CanvasBackground'],
      later: ['Cooper’s suggestion inline in the reply field', 'Reactions', 'Attachments', 'An “Edited” marker', 'Saving, and failed to send with Try again', 'Private comments'],
    },
    a11y: [
      'Every pin is a button with a full name: “Comment #12 by Alex Kim on Budget”.',
      'Comment mode works by keyboard: Tab to an item, Enter starts a comment, focus goes into the composer.',
      'Esc drops the draft, then closes the thread. Nothing covers the page, so its items stay in the Tab order.',
      'The panel is the main keyboard path: cards in order, newest first.',
      'Times are `<time>` with the exact date in a tooltip, reachable by keyboard.',
      'Resolves and mentions are announced through their snackbars.',
    ],
  };

  return {
    name: 'Comments',
    rowsWide: true,
    rows: {
      variants: [
        { name: 'Comment button', code: '<IFS.CommentButton hasNew onClick={…} />', text: 'In the record’s header: opens the Comments panel and turns on comment mode (shortcut C); the dot means unread comments.',
          render: () => canvas([labelled('No new comments', h(I.CommentButton, { onClick: noop })), labelled('Unread comments', h(I.CommentButton, { hasNew: true, onClick: noop }))], 0) },
        { name: 'Comment pins', code: '<IFS.CommentPin type="unread" | "read" | "cooper" avatars={…} /> · count={5}', text: 'One pin per thread on the spot it is about: blue unread, glass read, copper written by Cooper; a count rolls up a closed group.',
          render: () => canvas([
            labelled('Unread', h(I.CommentPin, { avatars: [AK], label: 'Comment by Alex Kim' })),
            labelled('Read', h(I.CommentPin, { type: 'read', avatars: [AK], label: 'Comment by Alex Kim' })),
            labelled('Cooper', h(I.CommentPin, { type: 'cooper', avatars: [{ type: 'cooper' }, AK], label: 'Comment by Cooper' })),
            labelled('Several people', h(I.CommentPin, { avatars: [AK, SL, RC], label: 'Thread with 3 people' })),
            labelled('Roll-up', h(I.CommentPin, { count: 5, label: '5 comments' }))]) },
        { name: 'Pin preview', code: 'preview={{ name, time, text, replies }}', text: 'Hover or focus on a pin shows the first comment; a click opens the thread.',
          render: () => canvas([h(I.CommentPin, { key: 'p', avatars: [AK], preview, state: 'hover', label: 'Comment by Alex Kim' })], 180) },
        { name: 'Thread callout', code: '<IFS.CommentCallout thread={thread} currentUser={me} people={people} onResolve={…} />', text: 'The whole thread next to its pin: replies, the reply field, Resolve, ⋯ (Copy link) and close. One thread open at a time.',
          render: () => col('25rem', [h(Callout, { key: 'c', start: thread() })]) },
        { name: 'Action required', code: 'cooperSuggestion={{ label: "Do it with Cooper" }}', text: 'A thread that asks for a change before review can offer to have Cooper do it.',
          render: () => col('25rem', [h(Callout, { key: 'c', start: thread({ comments: C.slice(0, 1) }), cooperSuggestion: { label: 'Do it with Cooper' } })]) },
        { name: 'Comments panel', code: '<IFS.CommentsPanel threads={threads} onOpen={…} onResolve={…} onClose={…} />', text: 'Every thread of the record in a docked panel at the end: Unresolved and Resolved, a Cooper search, one card per thread.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)' } },
            h('div', { key: 'u' }, panel({ selectedId: 't42' })), h('div', { key: 'r' }, panel({ defaultFilter: 'resolved' }))) },
        { name: 'Comment cards', code: '<IFS.CommentDrawerCard type="new" | "read" | "resolved" | "cooper" actionRequired />', text: 'One card per thread in the panel: number, place, author, time, the first comment, and the Action required chip.',
          render: () => col('24rem', [
            h('div', { key: 'n' }, card({ type: 'new', actionRequired: true })),
            h('div', { key: 'r' }, card({ name: 'Sam Lee', avatar: SL, number: '#41', place: 'Schedule', time: '3 days ago' }, 'Should the contingency be 10% or 15%?')),
            h('div', { key: 'c' }, card({ type: 'cooper', avatars: [{ type: 'cooper' }], name: 'Cooper', number: '#40', place: 'Overview', time: '1 hour ago' }, 'The spend by quarter is ahead of plan in Q2.')),
            h('div', { key: 's' }, card({ type: 'resolved', onResolve: undefined, menu: [{ label: 'Unresolve', icon: 'arrow-back-up' }, { copy: true }], name: 'Sam Lee', avatar: SL, number: '#39', time: '2 weeks ago' }, 'The budget split is updated.'))]) },
        { name: 'Composer', code: '<IFS.CommentComposer mode="text" | "voice" | "cooper" avatar={…} mentionables={people} />', text: 'Write a comment or reply by text, by voice, or have Cooper draft it; Enter sends.',
          render: () => col('24rem', [
            labelled('Text', h(I.CommentComposer, { avatar: JP, mentionables: PEOPLE, onSubmit: noop, defaultValue: 'Looks good to me' })),
            labelled('Voice', h(I.CommentComposer, { mode: 'voice', onModeChange: noop, avatar: JP })),
            labelled('Cooper', h(I.CommentComposer, { mode: 'cooper', onModeChange: noop, avatar: JP }))]) },
        { name: 'Mention menu', code: '<IFS.CommentMentionMenu people={people} activeIndex={1} onPick={…} />', text: 'Typing @ lists the people on the record; the person picked is notified.',
          render: () => col('24rem', [
            h(I.CommentComposer, { key: 'c', avatar: JP, defaultValue: 'Can you check this @', onSubmit: noop }),
            h('div', { key: 'm' }, h(I.CommentMentionMenu, { people: PEOPLE, activeIndex: 1, onActiveChange: noop, onPick: noop }))]) },
        { name: 'Comment mode on a page', code: '<IFS.CommentLayer active pins={pins} onPlace={…}>{content}</IFS.CommentLayer>', text: 'With comment mode on, the pointer becomes the comment cursor: a click (or Enter on a focused item) places a pin on that spot; Esc leaves.',
          render: () => h(Layer) },
        { name: 'Cooper’s reply', code: 'thread={{ comments: [{ …, avatar: { type: "cooper" }, name: "Cooper" }] }}', text: 'When Cooper replies, the thread stays the person’s thread; Cooper’s reply shows Cooper’s avatar inside it.',
          render: () => col('25rem', [h(Callout, { key: 'c', start: thread({ comments: [C[0], { id: 'c', name: 'Cooper', time: 'Just now', avatar: { type: 'cooper' }, text: 'Moving the start to Q2 shifts $0.4M of spend into next year.' }] }) })]) },
      ],
      states: [
        { name: 'Resolved thread', code: 'thread={{ resolved: true, … }}', text: 'Done: the authors turn inactive and ⋯ offers Unresolve.',
          render: () => col('25rem', [h(Callout, { key: 'c', start: thread({ resolved: true }) })]) },
        { name: 'All resolved', code: 'threads={[…only resolved]}', text: 'Nothing left open: the panel says so and that the record is ready for review.',
          render: () => panel({ threads: THREADS.slice(3) }) },
      ],
    },
    page: PAGE,
  };
})();
