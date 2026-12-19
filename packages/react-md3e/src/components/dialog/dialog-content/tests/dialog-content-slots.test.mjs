import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DialogContent } from '@flaut-travel/react-md3e/dialog';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(DialogContent, props, 'Dialog body'));

function nativeRoot(props) {
  let element = DialogContent(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('DCO-01/03/06 default DialogContent remains one passive content wrapper with normalized dividers', () => {
  const html = render();

  assert.match(html, /^<div class="[^"]+" data-md3-dialog-content="" data-dividers="false">Dialog body<\/div>$/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('DCO-02/04/05 callbacks retain nested content, native decorations and component-owned divider markers', () => {
  const states = [];
  const children = [
    createElement('h3', { key: 'heading' }, 'Detailed conditions'),
    createElement('p', { key: 'body' }, 'Long supporting content '.repeat(20)),
  ];
  const html = renderToStaticMarkup(
    createElement(DialogContent, {
      children,
      dividers: true,
      slots: { root: 'section' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'dialog-body',
            'tabIndex': -1,
            'dir': 'rtl',
            'className': 'consumer-body',
            'style': { maxBlockSize: 300, paddingInline: 20 },
            'aria-label': 'Detailed conditions',
            'data-dividers': 'incorrect',
            'data-md3-dialog-content': 'incorrect',
          };
        },
      },
    }),
  );

  assert.equal(states.length, 1);
  assert.equal(states[0].children, children);
  assert.equal(states[0].dividers, true);
  assert.match(html, /^<section /);
  assert.match(html, /id="dialog-body"/);
  assert.match(html, /tabindex="-1"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-body[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-body');
  assert.match(html, /max-block-size:300px/);
  assert.match(html, /padding-inline:20px/);
  assert.match(html, /aria-label="Detailed conditions"/);
  assert.match(html, /data-md3-dialog-content=""/);
  assert.match(html, /data-dividers="true"/);
  assert.match(html, /<h3>Detailed conditions<\/h3><p>Long supporting content /);
  assert.match(html, /<\/p><\/section>$/);
  assert.doesNotMatch(html, /incorrect|ownerState=|slotProps=|slots=/);

  const absent = [];

  DialogContent({
    slotProps: {
      root: (state) => {
        absent.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(absent, [{ children: undefined, dividers: false }]);
});

test('DCO-06 forwarding roots receive native handlers and React 19 ref cleanup without eager invocation', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const root = nativeRoot({
    children: 'Forwarded body',
    slots: { root: (props) => createElement('article', { ...props, 'data-forwarded': '' }) },
    slotProps: { root: { ref, onScroll: (event) => calls.push(event) } },
  });

  assert.deepEqual(calls, []);

  const node = { nodeType: 1 };
  const event = new Event('scroll');
  const cleanup = root.props.ref(node);

  root.props.onScroll(event);
  cleanup();
  assert.equal(root.type, 'article');
  assert.equal(root.props.ref, ref);
  assert.equal(root.props.children, 'Forwarded body');
  assert.deepEqual(calls, [node, event]);
  assert.deepEqual(cleanups, [node]);
});

test('DCO-07 registered own-only replacements and parent composition retain decorators, children and both ref behaviors', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'own-content' } } });

  assert.match(html, /^<article /);
  assert.match(html, /id="own-content"/);
  assert.match(html, /data-md3-dialog-content=""/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, />Dialog body<\/article>$/);

  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(DialogContent, {
      children: 'Composed body',
      dividers: true,
      slotProps: {
        root: () => ({
          className: 'consumer-body',
          ref: () => () => cleanups.push('consumer'),
          onScroll: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-body',
      className: 'parent-body',
      ref: () => () => cleanups.push('parent'),
      onScroll: () => calls.push('parent'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onScroll(new Event('scroll'));
  cleanup();
  assert.equal(root.props.id, 'composed-body');
  assert.equal(root.props['data-dividers'], true);
  assert.equal(root.props.children, 'Composed body');
  assert.match(root.props.className, /consumer-body/);
  assert.match(root.props.className, /parent-body/);
  assert.deepEqual(calls, ['consumer', 'parent']);
  assert.deepEqual(cleanups, ['consumer', 'parent']);

  const passive = renderToStaticMarkup(createSlotElement(DialogContent, { id: 'passive-body' }, 'Passive body'));

  assert.match(passive, /id="passive-body"/);
  assert.match(passive, />Passive body<\/div>$/);
});
