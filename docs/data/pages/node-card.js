/* NodeCard page spec (Dec 11): the node on the framework canvas. One example in Try it; types, states and the hover actions as
   named rows. Every visual is the real kit (IFS.NodeCard). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const node = p => h(I.NodeCard, Object.assign({ title: 'Grid reliability', badge: 'Objective', caption: '4 value models' }, p));
  return {
    name: 'NodeCard',
    try: {
      render: () => node({ type: 'strategic-objective', counter: 4 }),
      code: '<IFS.NodeCard type="strategic-objective" badge="Objective" title="Grid reliability" caption="4 value models" counter={4} />',
    },
    rows: {
      variants: [
        { name: 'Strategic objective', code: 'type="strategic-objective"', text: 'An objective the framework serves. The default.', render: () => node({ type: 'strategic-objective' }) },
        { name: 'Enterprise goal', code: 'type="enterprise-goal"', text: 'A goal at the top of the framework.', render: () => node({ type: 'enterprise-goal', badge: 'Goal', title: 'Safe, reliable supply', caption: '3 objectives' }) },
        { name: 'Value framework', code: 'type="value-framework"', text: 'The framework itself, between goals and objectives.', render: () => node({ type: 'value-framework', badge: 'Framework', title: 'Value framework 2027', caption: 'Draft' }) },
        { name: 'Value model', code: 'type="value-model"', text: 'A model that scores investments against an objective.', render: () => node({ type: 'value-model', badge: 'Model', title: 'Outage risk model', caption: 'Version 4' }) },
        { name: 'Measure', code: 'type="measure"', text: 'An output a value model produces.', render: () => node({ type: 'measure', badge: 'Measure', title: 'Customer minutes lost', caption: 'Per year' }) },
        { name: 'Subnode', code: 'type="subnode"', text: 'A neutral child node under a coloured one.', render: () => node({ type: 'subnode', badge: undefined, title: 'Feeder reliability', caption: 'Sub-objective' }) },
        { name: 'Document', code: 'type="document"', text: 'A file linked to the framework, with open and delete on hover.', render: () => node({ type: 'document', badge: undefined, title: 'Targets.pdf', caption: '2 days ago' }) },
        { name: 'With counter', code: 'counter={7}', text: 'How many nodes sit under it while it is collapsed.', render: () => node({ type: 'value-model', badge: 'Model', title: 'Value models', caption: 'Collapsed', counter: 7 }) },
      ],
      states: [
        { name: 'Rest', text: 'Ready to select, open or drag.', render: () => node({ type: 'strategic-objective' }) },
        { name: 'Hover', code: 'state="hover"', text: 'The drag handle and hover icons appear.', render: () => node({ type: 'strategic-objective', state: 'hover' }) },
        { name: 'Selected', code: 'selected', text: 'The node you clicked; its links are highlighted.', render: () => node({ type: 'strategic-objective', state: 'select' }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => node({ type: 'strategic-objective', state: 'focus' }) },
        { name: 'Dragging', code: 'state="drag"', text: 'While the node is being moved.', render: () => node({ type: 'strategic-objective', state: 'drag' }) },
        { name: 'Cooper', code: 'cooper', text: 'Cooper suggested or changed this node.', render: () => node({ type: 'strategic-objective', state: 'cooper' }) },
        { name: 'Out of focus', code: 'outOfFocus', text: 'Dimmed while another node and its path are selected.', render: () => node({ type: 'strategic-objective', state: 'out-of-focus' }) },
        { name: 'Checkbox', code: 'checkbox', text: 'Picking nodes for a bulk action.', render: () => node({ type: 'subnode', badge: undefined, title: 'Feeder reliability', caption: 'Sub-objective', state: 'checkbox' }) },
        { name: 'Editing', code: 'editing', text: 'Renaming the node in place.', render: () => node({ type: 'subnode', badge: undefined, title: 'Feeder reliability', caption: 'Sub-objective', state: 'edit' }) },
        { name: 'Disabled', code: 'disabled', text: 'Shown but not available right now.', render: () => node({ type: 'strategic-objective', state: 'disabled' }) },
        { name: 'Loading', code: 'loading', text: 'A skeleton while the node loads.', render: () => h(I.NodeCard, { type: 'skeleton' }) },
      ],
    },
  };
})();
