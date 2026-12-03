import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Badge } from '@flaut-travel/react-md3e/badge';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props, children) => renderToStaticMarkup(createElement(Badge, props, children));

test('BADGE-SLOT-G1/L1/V1 default anatomy preserves the anchor and Material indicator selectors', () => {
  const html = render({ badgeContent: 12 }, createElement('svg', { 'aria-hidden': true }));

  assert.match(html, /^<span class="[^"]+" data-md3-badge="" data-anchored="true">/);
  assert.match(html, /<svg aria-hidden="true"><\/svg><span class="[^"]+" aria-hidden="true"/);
  assert.match(html, /data-md3-badge-indicator="" data-variant="large" data-invisible="false">12<\/span><\/span>$/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 2);
  assert.doesNotMatch(html, /tabindex=|ownerState=|slots=|slotProps=/);

  for (const children of [null, undefined, false, true]) {
    assert.match(render({}, children), /data-anchored="false"/);
  }

  assert.match(render({}, 0), /data-anchored="true">0<span /);
  assert.match(render({ invisible: true }, 'Inbox'), /data-anchored="true">Inbox<span /);
  assert.match(render({ invisible: true }, 'Inbox'), /data-invisible="true"/);
});

test('BADGE-SLOT-L1/I1/N2 slot decorations merge while content and indicator semantics remain owned', () => {
  const html = render(
    {
      'badgeContent': 7,
      'id': 'ignored-top-id',
      'className': 'ignored-top-class',
      'aria-label': 'ignored-top-aria',
      'slotProps': {
        root: {
          'id': 'inbox',
          'dir': 'rtl',
          'aria-label': 'Inbox, 7 unread messages',
          'className': 'consumer-root',
          'style': { marginInline: 8 },
          'data-md3-badge': 'wrong',
          'data-anchored': false,
          'children': 'Injected root',
          'dangerouslySetInnerHTML': { __html: '<b>Injected root</b>' },
        },
        badge: {
          'id': 'count',
          'title': '7 unread',
          'className': 'consumer-indicator',
          'style': { color: 'blue' },
          'data-custom': 'indicator',
          'aria-hidden': false,
          'tabIndex': 0,
          'data-md3-badge-indicator': 'wrong',
          'data-variant': 'small',
          'data-invisible': true,
          'children': 'Injected badge',
          'dangerouslySetInnerHTML': { __html: '<b>Injected badge</b>' },
        },
      },
    },
    'Inbox',
  );

  assert.match(html, /id="inbox"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Inbox, 7 unread messages"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-root');
  assert.match(html, /style="margin-inline:8px"/);
  assert.match(html, /data-anchored="true">Inbox<span /);
  assert.match(html, /id="count"/);
  assert.match(html, /title="7 unread"/);
  assert.match(html, /class="[^"]*consumer-indicator[^"]*"/);
  assert.notEqual([...html.matchAll(/class="([^"]*)"/g)][1]?.[1], 'consumer-indicator');
  assert.match(html, /style="color:blue"/);
  assert.match(html, /data-custom="indicator"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /data-variant="large" data-invisible="false">7<\/span><\/span>$/);
  assert.doesNotMatch(html, /wrong|ignored-top|Injected|tabindex=|ownerState=|slots=|slotProps=/);
});

test('BADGE-SLOT-S1 callbacks resolve once per part with current inferred, count and visibility state', () => {
  const rootStates = [];
  const badgeStates = [];
  const slotProps = {
    root: (state) => {
      rootStates.push(state);

      return { 'data-owner-variant': state.variant };
    },
    badge: (state) => {
      badgeStates.push(state);

      return { title: state.label };
    },
  };

  render({ slotProps });
  render({ badgeContent: 100, max: 99, showZero: true, invisible: true, slotProps }, 'Inbox');
  render({ badgeContent: 0, slotProps });

  assert.deepEqual(rootStates, [
    {
      badgeContent: undefined,
      variant: 'small',
      max: 999,
      showZero: false,
      invisible: false,
      label: '',
      hidden: false,
      anchored: false,
    },
    {
      badgeContent: 100,
      variant: 'large',
      max: 99,
      showZero: true,
      invisible: true,
      label: '99+',
      hidden: true,
      anchored: true,
    },
    {
      badgeContent: 0,
      variant: 'large',
      max: 999,
      showZero: false,
      invisible: false,
      label: '0',
      hidden: true,
      anchored: false,
    },
  ]);
  assert.deepEqual(badgeStates, rootStates);
  assert.ok(rootStates.every((state, index) => state === badgeStates[index]));
});

test('BADGE-SLOT-G1/I1/N1 native and forwarding replacements preserve both parts and decorative focus', () => {
  const ForwardedRoot = (props) => createElement('div', { ...props, 'data-forwarded-root': '' });
  const ForwardedBadge = (props) => createElement('mark', { ...props, 'data-forwarded-badge': '' });

  for (const slots of [
    { root: 'div', badge: 'mark' },
    { root: ForwardedRoot, badge: ForwardedBadge },
  ]) {
    const html = render(
      { badgeContent: 'Updated', slots, slotProps: { root: { id: 'root' }, badge: { id: 'indicator' } } },
      'Inbox',
    );

    assert.match(html, /^<div /);
    assert.match(html, /id="root"/);
    assert.match(html, /data-md3-badge="" data-anchored="true"/);
    assert.match(html, />Inbox<mark /);
    assert.match(html, /id="indicator"/);
    assert.match(html, /tabindex="-1" aria-hidden="true"/);
    assert.match(html, />Upd…<\/mark><\/div>$/);
    assert.equal((html.match(/<mark\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  }
});

test('BADGE-SLOT-I1/N1 both slot event handlers and React 19 callback-ref cleanups are forwarded', () => {
  const calls = [];
  const slot = (name) => ({
    ref: (node) => {
      calls.push([name, node]);

      return () => calls.push(`${name}-cleanup`);
    },
    onClick: (event) => calls.push([name, event]),
  });
  const root = Badge({ badgeContent: 7, slotProps: { root: slot('root'), badge: slot('badge') } });
  const indicator = root.props.children[1];
  const rootNode = { id: 'root' };
  const indicatorNode = { id: 'badge' };
  const event = new Event('click');
  const rootCleanup = root.props.ref(rootNode);
  const indicatorCleanup = indicator.props.ref(indicatorNode);

  root.props.onClick(event);
  indicator.props.onClick(event);
  indicatorCleanup();
  rootCleanup();

  assert.deepEqual(calls, [
    ['root', rootNode],
    ['badge', indicatorNode],
    ['root', event],
    ['badge', event],
    'badge-cleanup',
    'root-cleanup',
  ]);
});

test('BADGE-SLOT-N1 registered own-prop replacements and Badge itself bridge native props without extra DOM', () => {
  function OwnPart({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-part': '' }, children);
  }

  registerSlotComponent(OwnPart, 'root');

  const html = render(
    {
      badgeContent: 8,
      slots: { root: OwnPart, badge: OwnPart },
      slotProps: { root: { id: 'own-root' }, badge: { id: 'own-badge' } },
    },
    'Inbox',
  );

  assert.match(html, /id="own-root"/);
  assert.match(html, /id="own-badge"/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 2);
  assert.equal((html.match(/data-own-part=""/g) ?? []).length, 2);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, />8<\/span><\/span>$/);

  const composed = renderToStaticMarkup(createSlotElement(Badge, { id: 'parent-root' }, 'Parent anchor'));

  assert.match(composed, /id="parent-root"/);
  assert.match(composed, /data-anchored="true">Parent anchor<span /);
});

test('BADGE-SLOT-I1/N1 primitive composition preserves callback state, consumer-first events and both ref cleanups', () => {
  const calls = [];
  const cleanups = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => cleanups.push(name);
  };
  const composed = renderSlotElement(
    createElement(
      Badge,
      {
        badgeContent: 9,
        slotProps: {
          root: (state) => ({
            title: state.label,
            className: 'own-root',
            style: { color: 'blue' },
            ref: ref('consumer-ref'),
            onClick: () => calls.push('consumer-click'),
          }),
        },
      },
      'Inbox',
    ),
    {
      'id': 'primitive-root',
      'aria-label': 'Inbox, 9 unread messages',
      'className': 'primitive-root',
      'style': { padding: 4 },
      'ref': ref('primitive-ref'),
      'onClick': () => calls.push('primitive-click'),
    },
  );
  const root = Badge(composed.props);
  const html = renderToStaticMarkup(root);
  const node = { id: 'root' };
  const cleanup = root.props.ref(node);

  root.props.onClick(new Event('click'));
  cleanup();

  assert.equal(composed.props.ref, undefined);
  assert.equal(composed.props.onClick, undefined);
  assert.match(html, /id="primitive-root"/);
  assert.match(html, /aria-label="Inbox, 9 unread messages"/);
  assert.match(html, /title="9"/);
  assert.match(html, /class="[^"]*own-root[^"]*primitive-root[^"]*"/);
  assert.match(html, /style="padding:4px;color:blue"/);
  assert.match(html, /data-anchored="true">Inbox<span /);
  assert.deepEqual(calls, [['consumer-ref', node], ['primitive-ref', node], 'consumer-click', 'primitive-click']);
  assert.deepEqual(cleanups, ['consumer-ref', 'primitive-ref']);
});
