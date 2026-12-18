/* LinkButton page spec (Dec 10 page format, as Button). Every visual is the real kit (IFS.LinkButton). Part-name labels
   in Try it / rows ("Link", "Primary link", "External link"); the do/don't pairs keep real-use labels. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const stop = e => e.preventDefault();
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const L = (p, text) => h(I.LinkButton, Object.assign({ href: '#item-12', onClick: stop }, p), text);
  const TYPES = [{ value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }, { value: 'tertiary', label: 'Tertiary' }, { value: 'ghost', label: 'Ghost' }];
  const REASON = 'Tooltip text';

  return {
    name: 'LinkButton',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'ghost', options: TYPES },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 'm', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'external', label: 'Outside page', kind: 'switch', default: false },
        { prop: 'disabled', label: 'Disabled', kind: 'switch', default: false },
      ],
      render: (p, act) => p.external
        ? h(I.LinkButton, { type: p.type, size: p.size, href: 'https://example.com', external: true, disabled: p.disabled, disabledReason: p.disabled ? REASON : undefined, onClick: e => { e.preventDefault(); act('Would open “External link” in a new tab'); } }, 'External link')
        : L({ type: p.type, size: p.size, disabled: p.disabled, disabledReason: p.disabled ? REASON : undefined, onClick: e => { e.preventDefault(); act('Would follow the link'); } }, 'Link'),
      code: p => {
        const a = [p.external ? 'href="https://example.com" external' : 'href="/items/12"'];
        if (p.type !== 'ghost') a.push(`type="${p.type}"`);
        if (p.size !== 'm') a.push(`size="${p.size}"`);
        if (p.disabled) a.push(`disabled disabledReason="${REASON}"`);
        return `<IFS.LinkButton ${a.join(' ')}>${p.external ? 'External link' : 'Link'}</IFS.LinkButton>`;
      },
    },

    live: {
      'v-primary': () => L({ type: 'primary' }, 'Primary link'),
      'v-secondary': () => L({ type: 'secondary' }, 'Secondary link'),
      'v-tertiary': () => L({ type: 'tertiary' }, 'Tertiary link'),
      'v-ghost': () => L({}, 'Link'),
      'v-action': () => row(L({ href: '#item' }, 'Link 1'), L({ href: '#page' }, 'Link 2')),
      'v-external': () => h(I.LinkButton, { href: 'https://example.com', external: true }, 'External link'),
      's-l': () => L({ size: 'l' }, 'Link'),
      's-m': () => L({ size: 'm' }, 'Link'),
      's-s': () => L({ size: 's' }, 'Link'),
    },

    states: {
      default: 'ghost',
      variants: TYPES,
      items: [
        { name: 'Rest', text: 'The look of its type; Ghost has no fill.', render: t => L({ type: t }, 'Link') },
        { name: 'Hover', text: 'The same hover as a button of its type.', render: t => L({ type: t, state: 'hover' }, 'Link') },
        { name: 'Pressed', text: 'While held.', render: t => L({ type: t, state: 'pressed' }, 'Link') },
        { name: 'Focus', text: 'One 2 px ring on the edge, keyboard only (rule 7.3).', render: t => L({ type: t, state: 'focus' }, 'Link') },
        { name: 'Disabled', text: 'Still a link, with no address; the reason in a tooltip (rule 9.10).', render: t => L({ type: t, disabled: true, disabledReason: REASON }, 'Link') },
      ],
    },

    anatomy: {
      render: () => h(I.LinkButton, { type: 'secondary', size: 'm', href: '#anatomy', onClick: stop, tabIndex: -1, 'aria-hidden': true }, 'Link'),
      parts: [
        { selector: '.ifs-button', below: true, at: 'start' },
        { selector: '.ifs-button__label' },
        { selector: '.ifs-button > svg:last-child' },
      ],
    },

    dd: [
      { kind: 'do', cap: 'A LinkButton for a move to another page', why: 'A real link: it opens in a new tab and reads as a link (rule 14.1).',
        render: () => row(L({}, 'Open item')) },
      { kind: 'dont', cap: 'A Button that goes to another page', why: 'It can’t open in a new tab, and screen readers say “button” (rule 14.1).',
        render: () => row(h(I.Button, { type: 'ghost' }, 'Open item')) },
      { kind: 'do', cap: 'The external icon for a page outside the app', why: 'It opens in a new tab, and screen readers hear “(opens in a new tab)” (rule 14.1).',
        render: () => row(h(I.LinkButton, { href: 'https://example.com', external: true }, 'Help centre')) },
      { kind: 'dont', cap: 'The arrow for a page outside the app', why: 'The arrow says “another page here”; people don’t expect to leave the app.',
        render: () => row(h(I.LinkButton, { href: 'https://example.com', onClick: stop }, 'Help centre')) },
    ],
  };
})();
