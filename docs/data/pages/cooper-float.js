/* Cooper float page spec (Dec 11): the Cooper button and its prompts in the bottom corner of a page with no entity.
   It is placed absolutely, so each visual gives it a sized, relative box. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = (node, block = '6rem') => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: block } }, node);
  return {
    name: 'Cooper float',
    try: {
      render: () => box(h(I.CooperFloat, { prompts: ['Compare to last year', 'What changed this week?'], onPrompt: () => {}, onCooper: () => {} }), '8rem'),
      code: '<IFS.CooperFloat prompts={[\'Compare to last year\', \'What changed this week?\']} onPrompt={…} onCooper={…} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'With prompts', code: 'prompts={[…]}', text: 'Up to two suggested questions next to the Cooper button; any more are not shown.', render: () => box(h(I.CooperFloat, { prompts: ['Compare to last year'] })) },
        { name: 'Button only', code: 'showPrompts={false}', text: 'Only the Cooper button, when the prompts would cover content.', render: () => box(h(I.CooperFloat, { prompts: ['Compare to last year'], showPrompts: false })) },
        { name: 'New insight', code: 'cooperIndicator', text: 'The dot on the button: Cooper has something new.', render: () => box(h(I.CooperFloat, { cooperIndicator: true })) },
      ],
    },
  };
})();
