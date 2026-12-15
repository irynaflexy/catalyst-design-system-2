/* Cooper chat page spec (Dec 11): the whole chat, live, in Try it (type and send); its modes and sizes as wide rows, each
   the real CooperChat at real size. It places itself in the corner of its box, so each visual gives it a sized, relative box.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const Q = 'Which investments in the Q3 forecast are over budget?';
  const seeded = [{ id: 'u0', role: 'user', text: Q }, { id: 'c0', role: 'cooper', status: 'answered', text: 'Three investments are over budget, by $1.9M in total. The substation upgrade accounts for most of it.', followUps: ['Show the substation upgrade'] }];
  const box = (node, block) => h('div', { style: { position: 'relative', inlineSize: '100%', blockSize: block } }, node);
  const chat = (p, block) => box(h(I.CooperChat, Object.assign({ defaultMode: 'text', speed: 0, defaultMessages: seeded, defaultTitle: 'Q3 forecast review' }, p)), block);
  return {
    name: 'Cooper chat',
    rowsWide: true, // the windows are wider than the 18rem picture column: drawn at real size
    try: {
      render: () => chat({ defaultSize: 'compact' }, '28rem'),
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
