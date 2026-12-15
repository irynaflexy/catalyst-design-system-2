/* AddNodeButton page spec (Dec 11): adds a subnode on the framework canvas; a click turns it into a name field. Real kit only. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const btn = p => h(I.AddNodeButton, p);
  return {
    name: 'AddNodeButton',
    try: {
      render: () => btn({ onAdd: () => {} }),
      code: '<IFS.AddNodeButton onAdd={name => …} />',
    },
    rows: {
      states: [
        { name: 'Rest', text: 'Ready to add a subnode.', render: () => btn({}) },
        { name: 'Hover', code: 'state="hover"', text: 'The pointer is on the button.', render: () => btn({ state: 'hover' }) },
        { name: 'Pressed', code: 'state="pressed"', text: 'Just clicked: the name field opens, still empty.', render: () => btn({ state: 'pressed' }) },
        { name: 'Typing', code: 'editing', text: 'Naming the new subnode: Enter or the check confirms, Esc cancels.', render: () => btn({ state: 'typing', defaultValue: 'Feeder reliability' }) },
        { name: 'Disabled', code: 'disabled disabledReason="…"', text: 'Not available now; the tooltip says why.', render: () => btn({ disabled: true, disabledReason: 'Only framework owners can add nodes' }) },
      ],
    },
  };
})();
