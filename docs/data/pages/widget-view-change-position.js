/* Widget view change position page spec (Dec 11). Try it = the chip a widget folds into while it is moved. Real kit (IFS.*).
   It has one look and no states of its own. */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  return {
    name: 'Widget view change position',
    try: {
      render: () => h(I.WidgetViewChangePosition, { title: 'Yearly forecast' }),
      code: '<IFS.WidgetViewChangePosition title="Yearly forecast" />',
    },
  };
})();
