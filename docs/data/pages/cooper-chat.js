/* Cooper chat page spec (Dec 11): the whole chat, live, in Try it (type and send); its modes and sizes as wide rows, each
   the real CooperChat at real size. It places itself in the corner of its box, so each visual gives it a sized, relative box.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const Q = 'Which projects are over budget this quarter?';
  const seeded = [{ id: 'u0', role: 'user', text: Q }, { id: 'c0', role: 'cooper', status: 'answered', text: 'Three projects are over budget, by $1.9M in total. Fleet renewal accounts for most of it.', followUps: ['Show Fleet renewal'] }];
  // Each box is only as wide as its window plus the 16 inset, so the window sits at the start of the row (a picture of the chat, not of where
  // it floats on a page), and isolation keeps the chat's floating layer inside the box, under the site's sticky top bar.
  const W = { bar: '20rem', compact: '20rem', full: 'var(--layout-region-panel)' };
  const box = (node, block, w = W.full) => h('div', { style: { position: 'relative', isolation: 'isolate', inlineSize: '100%', maxInlineSize: `calc(${w} + 2 * var(--space-400))`, blockSize: block } }, node);
  const chat = (p, block) => box(h(I.CooperChat, Object.assign({ defaultMode: 'text', speed: 0, defaultMessages: seeded, defaultTitle: 'Q3 budget review' }, p)), block, W[p.size] || W.compact);
  return {
    name: 'Cooper chat',
    rowsWide: true, // the windows are wider than the 18rem picture column: drawn at real size
    try: {
      // Minimized, the chat leaves the Cooper button in the corner (as on a page, CooperFloat), so there is always something to open again
      render: () => h(function TryChat() {
        const [size, setSize] = React.useState('compact');
        return box(size === 'closed'
          ? h(I.CooperFloat, { prompts: ['Which projects are over budget?'], onPrompt: () => setSize('compact'), onCooper: () => setSize('bar') })
          : h(I.CooperChat, { size, onSizeChange: setSize, defaultMode: 'text', speed: 0, defaultMessages: seeded, defaultTitle: 'Q3 budget review' }), '28rem', W[size] || W.compact);
      }),
      code: '<IFS.CooperChat defaultSize="compact" defaultMode="text" defaultMessages={messages} />',
    },
    rows: {
      variants: [
        { name: 'Voice', code: 'mode="voice"', text: 'Cooper opens listening. The default mode.', render: () => chat({ size: 'compact', mode: 'voice', defaultMessages: [] }, '26rem') },
        { name: 'Text', code: 'mode="text"', text: 'Typing to Cooper; the keyboard button switches to it.', render: () => chat({ size: 'compact', mode: 'text', defaultMessages: [] }, '26rem') },
      ],
      sizes: [
        { name: 'Bar', code: 'size="bar"', text: 'The collapsed bar: a quick question without leaving the page.', render: () => chat({ size: 'bar', defaultMessages: [] }, '7rem') },
        { name: 'Compact', code: 'size="compact"', text: 'The floating window, once a conversation starts.', render: () => chat({ size: 'compact' }, '26rem') },
        { name: 'Full', code: 'size="full"', text: 'The side panel, for a longer conversation.', render: () => chat({ size: 'full' }, '48rem') },
      ],
    },
  };
})();
