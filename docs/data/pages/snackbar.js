/* Snackbar page spec (Dec 17 night): one line that confirms the person's own action, bottom centre, one action (Undo).
   Every visual is the real kit (IFS.Snackbar, the bar IFS.snackbar shows). Messages to someone else or from the system are ToastNotification. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const UNDO = { label: 'Undo', iconLeft: 'arrow-back-up' };
  const wrap = (node, max) => h('div', { style: { display: 'flex', justifyContent: 'center', inlineSize: '100%', maxInlineSize: max || '30rem' } }, node);
  const bar = (message, action, max) => wrap(h(I.Snackbar, { message, action }), max);
  const LONG = 'Project “Warehouse expansion and logistics modernisation” moved to Deferred';
  return {
    name: 'Snackbar',
    playground: {
      controls: [
        { prop: 'action', label: 'Undo action', kind: 'switch', default: true },
        { prop: 'long', label: 'Long message', kind: 'switch', default: false },
      ],
      render: (p, act) => wrap(h(I.Snackbar, {
        message: p.long ? LONG : 'Project removed',
        action: p.action ? Object.assign({}, UNDO, { onClick: () => act('Pressed “Undo”') }) : undefined,
      }), '24rem'),
      code: p => `IFS.snackbar({ message: "${p.long ? LONG.replace(/“|”/g, '\\"') : 'Project removed'}"${p.action ? ', action: { label: "Undo", iconLeft: "arrow-back-up", onClick: … }' : ''} })`,
    },
    rows: {
      variants: [
        { name: 'With Undo', code: 'action={{ label: "Undo", iconLeft: "arrow-back-up" }}', text: 'The action can be taken back. The one action sits at the end.', render: () => bar('Project removed', UNDO) },
        { name: 'Message only', code: 'message', text: 'Nothing to undo; the line confirms what happened.', render: () => bar('Link copied') },
      ],
    },
    anatomy: {
      render: () => h(I.Snackbar, { message: 'Project removed', action: UNDO }),
      parts: [
        { selector: '.ifs-snackbar-bar', at: 'start', below: true },
        { selector: '.ifs-snackbar-bar__message', at: 'start' },
        { selector: '.ifs-snackbar-bar__action' },
      ],
    },
    dd: [
      { kind: 'do', cap: 'Two to five words, past tense, object first', why: 'People read it in a glance (rule 8.20).', render: () => bar('3 projects moved', UNDO, '24rem') },
      { kind: 'dont', cap: 'A whole sentence', why: 'It runs past one line and ends in an ellipsis.', render: () => bar(LONG, UNDO, '24rem') },
      { kind: 'do', cap: 'Act, then offer Undo', why: 'For an action that can be taken back, Undo replaces a confirmation dialog (rule 8.24).', render: () => bar('Project removed', UNDO, '24rem') },
      { kind: 'dont', cap: 'A label as a prefix', why: 'The words say what happened; never “Success!” or “Done:” (rule 8.54).', render: () => bar('Success! Project removed', undefined, '24rem') },
    ],
  };
})();
