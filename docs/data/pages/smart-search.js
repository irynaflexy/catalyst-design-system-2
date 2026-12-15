/* SmartSearch page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button.
   SearchModal and SearchCard are its parts (the suggestion list and one row of it). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const QUESTIONS = ['Which investments raise wildfire risk?', 'Show substations over budget', 'What changed in the Q3 forecast?'];
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '22.5rem' } }, node);
  const ss = p => wrap(h(I.Search, Object.assign({cooper: true,  placeholder: 'Search plans', width: '100%' }, p)));
  return {
    name: 'SmartSearch',
    try: {
      render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '22.5rem', minBlockSize: 'calc(var(--size-control-m) * 6)' } }, h(I.Search, { cooper: true, placeholder: 'Ask about your portfolio', width: '100%', suggestions: QUESTIONS })),
      code: '<IFS.Search cooper placeholder="Ask about your portfolio" suggestions={questions} onSubmit={…} />',
    },
    rows: {
      variants: [
        { name: 'Text', code: 'type="text"', text: 'Type keywords or a question; the mic button switches to voice. The default.', render: () => ss({}) },
        { name: 'Voice', code: 'type="voice"', text: 'Listens; the keyboard button switches back to text.', render: () => ss({ type: 'voice' }) },
      ],
      sizes: [
        { name: 'L', code: 'size="l"', text: 'The default, in page and table toolbars.', render: () => ss({ size: 'l' }) },
        { name: 'S', code: 'size="s"', text: 'The map bar, at 248 wide.', render: () => h(I.Search, { cooper: true, size: 's', width: 248, placeholder: 'Search' }) },
      ],
      states: [
        { name: 'Rest', text: 'Empty, with its placeholder.', render: () => ss({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The field darkens under the pointer.', render: () => ss({ state: 'hover' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Any focus shows the focus ring, a click too.', render: () => ss({ state: 'focus' }) },
        { name: 'Filled', code: 'value', text: 'With text; the clear button shows.', render: () => ss({ defaultValue: 'Substations over budget' }) },
        { name: 'Listening', code: 'type="voice" listening', text: 'Voice is on, waiting for words.', render: () => ss({ type: 'voice', listening: true, state: 'pressed' }) },
        { name: 'Recording', code: 'recording', text: 'Words are arriving; the text ends in “…”.', render: () => ss({ type: 'voice', recording: true, defaultValue: 'Show the feeders' }) },
        { name: 'Disabled', code: 'disabled', text: 'Not available right now.', render: () => ss({ disabled: true }) },
      ],
    },
    parts: {
      SearchModal: { code: '<IFS.SearchModal items={…} />', text: 'The suggestion list under the field.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '28rem' } }, h(I.SearchModal, { inline: true, items: QUESTIONS, style: { inlineSize: '100%' } })) },
      SearchCard: { code: '<IFS.SearchCard type="user-query" query="…" />', text: 'One row of the list; the typed part, then the suggested rest.', render: () => h('div', { role: 'listbox', 'aria-label': 'Suggestions', style: { inlineSize: '100%', maxInlineSize: '28rem' } }, h(I.SearchCard, { type: 'user-query', query: 'Which investments' }, 'Which investments raise wildfire risk?')) },
    },
  };
})();
