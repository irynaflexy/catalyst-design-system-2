/* CommentComposer page spec (Dec 11): the field for writing a comment or reply, with voice and Cooper modes. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const me = { initials: 'JP', type: 'black' };
  const people = [
    { name: 'Alex Kim', role: 'Portfolio analyst', avatar: { initials: 'AK', type: 'dark-pink' } },
    { name: 'Sam Lee', role: 'Finance lead', avatar: { initials: 'SL', type: 'green' } },
    { name: 'Taylor Brooks', role: 'Reviewer', avatar: { initials: 'TB', type: 'yellow' } },
  ];
  const LONG = 'Can we move the start date to Q2? The supplier can’t deliver the equipment before April.';
  const c = p => wrap(h(I.CommentComposer, p));
  return {
    name: 'CommentComposer',
    rowsWide: true, // drawn at real size, full-width rows
    try: {
      render: () => c({ avatar: me, mentionables: people, onSubmit: () => {} }),
      code: '<IFS.CommentComposer avatar={{ initials: \'JP\', type: \'black\' }} mentionables={people} onSubmit={text => …} />',
    },
    rows: {
      variants: [
        { name: 'Text', code: 'mode="text"', text: 'Type a comment. The default.', render: () => c({}) },
        { name: 'Voice', code: 'mode="voice"', text: 'Say the comment instead of typing it.', render: () => c({ mode: 'voice', onModeChange: () => {} }) },
        { name: 'Cooper', code: 'mode="cooper"', text: 'Ask Cooper to draft the comment.', render: () => c({ mode: 'cooper', onModeChange: () => {} }) },
        { name: 'With avatar', code: 'avatar={…}', text: 'Your avatar before the field, as in a thread.', render: () => c({ avatar: me }) },
        { name: 'Multi line', text: 'Grows from a pill to a box when the text wraps.', render: () => c({ defaultValue: LONG }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty, ready to type.', render: () => c({}) },
        { name: 'With text', text: 'A draft; send is ready.', render: () => c({ defaultValue: 'Looks good to me' }) },
        { name: 'Generating', code: 'generating', text: 'Cooper is drafting; send becomes stop.', render: () => c({ mode: 'cooper', generating: true, onModeChange: () => {} }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but you cannot comment here.', render: () => c({ disabled: true }) },
      ],
    },
    parts: {
      CommentMentionMenu: { code: '<IFS.CommentMentionMenu people={people} query="" activeIndex={1} />', text: 'The list under the field after you type “@”: pick a person to mention.',
        render: () => h(I.CommentMentionMenu, { people, activeIndex: 1, onActiveChange: () => {}, onPick: () => {} }) },
    },
  };
})();
