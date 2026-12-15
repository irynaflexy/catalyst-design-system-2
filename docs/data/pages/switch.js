/* Switch page spec (Dec 11): one real example in Try it; variants, sizes and states as named rows, as on Button. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const sw = (p, label) => h(I.Switch, p, label);
  return {
    name: 'Switch',
    try: {
      render: () => sw({ defaultChecked: true, description: 'Sends the spend forecast to finance each night.' }, 'Sync with ERP'),
      code: '<IFS.Switch defaultChecked description="Sends the spend forecast to finance each night.">Sync with ERP</IFS.Switch>',
    },
    rows: {
      variants: [
        { name: 'With label', code: 'children', text: 'A setting that takes effect at once. The default.', render: () => sw({ defaultChecked: true }, 'Show retired assets') },
        { name: 'With description', code: 'description="…"', text: 'A line under the label says what it changes.', render: () => sw({ description: 'Sends the spend forecast to finance each night.' }, 'Sync with ERP') },
        { name: 'Bare switch', code: 'aria-label="…"', text: 'Only the switch, where a row or heading already names it.', render: () => sw({ defaultChecked: true, 'aria-label': 'Show retired assets' }) },
      ],
      sizes: [
        { name: 'M', code: 'size="m"', text: 'The default, in forms and panels.', render: () => sw({ size: 'm', defaultChecked: true }, 'Show retired assets') },
        { name: 'S', code: 'size="s"', text: 'In tight rows and toolbars.', render: () => sw({ size: 's', defaultChecked: true }, 'Show retired assets') },
      ],
      states: [
        { name: 'Off', text: 'The setting is off.', render: () => sw({}, 'Show retired assets') },
        { name: 'On', code: 'checked', text: 'The setting is on.', render: () => sw({ defaultChecked: true }, 'Show retired assets') },
        { name: 'Hover', code: 'state="hover"', text: 'The track darkens under the pointer.', render: () => sw({ state: 'hover' }, 'Show retired assets') },
        { name: 'Pressed', code: 'state="pressed"', text: 'While held.', render: () => sw({ state: 'pressed' }, 'Show retired assets') },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => sw({ state: 'focus', defaultChecked: true }, 'Show retired assets') },
        { name: 'Loading', code: 'loading', text: 'The knob stays in its new place and shows the loader until it is done.', render: () => sw({ loading: true, defaultChecked: true }, 'Sync with ERP') },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not changeable.', render: () => sw({ disabled: true }, 'Show retired assets') },
      ],
    },
  };
})();
