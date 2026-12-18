/* Switch page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const sw = (p, label) => h(I.Switch, p, label);
  return {
    name: 'Switch',
    try: {
      render: () => sw({ defaultChecked: true, description: 'Sends approved budgets to finance each night.' }, 'Label'),
      code: '<IFS.Switch defaultChecked description="Sends approved budgets to finance each night.">Label</IFS.Switch>',
    },
    rows: {
      variants: [
        { name: 'With label', code: 'children', text: 'A setting that takes effect at once. The default.', render: () => sw({ defaultChecked: true }, 'Label') },
        { name: 'With description', code: 'description="…"', text: 'A line under the label says what it changes.', render: () => sw({ description: 'Sends approved budgets to finance each night.' }, 'Label') },
        { name: 'Bare switch', code: 'aria-label="…"', text: 'Only the switch, where a row or heading already names it.', render: () => sw({ defaultChecked: true, 'aria-label': 'Label' }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, in forms and panels.', render: () => sw({ size: 'm', defaultChecked: true }, 'Label') },
        { name: 'S', code: 'size="s"', text: 'In tight rows and toolbars.', render: () => sw({ size: 's', defaultChecked: true }, 'Label') },
      ],
      states: [
        { name: 'Off', text: 'The setting is off.', render: () => sw({}, 'Label') },
        { name: 'On', code: 'checked', text: 'The setting is on.', render: () => sw({ defaultChecked: true }, 'Label') },
        { name: 'Hover', code: 'state="hover"', text: 'The track darkens under the pointer.', render: () => sw({ state: 'hover' }, 'Label') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => sw({ state: 'pressed' }, 'Label') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => sw({ state: 'focus', defaultChecked: true }, 'Label') },
        { name: 'Loading', code: 'loading', text: 'The knob stays in its new place and shows the loader until it is done.', render: () => sw({ loading: true, defaultChecked: true }, 'Label') },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable.', render: () => sw({ disabled: true }, 'Label') },
      ],
    },
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '9rem' } }, sw({ defaultChecked: true, description: 'Description', tabIndex: -1 }, 'Label')),
      parts: [
        { selector: '.ifs-switch-row__label', at: 'start' },
        { selector: '.ifs-switch' },
        { selector: '.ifs-switch__knob', below: true },
        { selector: '.ifs-switch-row__desc', below: true, at: 'start' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'A positive label', why: 'On means the setting is on (rule 8.68).', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '16rem' } }, sw({ defaultChecked: true }, 'Show forecasts')) },
      { kind: 'dont', cap: 'A negative label', why: 'On for “hide” makes people think twice.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '16rem' } }, sw({ defaultChecked: true }, 'Hide forecasts')) },
      { kind: 'do', cap: 'A setting that applies at once', why: 'The change happens when the switch moves; there is no Save.', render: () => h('div', { style: { inlineSize: '100%', maxInlineSize: '16rem' } }, sw({ defaultChecked: true }, 'Label')) },
      { kind: 'dont', cap: 'A switch in a form with Save', why: 'An option that waits for Save is a checkbox.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)', inlineSize: '100%', maxInlineSize: '16rem' } }, sw({ defaultChecked: true }, 'Label'), h('div', null, h(I.Button, { type: 'primary' }, 'Save'))) },
    ],
  };
})();
