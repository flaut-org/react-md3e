import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { DialogTitle } from '@flaut-travel/react-md3e/dialog';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) =>
  renderToStaticMarkup(createElement(BaseDialog.Root, { open: true }, createElement(DialogTitle, props)));

test('DT-S01/02/08 default DialogTitle preserves one native heading and accepts native fields only through root', () => {
  const html = render({ children: 'Choose a journey' });

  assert.match(html, /^<h2\b/);
  assert.equal((html.match(/<h2\b/g) ?? []).length, 1);
  assert.match(html, /data-md3-dialog-title=""/);
  assert.match(html, /data-has-icon="false"/);
  assert.match(html, />Choose a journey<\/h2>$/);
  assert.doesNotMatch(html, /<span|tabindex=|slotProps=|ownerState=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-heading', className: 'legacy-class' }), /legacy-heading|legacy-class/);
});

test('DT-S04/05/07 callback root IDs reach Base UI registration before native or forwarding rendering', () => {
  const children = createElement('strong', null, 'Choose a journey');
  const states = [];
  const icon = createElement('svg', { 'data-symbol': 'journey', 'viewBox': '0 0 24 24' });
  const html = render({
    children,
    icon,
    slots: { root: 'h3', icon: 'i' },
    slotProps: {
      root: (state) => {
        states.push(['root', state]);

        return {
          'id': 'journey-heading',
          'dir': 'rtl',
          'className': 'consumer-title',
          'style': { paddingInline: 20 },
          'data-md3-dialog-title': 'incorrect',
          'data-has-icon': false,
        };
      },
      icon: (state) => {
        states.push(['icon', state]);

        return { 'className': 'consumer-icon', 'aria-hidden': false, 'data-icon-slot': '' };
      },
    },
  });

  assert.deepEqual(
    states.map(([slot]) => slot),
    ['root', 'icon'],
  );
  assert.equal(states[0][1], states[1][1]);
  assert.equal(states[0][1].children, children);
  assert.equal(states[0][1].icon, icon);
  assert.equal(states[0][1].hasIcon, true);
  assert.match(html, /^<h3\b/);
  assert.match(html, /id="journey-heading"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-title[^"]*"/);
  assert.match(html, /class="[^"]*consumer-icon[^"]*"/);
  assert.match(html, /style="padding-inline:20px"/);
  assert.match(html, /data-md3-dialog-title=""/);
  assert.match(html, /data-has-icon="true"/);
  assert.match(html, /<i[^>]*aria-hidden="true"[^>]*><svg/);
  assert.match(html, /<\/i><strong>Choose a journey<\/strong><\/h3>$/);
  assert.doesNotMatch(html, /incorrect|slotProps=|ownerState=|slots=/);

  const primitive = DialogTitle({ children: 'Named', slotProps: { root: () => ({ id: 'registered-title' }) } });

  assert.equal(primitive.props.id, 'registered-title');
  assert.equal(typeof primitive.props.className, 'string');
  assert.notEqual(primitive.props.className, '');
});

test('DT-S02/05 missing icons do not mount or evaluate an icon slot', () => {
  let iconCallbacks = 0;
  const states = [];
  const html = render({
    children: 'Plain heading',
    slotProps: {
      root: (state) => {
        states.push(state);

        return {};
      },
      icon: () => {
        iconCallbacks += 1;

        return {};
      },
    },
  });

  assert.equal(iconCallbacks, 0);
  assert.deepEqual(states, [{ children: 'Plain heading', icon: undefined, hasIcon: false }]);
  assert.doesNotMatch(html, /<span/);
});

test('DT-S06/07 native handlers and both React19 ref cleanups survive DialogTitle composition', () => {
  const calls = [];
  const cleanups = [];
  const element = renderSlotElement(
    createElement(DialogTitle, {
      children: 'Composed heading',
      slotProps: {
        root: () => ({
          id: 'consumer-heading',
          className: 'consumer-title',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'primitive-heading',
      className: 'primitive-title',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const primitive = DialogTitle(element.props);
  const cleanup = primitive.props.ref({ nodeType: 1 });

  primitive.props.onClick(new Event('click'));
  cleanup();
  assert.equal(primitive.props.id, 'primitive-heading');
  assert.match(primitive.props.className, /consumer-title/);
  assert.match(primitive.props.className, /primitive-title/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});

test('DT-S01/04/07 registered own-only root and icon replacements retain native decorations and owned content', () => {
  function OwnHeading({ children, slotProps }) {
    return createElement('h2', { ...slotProps.root, 'data-own-heading': '' }, children);
  }

  function OwnIcon({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-icon': '' }, children);
  }

  registerSlotComponent(OwnHeading);
  registerSlotComponent(OwnIcon);

  const html = render({
    children: 'Registered heading',
    icon: '◆',
    slots: { root: OwnHeading, icon: OwnIcon },
    slotProps: { root: { id: 'own-heading' }, icon: { 'data-decoration': 'journey' } },
  });

  assert.match(html, /^<h2\b/);
  assert.match(html, /data-own-heading=""/);
  assert.match(html, /id="own-heading"/);
  assert.match(html, /data-own-icon=""/);
  assert.match(html, /data-decoration="journey"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, />◆<\/span>Registered heading<\/h2>$/);
  assert.equal((html.match(/<h2\b/g) ?? []).length, 1);
  assert.equal((html.match(/<span\b/g) ?? []).length, 1);
});
