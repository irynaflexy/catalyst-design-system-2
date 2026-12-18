/* Cooper float page spec (Dec 11; page checklist Dec 17 night): the Cooper button and its prompts in the bottom corner of a page with no entity.
   It is placed absolutely, so each visual gives it a sized, relative box. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const box = (node, block = '6rem') => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: block } }, node);
  const TWO = ['Prompt 1', 'Prompt 2'];
  const F = p => box(h(I.CooperFloat, Object.assign({ prompts: TWO }, p)));
  return {
    name: 'Cooper float',
    try: {
      render: () => box(h(I.CooperFloat, { prompts: ['Compare to last year', 'What changed this week?'], onPrompt: () => {}, onCooper: () => {} }), '8rem'),
      code: '<IFS.CooperFloat prompts={[\'Compare to last year\', \'What changed this week?\']} onPrompt={…} onCooper={…} />',
      wide: true,
    },
    rows: {
      variants: [
        { name: 'With prompts', code: 'prompts={[…]}', text: 'The default: up to two questions for this screen next to the Cooper button; any more are not shown.', render: () => F({}) },
        { name: 'New insight', code: 'cooperIndicator', text: 'The dot on the button: Cooper has something new.', render: () => F({ cooperIndicator: true }) },
      ],
      states: [
        { name: 'Rest', text: 'The prompts and the Cooper button.', render: () => F({}) },
        { name: 'Panel open', code: 'showPrompts={false}', text: 'While a push panel is open the prompts hide and the button stays.', render: () => F({ showPrompts: false }) },
      ],
    },
    anatomy: {
      render: () => box(h(I.CooperFloat, { prompts: TWO, cooperIndicator: true }), '5rem'),
      parts: [
        { selector: '.ifs-cooper-corner__prompts', below: true, at: 'start' },
        { selector: '.ifs-cooper-corner__prompts .ifs-prompt:last-child' },
        { selector: '.ifs-fta' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Two prompts for this screen', why: 'Always two, written for the screen (rule 14.18).', render: () => F({}) },
      { kind: 'dont', cap: 'More prompts', why: 'They crowd the corner and cover the content.', render: () => F({ prompts: ['Prompt 1', 'Prompt 2', 'Prompt 3', 'Prompt 4'] }) },
    ],
  };
})();
