import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DialogActions, dialogActionsClasses, dialogActionsTokens } from '@flaut-travel/react-md3e/dialog';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(DialogActions, props, 'Dialog commands'));
const rootClasses = (html) => html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

function nativeRoot(props) {
  let element = DialogActions(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('DA-SLOT-01/02/05 default DialogActions remains one passive root with normalized stacking', () => {
  const html = render();

  assert.match(html, /^<div\b[^>]*>Dialog commands<\/div>$/);
  assert.match(html, /class="[^"]+"/);
  assert.ok(rootClasses(html).includes(dialogActionsClasses.root));
  assert.ok(!rootClasses(html).includes(dialogActionsClasses.stacked));
  assert.match(html, /data-md3-dialog-actions=""/);
  assert.match(html, /data-stacked="false"/);
  assert.equal((html.match(/<div\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /role=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.doesNotMatch(render({ id: 'legacy-id', className: 'legacy-class' }), /legacy-id|legacy-class/);
});

test('DA-SLOT-02/03/04 callbacks preserve action order and native decorations with protected stacking', () => {
  const states = [];
  const children = [
    createElement('button', { key: 'cancel', type: 'button' }, 'Cancel'),
    createElement('button', { key: 'confirm', type: 'submit' }, 'Confirm'),
  ];
  const html = renderToStaticMarkup(
    createElement(DialogActions, {
      children,
      stacked: true,
      slots: { root: 'section' },
      slotProps: {
        root: (state) => {
          states.push(state);

          return {
            'id': 'dialog-commands',
            'dir': 'rtl',
            'className': 'consumer-actions',
            'style': { gap: 12, paddingInline: 20 },
            'aria-label': 'Dialog commands',
            'data-stacked': 'incorrect',
            'data-md3-dialog-actions': 'incorrect',
          };
        },
      },
    }),
  );

  assert.equal(states.length, 1);
  assert.equal(states[0].children, children);
  assert.equal(states[0].stacked, true);
  assert.match(html, /^<section /);
  assert.match(html, /id="dialog-commands"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*consumer-actions[^"]*"/);
  assert.ok(rootClasses(html).includes(dialogActionsClasses.root));
  assert.ok(rootClasses(html).includes(dialogActionsClasses.stacked));
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-actions');
  assert.match(html, /gap:12px/);
  assert.match(html, /padding-inline:20px/);
  assert.match(html, /aria-label="Dialog commands"/);
  assert.match(html, /data-md3-dialog-actions=""/);
  assert.match(html, /data-stacked="true"/);
  assert.match(html, /<button type="button">Cancel<\/button><button type="submit">Confirm<\/button>/);
  assert.doesNotMatch(html, /incorrect|ownerState=|slotProps=|slots=/);

  const absent = [];

  DialogActions({
    slotProps: {
      root: (state) => {
        absent.push(state);

        return {};
      },
    },
  });
  assert.deepEqual(absent, [{ children: undefined, stacked: false }]);
});

test('DA-SLOT-04/05 forwarding roots retain native handlers and React 19 ref cleanup without eager activation', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const root = nativeRoot({
    children: 'Forwarded commands',
    slots: { root: (props) => createElement('article', { ...props, 'data-forwarded': '' }) },
    slotProps: { root: { ref, onClick: (event) => calls.push(event) } },
  });

  assert.deepEqual(calls, []);

  const node = { nodeType: 1 };
  const event = new Event('click');
  const cleanup = root.props.ref(node);

  root.props.onClick(event);
  cleanup();
  assert.equal(root.type, 'article');
  assert.equal(root.props.ref, ref);
  assert.equal(root.props.children, 'Forwarded commands');
  assert.ok(root.props.className.split(' ').includes(dialogActionsClasses.root));
  assert.ok(!root.props.className.split(' ').includes(dialogActionsClasses.stacked));
  assert.deepEqual(calls, [node, event]);
  assert.deepEqual(cleanups, [node]);
});

test('DA-SLOT-06 registered replacements and parent composition retain content and both native behaviors', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('article', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const html = render({ slots: { root: OwnRoot }, slotProps: { root: { id: 'own-actions' } } });

  assert.match(html, /^<article /);
  assert.match(html, /id="own-actions"/);
  assert.match(html, /data-md3-dialog-actions=""/);
  assert.match(html, /data-own-root=""/);
  assert.ok(rootClasses(html).includes(dialogActionsClasses.root));
  assert.ok(!rootClasses(html).includes(dialogActionsClasses.stacked));
  assert.match(html, />Dialog commands<\/article>$/);

  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(DialogActions, {
      children: 'Composed commands',
      stacked: true,
      slotProps: {
        root: () => ({
          className: 'consumer-actions',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-actions',
      className: 'parent-actions',
      ref: () => () => cleanups.push('parent'),
      onClick: () => calls.push('parent'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onClick(new Event('click'));
  cleanup();
  assert.equal(root.props.id, 'composed-actions');
  assert.equal(root.props['data-stacked'], true);
  assert.equal(root.props.children, 'Composed commands');
  assert.match(root.props.className, /consumer-actions/);
  assert.match(root.props.className, /parent-actions/);
  assert.ok(root.props.className.split(' ').includes(dialogActionsClasses.root));
  assert.ok(root.props.className.split(' ').includes(dialogActionsClasses.stacked));
  assert.deepEqual(calls, ['consumer', 'parent']);
  assert.deepEqual(cleanups, ['consumer', 'parent']);

  const passive = renderToStaticMarkup(createSlotElement(DialogActions, { id: 'passive-actions' }, 'Passive commands'));

  assert.match(passive, /id="passive-actions"/);
  assert.match(passive, />Passive commands<\/div>$/);
});

test('DA-CSS-03/04/06 root and ancestor token styles remain native input without copied public defaults', () => {
  const html = render({
    stacked: true,
    slotProps: {
      root: {
        style: {
          [dialogActionsTokens.paddingBlock]: '12px',
          [dialogActionsTokens.paddingBlockStart]: '16px',
          [dialogActionsTokens.paddingBlockEnd]: '20px',
          [dialogActionsTokens.minHeight]: '64px',
        },
      },
    },
  });

  assert.match(html, /--md-comp-dialog-actions-padding-block:12px/);
  assert.match(html, /--md-comp-dialog-actions-padding-block-start:16px/);
  assert.match(html, /--md-comp-dialog-actions-padding-block-end:20px/);
  assert.match(html, /--md-comp-dialog-actions-min-height:64px/);
  assert.ok(rootClasses(html).includes(dialogActionsClasses.root));
  assert.ok(rootClasses(html).includes(dialogActionsClasses.stacked));

  const inherited = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [dialogActionsTokens.paddingBlock]: '12px', [dialogActionsTokens.paddingBlockEnd]: '20px' } },
      createElement(DialogActions, { stacked: true }, 'Inherited commands'),
    ),
  );

  assert.equal((inherited.match(/style=/g) ?? []).length, 1);
  assert.equal((inherited.match(/--md-comp-dialog-actions-padding-block:/g) ?? []).length, 1);
  assert.equal((inherited.match(/--md-comp-dialog-actions-padding-block-end:/g) ?? []).length, 1);
  assert.doesNotMatch(inherited, /--_dialog-actions|--_md3e-context/);
});
