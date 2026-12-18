/* SplitButton page spec (Dec 10 page format, as Button). Every visual is the real kit (IFS.SplitButton). Labels name the part:
   "Split button" ▾ "Item 1", "Item 2". */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const row = (...kids) => h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-200)' } }, ...kids);
  const APPROVE = [{ label: 'Item 1', description: 'Description' }];
  const PUBLISH = [{ label: 'Item 1' }, { label: 'Item 2' }];
  const S = (p, text) => h(I.SplitButton, Object.assign({ onClick: () => {} }, p), text);
  const TYPES = [{ value: 'primary', label: 'Primary' }, { value: 'secondary', label: 'Secondary' }];
  const ST = p => row(...TYPES.map(t => h(React.Fragment, { key: t.value }, S(Object.assign({ type: t.value }, p), t.label))));
  // The open look: the kit draws it from aria-expanded on the caret, which Menu sets while its list shows; set here without the list
  function Open({ type }) {
    const ref = React.useRef(null);
    React.useEffect(() => { const b = ref.current && ref.current.querySelector('.ifs-icon-button'); if (b) b.setAttribute('aria-expanded', 'true'); });
    return h('div', { ref }, S({ type, items: APPROVE }, type === 'primary' ? 'Primary' : 'Secondary'));
  }
  return {
    name: 'SplitButton',
    playground: {
      controls: [
        { prop: 'type', label: 'Variant', kind: 'segmented', default: 'primary', options: TYPES },
        { prop: 'size', label: 'Size', kind: 'segmented', default: 's', options: [{ value: 'l', label: 'L' }, { value: 'm', label: 'M' }, { value: 's', label: 'S' }] },
        { prop: 'disabled', label: 'Disabled', kind: 'switch', default: false },
      ],
      render: (p, act) => S({ type: p.type, size: p.size, disabled: p.disabled, disabledReason: p.disabled ? 'Tooltip text' : undefined,
        onClick: () => act('Pressed “Split button”'), items: APPROVE.map(it => ({ ...it, onClick: () => act(`Picked “${it.label}”`) })) }, 'Split button'),
      code: p => `<IFS.SplitButton${p.type !== 'primary' ? ` type="${p.type}"` : ''}${p.size !== 's' ? ` size="${p.size}"` : ''}${p.disabled ? ' disabled disabledReason="Tooltip text"' : ''} onClick={…} items={[{ label: 'Item 1', onClick: … }]}>Split button</IFS.SplitButton>`,
    },
    live: {
      'v-primary': () => S({ items: APPROVE }, 'Split button'),
      'v-secondary': () => S({ type: 'secondary', items: PUBLISH }, 'Split button'),
      'v-plain': () => S({ type: 'secondary' }, 'Split button'),
      's-l': () => S({ size: 'l', items: APPROVE }, 'Split button'),
      's-m': () => S({ size: 'm', items: APPROVE }, 'Split button'),
      's-s': () => S({ size: 's', items: APPROVE }, 'Split button'),
    },
    // States (page checklist, Dec 17 night): two-column rows; each row shows Primary and Secondary
    rows: {
      states: [
        { name: 'Rest', text: 'Two halves. Hover, press and focus belong to each half; the focused half sits on top, so its whole ring shows (rule 7.3).', render: () => ST({ items: APPROVE }) },
        { name: 'Open', text: 'While its menu shows: the caret half takes the open fill and the caret turns up (200 ms; none with reduced motion).', render: () => row(...TYPES.map(t => h(Open, { key: t.value, type: t.value }))) },
        { name: 'Disabled', code: 'disabled disabledReason', text: 'Both halves, with a reason in a tooltip (rule 9.10).', render: () => ST({ disabled: true, disabledReason: 'Tooltip text', items: APPROVE }) },
        { name: 'Done', code: 'disabled iconLeft="system-check"', text: 'After the action: disabled, with a check and the outcome as its label.', render: () => row(...TYPES.map(t => h(React.Fragment, { key: t.value }, S({ type: t.value, disabled: true, disabledReason: false /* F5 (owner Dec 10): a plain disable, the done label says why */, iconLeft: 'system-check' }, 'Done')))) },
      ],
    },
    anatomy: {
      render: () => S({ type: 'secondary', size: 'm', items: PUBLISH }, 'Split button'),
      parts: [
        { selector: '.ifs-split-button', below: true, at: 'start' },
        { selector: '.ifs-split-button > .ifs-button' },
        { selector: '.ifs-split-button .ifs-icon-button' },
      ],
    },
  };
})();
