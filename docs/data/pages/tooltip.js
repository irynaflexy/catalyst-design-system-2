/* Tooltip page spec (Dec 11; page checklist Dec 17 night): the bubble drawn open and inline, next to the button it names, on a raised
   surface as in a screen. Every visual is the real kit (IFS.*). */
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
  // Try it: the side picks the kit type (the arrow points at the trigger)
  const SIDE = { above: undefined, below: 'top', end: 'left', start: 'right' };
  return {
    name: 'Tooltip',
    playground: {
      controls: [
        { prop: 'color', label: 'Colour', kind: 'segmented', default: 'black', options: [{ value: 'black', label: 'Black' }, { value: 'grey', label: 'Grey' }] },
        { prop: 'side', label: 'Side', kind: 'segmented', default: 'above', options: [{ value: 'above', label: 'Above' }, { value: 'below', label: 'Below' }, { value: 'start', label: 'Start' }, { value: 'end', label: 'End' }] },
        { prop: 'hotkey', label: 'Shortcut', kind: 'switch', default: true },
      ],
      render: p => pair({ color: p.color === 'grey' ? 'grey' : undefined, type: SIDE[p.side], hotkey: p.hotkey ? '⌘K' : undefined }, p.side),
      code: p => `<IFS.Tooltip content="Search"${p.color === 'grey' ? ' color="grey"' : ''}${SIDE[p.side] ? ` type="${SIDE[p.side]}"` : ''}${p.hotkey ? ' hotkey="⌘K"' : ''}><IFS.IconButton icon="system-search" label="Search" tooltip={false} /></IFS.Tooltip>`,
    },
    rows: {
      variants: [
        { name: 'Black', code: 'color="black"', text: 'The default bubble. Above the trigger, arrow at the centre.', render: () => pair({}, 'above') },
        { name: 'Grey', code: 'color="grey"', text: 'For a trigger on a black surface, such as the map bar.', render: () => pair({ color: 'grey' }, 'above') },
        { name: 'With shortcut', code: 'hotkey="⌘K"', text: 'Shows the keyboard shortcut after the label.', render: () => pair({ hotkey: '⌘K' }, 'above') },
        { name: 'Below', code: 'type="top"', text: 'The arrow is on top; the bubble sits below the trigger.', render: () => pair({ type: 'top' }, 'below') },
        { name: 'At the end', code: 'type="left"', text: 'The arrow is at the start; the bubble sits after the trigger.', render: () => pair({ type: 'left', content: 'Filter' }, 'end', 'system-filter', 'Filter') },
        { name: 'At the start', code: 'type="right"', text: 'The arrow is at the end; the bubble sits before the trigger.', render: () => pair({ type: 'right', content: 'Filter' }, 'start', 'system-filter', 'Filter') },
        { name: 'Arrow at a corner', code: 'arrow="left"', text: 'Lines the arrow up with a trigger near an edge.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-100)', padding: 'var(--space-300)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-raised)' } },
          h(I.Tooltip, { inline: true, arrow: 'left', content: 'Search projects' }), h(I.IconButton, { icon: 'system-search', label: 'Search projects', type: 'secondary', tooltip: false })) },
      ],
    },
    anatomy: {
      render: () => h(I.Tooltip, { inline: true, content: 'Search', hotkey: '⌘K' }),
      parts: [
        { selector: '.ifs-tooltip__body', at: 'start' },
        { selector: '.ifs-tooltip__hotkey' },
        { selector: '.ifs-tooltip__arrow', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Name the action: verb and object', why: 'An icon-only button’s tooltip is its name (rule 8.48).', render: () => pair({ content: 'Delete project' }, 'above', 'system-trash-delete', 'Delete project') },
      { kind: 'dont', cap: 'Describe the click', why: '“Click this button to…” adds words and says nothing more.', render: () => pair({ content: 'Click this button to delete' }, 'above', 'system-trash-delete', 'Delete project') },
      { kind: 'do', cap: 'Say why an action is off', why: 'A disabled action’s tooltip says why and what unlocks it (rules 8.48, 9.10).', render: () => pair({ content: 'Only project owners can publish' }, 'above', 'system-upload', 'Publish') },
      { kind: 'dont', cap: 'Repeat the label', why: 'A tooltip that says what the button already says only gets in the way.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-100)', padding: 'var(--space-300)', borderRadius: 'var(--radius-card)', background: 'var(--color-surface-raised)' } },
        h(I.Tooltip, { inline: true, content: 'Publish' }), h(I.Button, { type: 'secondary', size: 's' }, 'Publish')) },
    ],
  };
})();
