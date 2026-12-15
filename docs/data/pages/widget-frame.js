/* Widget frame page spec (Dec 11). Try it = one text widget in its frame; rows = text or chart body, and its drag states. Real kit (IFS.*). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%', maxInlineSize: '24rem' } }, node);
  const MENU = [{ label: 'Remove', icon: 'system-trash-delete', onClick: noop }];
  const text = t => h('p', { className: 't-body-l-regular', style: { margin: 0 } }, t);
  const frame = (p, body) => wrap(h(I.WidgetFrame, { title: 'Reliability', menu: MENU, ...p }, body || text('Reliability gained 5 points of value share, led by the substation upgrade.')));
  const DATA = [{ label: 'FY26', value: 1.6e6 }, { label: 'FY27', value: 1.4e6 }, { label: 'FY28', value: 2.2e6 }, { label: 'FY29', value: 1.5e6 }];
  const money = v => IFS.format.money(v, { unit: 'M' });
  return {
    name: 'Widget frame',
    try: {
      render: () => frame({}),
      code: '<IFS.WidgetFrame title="Reliability" menu={[{ label: \'Remove\', icon: \'system-trash-delete\', onClick: … }]}>…</IFS.WidgetFrame>',
    },
    rows: {
      variants: [
        { name: 'Text', text: 'A written summary in the frame’s padding. The default.', render: () => frame({ title: 'Spend outlook' }, text('Spend is on the $28M budget; two programmes moved to FY28.')) },
        { name: 'Chart', code: 'bare', text: 'A kit chart that brings its own padding.', render: () => frame({ title: 'Yearly forecast', bare: true }, h(I.ColumnChart, { data: DATA, valueLabel: 'Forecast', format: money, height: 160 })) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'The drag handle and Edit with Cooper show in the header.', render: () => frame({ state: 'hover' }) },
        { name: 'Dragging', code: 'state="drag"', text: 'The widget lifted under the pointer while it moves.', render: () => frame({ state: 'drag' }) },
        { name: 'Ghost', code: 'state="ghost"', text: 'Where the widget came from, faded until it is dropped.', render: () => frame({ state: 'ghost' }) },
      ],
    },
  };
})();
