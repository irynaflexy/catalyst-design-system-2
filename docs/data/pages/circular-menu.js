/* CircularMenu page spec (Dec 11): one real example in Try it; variants and states as named rows, as on Button.
   Wide rows: drawn at real size. No live shortcuts here (every row would listen for them); the hotkey text still shows. Direction buttons are its part. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const ACTS = [
    { direction: 'top', label: 'Action 1', hotkey: '⌘1' },
    { direction: 'right', label: 'Action 2', hotkey: '⌘2' },
    { direction: 'bottom', label: 'Action 3', hotkey: '⌘3' },
    { direction: 'left', label: 'Action 4', hotkey: '⌘4' },
  ];
  const menu = (p, acts) => h(I.CircularMenu, Object.assign({ actions: acts || ACTS, 'aria-label': 'Node actions' }, p));
  const cm = menu;
  const row = (...k) => h('div', { style: { display: 'flex', gap: 'var(--space-400)', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' } }, ...k);
  const withState = s => ACTS.map(a => a.direction === 'right' ? Object.assign({}, a, s) : a);
  return {
    name: 'CircularMenu',
    // Owner Dec 17: two-column rows like every other page (the menu, 341 wide, fits the picture column)
    try: {
      render: () => menu({}),
      code: '<IFS.CircularMenu actions={[{ direction: "top", label: "Action 1", hotkey: "⌘1", onSelect: … }, …]} />',
    },
    rows: {
      variants: [
        { name: 'Four actions', code: 'actions={[…4]}', text: 'One action on each side of the node; the most it holds.', render: () => cm({}) },
        { name: 'Three actions', code: 'actions={[…3]}', text: 'One side stays empty.', render: () => cm({}, ACTS.slice(0, 3)) },
        { name: 'Two actions', code: 'actions={[…2]}', text: 'The fewest; for one action use a button.', render: () => cm({}, [ACTS[1], ACTS[3]]) },
      ],
      states: [
        { name: 'Rest', text: 'Every action ready, with its hotkey.', render: () => cm({}) },
        { name: 'Hover', code: 'hover="right"', text: 'The wedge toward the action under the pointer lights up (Action 2).', render: () => cm({ hover: 'right' }) },
        { name: 'Pressed', code: "{ state: 'pressed' }", text: 'While an action is held (Action 2).', render: () => cm({}, withState({ state: 'pressed' })) },
        { name: 'Focus', code: "{ state: 'focus' }", text: 'Keyboard focus; arrows move by direction (Action 2).', render: () => cm({}, withState({ state: 'focus' })) },
        { name: 'Disabled', code: '{ disabled: true }', text: 'An action that does not apply right now (Action 2).', render: () => cm({}, withState({ disabled: true })) },
      ],
    },
    anatomy: {
      // Owner Dec 17: a real anatomy, pinned like Button's
      render: () => menu({}, [ACTS[0], ACTS[1]]),
      parts: [
        { selector: '.ifs-circular-button--top .ifs-circular-button__label', at: 'start' },
        { selector: '.ifs-circular-button--top .ifs-hotkey' },
        { selector: '.ifs-circular-button--right .ifs-circular-button__arrow' },
        { selector: '.ifs-circular-menu__hub', below: true },
        { selector: '.ifs-circular-button--right', below: true },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Two to four actions, one per side', why: 'Each action keeps its side on every node, so people learn where it is.', render: () => menu({}, [ACTS[1], ACTS[3]]) },
      { kind: 'dont', cap: 'One action alone', why: 'One action is a button; a menu of one makes people aim for nothing.', render: () => menu({}, [ACTS[0]]) },
      { kind: 'do', cap: 'A short verb and its shortcut on each action', why: 'People repeat these actions; the shortcut makes the next time faster.', render: () => menu({}, [{ direction: 'top', label: 'Add', hotkey: '⌘1' }, { direction: 'bottom', label: 'Link', hotkey: '⌘2' }]) },
      { kind: 'dont', cap: 'Long labels or page actions', why: 'Labels stay one or two words; actions for the whole page go in the toolbar.', render: () => menu({}, [{ direction: 'top', label: 'Export the whole page', hotkey: '⌘1' }, { direction: 'bottom', label: 'Link', hotkey: '⌘2' }]) },
    ],
    live: {
      'wf-node': () => menu({}, ACTS),
      'wf-same': () => menu({}, [{ direction: 'top', label: 'Add', hotkey: '⌘1' }, { direction: 'right', label: 'Link', hotkey: '⌘2' }, { direction: 'bottom', label: 'Edit', hotkey: '⌘3' }]),
    },
    parts: {
      CircularButton: { code: "{ direction: 'top', label, hotkey }", text: 'One direction button: its label and hotkey, on one side of the hub.', render: () => cm({}, [ACTS[0], ACTS[2]]) },
    },
  };
})();
