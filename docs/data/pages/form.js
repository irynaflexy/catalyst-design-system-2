/* Form page spec (Dec 11): a whole example form in Try it, as AppShell shows a whole frame; states as named rows.
   Form has no variants or sizes. The required note is its part. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const FILLED = { name: 'Fleet renewal', category: 'Option 1', amount: 1250000 };
  const EMPTY = { name: '', category: null, amount: null };
  function ExampleForm({ start }) {
    const ref = React.useRef(null);
    const [v, setV] = React.useState(start === 'errors' ? EMPTY : FILLED);
    const [tried, setTried] = React.useState(start === 'errors');
    const [busy, setBusy] = React.useState(start === 'saving');
    const set = k => x => setV(o => Object.assign({}, o, { [k]: x }));
    const err = {
      name: tried && !v.name.trim() ? 'Enter a project name.' : undefined,
      category: tried && !v.category ? 'Choose a category.' : undefined,
      amount: tried && v.amount == null ? 'Enter a budget of $0 or more.' : undefined,
    };
    const save = e => {
      if (e && e.preventDefault) e.preventDefault();
      setTried(true);
      if (!v.name.trim() || !v.category || v.amount == null) { setTimeout(() => I.focusFirstError(ref.current), 0); return; }
      setBusy(true);
      setTimeout(() => { setBusy(false); setTried(false); }, 1600);
    };
    return h('div', { ref, style: { inlineSize: '100%', maxInlineSize: '28rem' } },
      h(I.Form, { busy, onSubmit: save, noValidate: true, 'aria-label': 'New project' },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-400)' } },
          h(I.RequiredNote),
          h(I.TextField, { label: 'Project name', required: true, value: v.name, onChange: set('name'), error: err.name }),
          h(I.Select, { label: 'Category', required: true, options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'], value: v.category, onChange: set('category'), error: err.category }),
          h(I.NumberField, { label: 'Budget', required: true, format: 'money', value: v.amount, onChange: set('amount'), error: err.amount, description: 'The total over the life of the project.' }),
          h('div', { style: { display: 'flex', gap: 'var(--space-200)' } },
            h(I.Button, { type: 'primary', loading: busy, onClick: save }, 'Primary button'),
            h(I.Button, { type: 'tertiary', disabled: busy, disabledReason: 'Wait for the save to finish.', onClick: () => { setV(FILLED); setTried(false); } }, 'Secondary button')))));
  }
  return {
    name: 'Form',
    try: {
      render: () => h(ExampleForm, { start: 'filled' }),
      code: '<IFS.Form busy={saving} onSubmit={save}><IFS.RequiredNote /><IFS.TextField label="Project name" required … />…</IFS.Form>',
    },
    rows: {
      states: [
        { name: 'Ready', text: 'Filled in and ready to save.', render: () => h(ExampleForm, { start: 'filled' }) },
        { name: 'Missing fields', code: 'IFS.focusFirstError()', text: 'Each missing field says what it needs; focus goes to the first one.', render: () => h(ExampleForm, { start: 'errors' }) },
        { name: 'Saving', code: 'busy', text: 'The fields lock and the primary button shows the loader until it is done.', render: () => h(ExampleForm, { start: 'saving' }) },
      ],
    },
    parts: {
      RequiredNote: { code: '<IFS.RequiredNote />', text: 'The line at the top of a form with any required field.', render: () => h(I.RequiredNote) },
    },
    dd: [
      { kind: 'do', cap: 'The required note when a field is required', why: 'People learn what the asterisk means before they start (rule 14.4).', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)', inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.RequiredNote), h(I.TextField, { size: 'm', label: 'Project name', required: true })) },
      { kind: 'dont', cap: 'An asterisk with no note', why: 'Nothing explains the mark.', render: () => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-300)', inlineSize: '100%', maxInlineSize: '18rem' } }, h(I.TextField, { size: 'm', label: 'Project name', required: true })) },
    ],
    anatomy: {
    // Owner Dec 17 ("Yes, all inputs"): anatomy names the parts; error and warning looks stay in States
      render: () => h('div', { style: { inlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-400)', paddingBlock: 'var(--space-800)' } }, // room for the pins above and below
        h(I.RequiredNote), h(I.TextField, { label: 'Project name', required: true, tabIndex: -1 }), h(I.Select, { label: 'Category', options: ['Option 1', 'Option 2'], tabIndex: -1 }),
        h('div', { style: { display: 'flex', gap: 'var(--space-200)' } }, h(I.Button, { type: 'primary', tabIndex: -1 }, 'Primary button'), h(I.Button, { type: 'tertiary', tabIndex: -1 }, 'Secondary button'))),
      parts: [
        { selector: '.ifs-required-note', at: 'start' },
        { selector: '.ifs-field__control', below: true },
        { selector: '.ifs-button--primary', below: true },
        { selector: '.ifs-button--tertiary', below: true },
      ],
    },
  };
})();
