import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@flaut-travel/react-md3e';
import { Collapsible, collapsibleClasses, collapsibleTokens } from '@flaut-travel/react-md3e/collapsible';

const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) =>
  renderToStaticMarkup(
    createElement(
      Collapsible,
      { trigger: createElement('button', { type: 'button' }, 'Details'), ...props },
      'Content',
    ),
  );
const attribute = (tag, name) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const classes = (tag) => new Set((attribute(tag, 'class') ?? '').split(/\s+/));
const panelTag = (html) => /<(?:div|article|section)\b[^>]*data-md3-collapsible-panel=""[^>]*>/.exec(html)?.[0];

test('CLS-01/04/07 default disclosure preserves its three containers and linked open trigger', () => {
  const html = render({ defaultOpen: true });
  const trigger = /<button\b[^>]*>/.exec(html)[0];
  const panel = panelTag(html);

  assert.equal((html.match(/<div\b/g) ?? []).length, 3);
  assert.ok(classes(/^<div\b[^>]*>/.exec(html)[0]).has(collapsibleClasses.root));
  assert.ok(classes(trigger).has(collapsibleClasses.trigger));
  assert.ok(classes(panel).has(collapsibleClasses.wrapper));
  assert.ok(classes(/<div\b[^>]*>Content<\/div>/.exec(html)[0]).has(collapsibleClasses.wrapperInner));
  assert.match(trigger, /type="button"/);
  assert.equal(attribute(trigger, 'aria-expanded'), 'true');
  assert.equal(attribute(trigger, 'aria-controls'), attribute(panel, 'id'));
  assert.equal(attribute(panel, 'aria-labelledby'), attribute(trigger, 'id'));
  assert.equal(attribute(panel, 'role'), 'region');
  assert.match(html, />Content<\/div><\/div><\/div>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('CLS-02/05/07 real slots receive accepted owner state and keep native IDs and legacy panel decorations', () => {
  const calls = [];
  const stateProps = (part, props) => (state) => {
    calls.push([part, state]);

    return props;
  };
  const html = render({
    open: true,
    defaultOpen: false,
    disabled: true,
    keepMounted: true,
    trigger: createElement(
      Button,
      { variant: 'text', slotProps: { root: { className: 'provided-trigger' } } },
      'Details',
    ),
    slots: { root: 'section', wrapper: 'article', wrapperInner: 'section' },
    panelProps: { id: 'legacy-panel', className: 'legacy-panel', style: { padding: 2, color: 'red' } },
    slotProps: {
      root: stateProps('root', {
        'id': 'disclosure',
        'data-open': 'wrong',
        'data-closed': 'wrong',
        'data-disabled': 'wrong',
      }),
      trigger: stateProps('trigger', { 'id': 'details-trigger', 'className': 'slot-trigger', 'aria-expanded': false }),
      wrapper: stateProps('wrapper', {
        'id': 'details-panel',
        'className': 'slot-panel',
        'style': { padding: 4, background: 'blue' },
        'data-open': 'wrong',
        'data-disabled': 'wrong',
      }),
      wrapperInner: stateProps('inner', { className: 'slot-inner' }),
    },
  });
  const trigger = /<button\b[^>]*>/.exec(html)[0];
  const panel = panelTag(html);

  assert.equal(calls.length, 4);
  assert.deepEqual(new Set(calls.map(([part]) => part)), new Set(['root', 'trigger', 'wrapper', 'inner']));

  for (const [, state] of calls) {
    assert.deepEqual(state, { open: true, disabled: true, keepMounted: true });
  }

  assert.match(html, /^<section[^>]*id="disclosure"/);
  assert.equal(attribute(trigger, 'id'), 'details-trigger');
  assert.equal(attribute(trigger, 'aria-controls'), 'details-panel');
  assert.equal(attribute(trigger, 'aria-expanded'), 'true');
  assert.match(trigger, /disabled=""/);
  assert.match(trigger, /class="[^"]*provided-trigger[^"]*slot-trigger|class="[^"]*slot-trigger[^"]*provided-trigger/);
  assert.equal(attribute(panel, 'id'), 'details-panel');
  assert.equal(attribute(panel, 'aria-labelledby'), 'details-trigger');

  const panelClasses = classes(panel);

  assert.ok(classes(/^<section\b[^>]*>/.exec(html)[0]).has(collapsibleClasses.root));
  assert.ok(classes(trigger).has(collapsibleClasses.trigger));
  assert.ok(panelClasses.has('legacy-panel'));
  assert.ok(panelClasses.has('slot-panel'));
  assert.ok(panelClasses.has(collapsibleClasses.wrapper));
  assert.ok(classes(/<section\b[^>]*>Content<\/section>/.exec(html)[0]).has(collapsibleClasses.wrapperInner));
  assert.ok(panelClasses.size >= 4);
  assert.match(panel, /padding:4px/);
  assert.match(panel, /color:red/);
  assert.match(panel, /background:blue/);
  assert.match(html, /<section class="[^"]*slot-inner[^"]*">Content<\/section>/);
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});

test('CLS-05/07 closed kept panels retain internal hidden state and explicit panel names replace inferred naming', () => {
  const closed = render({
    keepMounted: true,
    slotProps: { wrapper: { 'hidden': false, 'inert': false, 'aria-hidden': false, 'data-open': 'wrong' } },
  });
  const closedPanel = panelTag(closed);
  const named = panelTag(render({ defaultOpen: true, slotProps: { wrapper: { 'aria-label': 'Panel name' } } }));

  assert.match(closedPanel, /hidden=""/);

  assert.equal(attribute(closedPanel, 'data-closed'), '');
  assert.equal(attribute(closedPanel, 'data-open'), undefined);
  assert.match(closed, /Content/);
  assert.equal(attribute(named, 'aria-label'), 'Panel name');
  assert.equal(attribute(named, 'aria-labelledby'), undefined);
});

test('CLS-02/06/07 registered roots retain native decorations, handler composition and root ref cleanup', () => {
  const captured = {};
  const calls = [];
  const attached = [];
  const cleaned = [];

  function OwnBox({ children, slotProps }) {
    const native = slotProps.root;

    captured[native['data-part']] = native;

    return createElement('section', native, children);
  }

  registerSlotComponent(OwnBox);

  const html = render({
    defaultOpen: true,
    slots: { root: OwnBox, wrapper: OwnBox, wrapperInner: OwnBox },
    panelProps: { onMouseEnter: () => calls.push('legacy-panel') },
    slotProps: {
      root: {
        'data-part': 'root',
        'onMouseEnter': () => calls.push('root'),
        'ref': (node) => {
          attached.push(node);

          return () => cleaned.push(node);
        },
      },
      wrapper: { 'data-part': 'panel', 'onMouseEnter': () => calls.push('slot-panel') },
      wrapperInner: { 'data-part': 'inner', 'onMouseEnter': () => calls.push('inner') },
    },
  });

  captured.root.onMouseEnter(new Event('mouseenter'));
  captured.panel.onMouseEnter(new Event('mouseenter'));
  captured.inner.onMouseEnter(new Event('mouseenter'));

  const node = { id: 'native-root' };
  const cleanup = captured.root.ref(node);

  cleanup();
  assert.deepEqual(calls, ['root', 'slot-panel', 'legacy-panel', 'inner']);
  assert.deepEqual(attached, [node]);
  assert.deepEqual(cleaned, [node]);

  const nativeTags = html.match(/<section\b[^>]*>/g);

  assert.ok(classes(nativeTags.find((tag) => attribute(tag, 'data-part') === 'root')).has(collapsibleClasses.root));
  assert.ok(classes(nativeTags.find((tag) => attribute(tag, 'data-part') === 'panel')).has(collapsibleClasses.wrapper));
  assert.ok(
    classes(nativeTags.find((tag) => attribute(tag, 'data-part') === 'inner')).has(collapsibleClasses.wrapperInner),
  );
  assert.equal((html.match(/<section\b/g) ?? []).length, 3);
  assert.match(html, /data-md3-collapsible=""/);
  assert.match(html, /data-md3-collapsible-panel=""/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('CLS-05/07 programmatic disclosure has no invented trigger or inferred region label', () => {
  let triggerCalls = 0;
  const html = render({
    trigger: undefined,
    open: true,
    slotProps: {
      trigger: () => {
        triggerCalls += 1;

        return {};
      },
    },
  });

  assert.equal(triggerCalls, 0);
  assert.doesNotMatch(html, /<button|aria-labelledby=|role="region"|md3e-Collapsible-trigger/);
  assert.match(html, /Content/);
});

test('CLS-ID-01 legacy custom panel IDs match trigger controls in server HTML', () => {
  const html = render({ defaultOpen: true, panelProps: { id: 'custom-panel-id' } });
  const trigger = /<button\b[^>]*>/.exec(html)[0];

  assert.equal(attribute(trigger, 'aria-controls'), 'custom-panel-id');
  assert.equal(attribute(panelTag(html), 'id'), 'custom-panel-id');
});

test('CLS-MOUNT-01 panel styles retain Base UI initial animation suppression', () => {
  const html = render({
    defaultOpen: true,
    panelProps: { style: { animationName: 'legacy-motion', color: 'red' } },
    slotProps: { wrapper: { style: { animationName: 'slot-motion', background: 'blue' } } },
  });
  const panel = panelTag(html);

  assert.match(panel, /animation-name:none/);
  assert.match(panel, /color:red/);
  assert.match(panel, /background:blue/);
  assert.doesNotMatch(panel, /slot-motion|legacy-motion/);
});

test('COL-CSS-01/02 forwarding replacements keep native classes and inherited token input without inline defaults', () => {
  function ForwardBox(props) {
    return createElement('div', props);
  }

  function ForwardTrigger(props) {
    return createElement('button', props);
  }

  const html = renderToStaticMarkup(
    createElement(
      'section',
      {
        style: {
          [collapsibleTokens.overflow]: 'clip',
          [collapsibleTokens.heightTransition]: '180ms ease-out',
          [collapsibleTokens.opacityTransition]: '120ms linear',
        },
      },
      createElement(
        Collapsible,
        {
          defaultOpen: true,
          trigger: createElement(ForwardTrigger, { className: 'provided-trigger' }, 'Details'),
          slots: { root: ForwardBox, wrapper: ForwardBox, wrapperInner: ForwardBox },
          slotProps: {
            root: { 'data-part': 'root', 'className': 'local-root' },
            trigger: { 'data-part': 'trigger', 'className': 'local-trigger' },
            wrapper: { 'data-part': 'wrapper', 'className': 'local-wrapper' },
            wrapperInner: { 'data-part': 'wrapperInner', 'className': 'local-inner' },
          },
        },
        'Content',
      ),
    ),
  );
  const tags = html.match(/<[a-z][^>]*>/g);

  for (const [part, stableClass] of Object.entries(collapsibleClasses)) {
    const tag = tags.find((candidate) => attribute(candidate, 'data-part') === part);

    assert.ok(tag, `${part} reaches a native node`);
    assert.ok(classes(tag).has(stableClass), `${part} retains its stable class`);
  }

  const trigger = tags.find((tag) => attribute(tag, 'data-part') === 'trigger');

  assert.ok(classes(trigger).has('provided-trigger'));
  assert.ok(classes(trigger).has('local-trigger'));
  assert.equal(attribute(trigger, 'aria-expanded'), 'true');
  assert.match(tags[0], /--md-comp-collapsible-height-transition:180ms ease-out/);
  assert.equal(tags.filter((tag) => tag.startsWith('<div')).length, 3);

  for (const tag of tags.slice(1)) {
    assert.doesNotMatch(tag, /--md-comp-collapsible-/, 'native descendants do not shadow inherited tokens');
  }
});
