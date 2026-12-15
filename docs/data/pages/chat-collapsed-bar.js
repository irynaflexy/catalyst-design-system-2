/* Chat collapsed bar page spec (Dec 11): one example in Try it, named variants and states as rows. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '20rem' } }, node);
  const bar = p => wrap(h(I.ChatCollapsedBar, Object.assign({ onSend: () => {}, onTypeChange: () => {}, onAttach: () => {}, style: { inlineSize: '100%' } }, p)));
  return {
    name: 'Chat collapsed bar',
    rowsWide: true, // wider than the 18rem picture column: drawn at real size
    try: { render: () => bar({ type: 'text', onExpand: () => {} }), code: '<IFS.ChatCollapsedBar type="text" onSend={…} onTypeChange={…} onAttach={…} onExpand={…} />' },
    rows: {
      variants: [
        { name: 'Voice', code: 'type="voice"', text: 'Cooper opens listening. The default.', render: () => bar({ type: 'voice' }) },
        { name: 'Text', code: 'type="text"', text: 'Typing instead of talking; the keyboard switches to it.', render: () => bar({ type: 'text' }) },
        { name: 'Cooper only', code: 'type="fab"', text: 'Only Cooper’s avatar, before the bar opens.', render: () => bar({ type: 'fab', onFab: () => {} }) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'Shows the control that expands it to a floating window.', render: () => bar({ type: 'voice', state: 'hover', onExpand: () => {} }) },
        { name: 'Speaking', code: 'speech="…"', text: 'What the person says replaces the placeholder.', render: () => bar({ type: 'voice', speech: 'Show the Q3 forecast' }) },
        { name: 'Typing multi-line', code: 'value="…"', text: 'Text over one line switches to the taller layout.', render: () => bar({ type: 'text', defaultValue: 'Which investments in the Q3 forecast are over budget?' }) },
      ],
    },
  };
})();
