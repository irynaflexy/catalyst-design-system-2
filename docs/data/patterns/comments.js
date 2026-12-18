/* Comments pattern showcase (Dec 17, owner): commenting on any page area or canvas, every part and state, with no app around it.
   Generic content (comments on a project), part names for controls. Every visual is the real kit (IFS.*); drawn by assets/component-page.js. */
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

  return {
    name: 'Comments',
    rowsWide: true,
    rows: {
      types: [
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
        { name: 'Resolved thread', code: 'thread={{ resolved: true, … }}', text: 'Done: the authors turn inactive and ⋯ offers Unresolve.',
          render: () => col('25rem', [h(Callout, { key: 'c', start: thread({ resolved: true }) })]) },
        { name: 'Comments panel', code: '<IFS.CommentsPanel threads={threads} onOpen={…} onResolve={…} onClose={…} />', text: 'Every thread of the record in a push panel: Unresolved and Resolved, a Cooper search, one card per thread.',
          render: () => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-600)' } },
            h('div', { key: 'u' }, panel({ selectedId: 't42' })), h('div', { key: 'r' }, panel({ defaultFilter: 'resolved' }))) },
        { name: 'All resolved', code: 'threads={[…only resolved]}', text: 'Nothing left open: the panel says so and that the record is ready for review.',
          render: () => panel({ threads: THREADS.slice(3) }) },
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
      ],
    },
  };
})();
