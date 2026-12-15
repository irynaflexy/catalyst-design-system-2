/* Tooltip page spec (Dec 11): the bubble drawn open and inline, next to the button it names, on a raised surface as in a screen.
   Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  // side: where the bubble sits from the trigger (above, below, start, end)
  const pair = (props, side, icon, label) => {
    const tip = h(I.Tooltip, Object.assign({ key: 'tip', inline: true, content: label || 'Search' }, props));
    const btn = h(I.IconButton, { key: 'btn', icon: icon || 'system-search', label: label || 'Search', type: 'secondary', tooltip: false });
    const col = side === 'above' || side === 'below';
    return h('div', { style: { display: 'flex', flexDirection: col ? 'column' : 'row', alignItems: 'center', gap: 'var(--space-100)', padding: 'var(--space-300)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-raised)' } },
      side === 'above' || side === 'start' ? [tip, btn] : [btn, tip]);
  };
  return {
    name: 'Tooltip',
    try: {
      render: () => pair({ hotkey: '⌘K' }, 'above'),
      code: '<IFS.Tooltip content="Search" hotkey="⌘K"><IFS.IconButton icon="system-search" label="Search" tooltip={false} /></IFS.Tooltip>',
    },
    rows: {
      variants: [
        { name: 'Black', code: 'color="black"', text: 'The default bubble. Above the trigger, arrow at the centre.', render: () => pair({}, 'above') },
        { name: 'Grey', code: 'color="grey"', text: 'For a trigger on a black surface, such as the map bar.', render: () => pair({ color: 'grey' }, 'above') },
        { name: 'With hotkey', code: 'hotkey="⌘K"', text: 'Shows the keyboard shortcut after the label.', render: () => pair({ hotkey: '⌘K' }, 'above') },
        { name: 'Below', code: 'type="top"', text: 'The arrow is on top; the bubble sits below the trigger.', render: () => pair({ type: 'top' }, 'below') },
        { name: 'At the end', code: 'type="left"', text: 'The arrow is at the start; the bubble sits after the trigger.', render: () => pair({ type: 'left', content: 'Filter' }, 'end', 'system-filter', 'Filter') },
        { name: 'At the start', code: 'type="right"', text: 'The arrow is at the end; the bubble sits before the trigger.', render: () => pair({ type: 'right', content: 'Filter' }, 'start', 'system-filter', 'Filter') },
        { name: 'Arrow at a corner', code: 'arrow="left"', text: 'Lines the arrow up with a trigger near an edge.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-100)', padding: 'var(--space-300)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-raised)' } },
          h(I.Tooltip, { inline: true, arrow: 'left', content: 'Search investments' }), h(I.IconButton, { icon: 'system-search', label: 'Search investments', type: 'secondary', tooltip: false })) },
      ],
    },
  };
})();
