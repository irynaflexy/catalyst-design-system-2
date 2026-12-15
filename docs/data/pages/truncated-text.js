/* TruncatedText page spec (Dec 11): one real example in Try it, named rows below. Every visual is the real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const NAME = 'Substation transformer replacement and feeder backup tie, phase 2';
  const t = mode => h('div', { className: 't-body-m-regular', style: { inlineSize: '100%', maxInlineSize: '14rem', color: 'var(--color-text)' } }, h(I.TruncatedText, { mode }, NAME));
  return {
    name: 'TruncatedText',
    try: {
      render: () => t('end'),
      code: '<IFS.TruncatedText mode="end">Substation transformer replacement and feeder backup tie, phase 2</IFS.TruncatedText>',
    },
    rows: {
      variants: [
        { name: 'End', code: 'mode="end"', text: 'Cuts the end; the start of the name is what people know. The default.', render: () => t('end') },
        { name: 'Middle', code: 'mode="middle"', text: 'Keeps the start and the end, such as a phase or version.', render: () => t('middle') },
        { name: 'Start', code: 'mode="start"', text: 'Keeps the end, where names differ only at the end.', render: () => t('start') },
        { name: 'Wrap', code: 'mode="wrap"', text: 'Shows the whole name on more lines.', render: () => t('wrap') },
        { name: 'Segment', code: 'mode="segment"', text: 'Cuts at word breaks between parts of the name.', render: () => t('segment') },
      ],
    },
  };
})();
