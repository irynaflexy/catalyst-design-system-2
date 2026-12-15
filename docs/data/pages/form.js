/* Form page spec (Dec 11): a whole example form in Try it, as AppShell shows a whole frame; states as named rows.
   Form has no variants or sizes. The required note is its part. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const FILLED = { name: 'Substation 12 refurbishment', portfolio: 'Substations', budget: 1200000 };
  const EMPTY = { name: '', portfolio: null, budget: null };
  function ExampleForm({ start }) {
    const ref = React.useRef(null);
    const [v, setV] = React.useState(start === 'errors' ? EMPTY : FILLED);
    const [tried, setTried] = React.useState(start === 'errors');
    const [busy, setBusy] = React.useState(start === 'saving');
    const set = k => x => setV(o => Object.assign({}, o, { [k]: x }));
    const err = {
      name: tried && !v.name.trim() ? 'Enter a name.' : undefined,
      portfolio: tried && !v.portfolio ? 'Choose a portfolio.' : undefined,
      budget: tried && v.budget == null ? 'Enter a budget.' : undefined,
    };
    const save = e => {
      if (e && e.preventDefault) e.preventDefault();
      setTried(true);
      if (!v.name.trim() || !v.portfolio || v.budget == null) { setTimeout(() => I.focusFirstError(ref.current), 0); return; }
      setBusy(true);
      setTimeout(() => { setBusy(false); setTried(false); }, 1600);
    };
    return h('div', { ref, style: { inlineSize: '100%', maxInlineSize: '28rem' } },
      h(I.Form, { busy, onSubmit: save, noValidate: true, 'aria-label': 'New investment' },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-400)' } },
          h(I.RequiredNote),
          h(I.TextField, { label: 'Investment name', required: true, value: v.name, onChange: set('name'), error: err.name }),
          h(I.Select, { label: 'Portfolio', required: true, options: ['Substations', 'Transmission', 'Fleet', 'Facilities'], value: v.portfolio, onChange: set('portfolio'), error: err.portfolio }),
          h(I.NumberField, { label: 'Budget', required: true, format: 'money', value: v.budget, onChange: set('budget'), error: err.budget, description: 'The total over the plan period.' }),
          h('div', { style: { display: 'flex', gap: 'var(--space-200)' } },
            h(I.Button, { type: 'primary', loading: busy, onClick: save }, busy ? 'Saving' : 'Save'),
            h(I.Button, { type: 'tertiary', disabled: busy, disabledReason: 'Wait for the save to finish.', onClick: () => { setV(FILLED); setTried(false); } }, 'Cancel')))));
  }
  return {
    name: 'Form',
    try: {
      render: () => h(ExampleForm, { start: 'filled' }),
      code: '<IFS.Form busy={saving} onSubmit={save}><IFS.RequiredNote /><IFS.TextField label="Investment name" required … />…</IFS.Form>',
    },
    rows: {
      states: [
        { name: 'Ready', text: 'Filled in and ready to save.', render: () => h(ExampleForm, { start: 'filled' }) },
        { name: 'Missing fields', code: 'IFS.focusFirstError()', text: 'Each missing field says what it needs; focus goes to the first one.', render: () => h(ExampleForm, { start: 'errors' }) },
        { name: 'Saving', code: 'busy', text: 'The fields lock and Save shows the loader until it is done.', render: () => h(ExampleForm, { start: 'saving' }) },
      ],
    },
    parts: {
      RequiredNote: { code: '<IFS.RequiredNote />', text: 'The line at the top of a form with any required field.', render: () => h(I.RequiredNote) },
    },
  };
})();
