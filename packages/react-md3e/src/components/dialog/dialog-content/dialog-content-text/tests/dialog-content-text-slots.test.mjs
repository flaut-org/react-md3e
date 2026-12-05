import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { DialogContentText, dialogContentTextClasses, dialogContentTextTokens } from '@flaut-travel/react-md3e/dialog';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) =>
  renderToStaticMarkup(createElement(BaseDialog.Root, { open: true }, createElement(DialogContentText, props)));

test('DCT-S01/02/06 default description keeps one native paragraph and no implicit tab stop', () => {
  const html = render({ children: 'Choose a journey.' });

  assert.match(html, /^<p\b/);
  assert.equal((html.match(/<p\b/g) ?? []).length, 1);
  assert.ok(
    html
      .match(/class="([^"]+)"/)?.[1]
      .split(' ')
      .includes(dialogContentTextClasses.root),
  );
  assert.match(html, />Choose a journey\.<\/p>$/);
  assert.doesNotMatch(html, /<span|tabindex=|slotProps=|ownerState=|slots=/);
  assert.doesNotMatch(
    render({ id: 'legacy-description', className: 'legacy-class' }),
    /legacy-description|legacy-class/,
  );
});

test('DCT-S02/04/05/07 callbacks preserve rich content and pass resolved native identity into Base UI', () => {
  const children = createElement('strong', null, 'Оберіть подорож');
  const states = [];
  const slotProps = {
    root: (state) => {
      states.push(state);

      return {
        'id': 'journey-description',
        'className': 'consumer-description',
        'style': { marginInline: 12 },
        'dir': 'rtl',
        'aria-label': 'Travel details',
        'data-description': 'travel',
      };
    },
  };
  const html = render({ children, slots: { root: 'div' }, slotProps });

  assert.deepEqual(states, [{ children }]);
  assert.equal(states[0].children, children);
  assert.match(html, /^<div\b/);
  assert.match(html, /id="journey-description"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Travel details"/);
  assert.match(html, /data-description="travel"/);
  assert.match(html, /class="[^"]*consumer-description[^"]*"/);
  assert.ok(
    html
      .match(/class="([^"]+)"/)?.[1]
      .split(' ')
      .includes(dialogContentTextClasses.root),
  );
  assert.notEqual(html.match(/class="([^"]+)"/)?.[1], 'consumer-description');
  assert.match(html, /style="margin-inline:12px"/);
  assert.match(html, /<strong>Оберіть подорож<\/strong><\/div>$/);
  assert.doesNotMatch(html, /slotProps=|ownerState=|slots=/);

  const primitive = DialogContentText({
    children: 'Registered description',
    slotProps: { root: () => ({ id: 'registered-description' }) },
  });

  assert.equal(primitive.props.id, 'registered-description');
  assert.equal(primitive.props.children, 'Registered description');
});

test('DCT-S01/05 empty content keeps configuration-only owner state without adding a fallback wrapper', () => {
  const states = [];
  const html = render({
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'data-empty': state.children == null };
      },
    },
  });

  assert.deepEqual(states, [{ children: undefined }]);
  assert.match(html, /^<p\b[^>]*data-empty="true"[^>]*><\/p>$/);
  assert.equal((html.match(/<p\b/g) ?? []).length, 1);
});

test('DCT-S06/07 composition retains native handler order and both React19 cleanup refs', () => {
  const calls = [];
  const cleanups = [];
  const element = renderSlotElement(
    createElement(DialogContentText, {
      children: 'Composed description',
      slotProps: {
        root: () => ({
          id: 'consumer-description',
          className: 'consumer-description',
          ref: () => () => cleanups.push('consumer'),
          onClick: () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'primitive-description',
      className: 'primitive-description',
      ref: () => () => cleanups.push('primitive'),
      onClick: () => calls.push('primitive'),
    },
  );
  const primitive = DialogContentText(element.props);
  const cleanup = primitive.props.ref({ nodeType: 1 });

  primitive.props.onClick(new Event('click'));
  cleanup();
  assert.equal(primitive.props.id, 'primitive-description');
  assert.match(primitive.props.className, /consumer-description/);
  assert.match(primitive.props.className, /primitive-description/);
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});

test('DCT-S01/04/07 registered own-only paragraph roots retain class, native decorations and children', () => {
  function OwnParagraph({ children, slotProps }) {
    return createElement('p', { ...slotProps.root, 'data-own-description': '' }, children);
  }

  registerSlotComponent(OwnParagraph);

  const html = render({
    children: 'Registered paragraph',
    slots: { root: OwnParagraph },
    slotProps: { root: { 'id': 'own-description', 'data-content': 'travel' } },
  });

  assert.match(html, /^<p\b/);
  assert.match(html, /id="own-description"/);
  assert.ok(
    html
      .match(/class="([^"]+)"/)?.[1]
      .split(' ')
      .includes(dialogContentTextClasses.root),
  );
  assert.match(html, /data-own-description=""/);
  assert.match(html, /data-content="travel"/);
  assert.match(html, />Registered paragraph<\/p>$/);
  assert.equal((html.match(/<p\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /<div|<span|slotProps=|ownerState=|slots=/);
});

test('DCT-CSS-01/04 text token overrides reach forwarding roots and are not copied from ancestors', () => {
  function Paragraph(props) {
    return createElement('p', { ...props, 'data-forwarded-description': '' });
  }

  const style = {
    [dialogContentTextTokens.fontSize]: '1rem',
    [dialogContentTextTokens.margin]: '0 0 12px',
    color: 'rebeccapurple',
  };
  const local = render({
    children: 'Оберіть подорож.',
    slots: { root: Paragraph },
    slotProps: { root: { id: 'styled-description', className: 'consumer-description', style } },
  });

  assert.match(local, /^<p\b/);
  assert.equal((local.match(/<p\b/g) ?? []).length, 1);
  assert.ok(
    local
      .match(/class="([^"]+)"/)?.[1]
      .split(' ')
      .includes(dialogContentTextClasses.root),
  );
  assert.match(local, /consumer-description/);
  assert.match(local, /id="styled-description"/);
  assert.match(local, /data-forwarded-description=""/);
  assert.match(local, /--md-comp-dialog-content-text-font-size:1rem/);
  assert.match(local, /--md-comp-dialog-content-text-margin:0 0 12px/);
  assert.match(local, /color:rebeccapurple/);
  assert.match(local, />Оберіть подорож\.<\/p>$/);

  const inherited = renderToStaticMarkup(
    createElement(
      BaseDialog.Root,
      { open: true },
      createElement('section', { style, dir: 'rtl' }, createElement(DialogContentText, null, 'Оберіть подорож.')),
    ),
  );

  assert.equal((inherited.match(/style=/g) ?? []).length, 1);
  assert.equal((inherited.match(/--md-comp-dialog-content-text-font-size:/g) ?? []).length, 1);
  assert.equal((inherited.match(/--md-comp-dialog-content-text-margin:/g) ?? []).length, 1);
  assert.match(inherited, /dir="rtl"/);
  assert.match(inherited, /<p\b[^>]*>Оберіть подорож\.<\/p>/);
  assert.doesNotMatch(inherited, /--_md3e-context-|ownerState=|slotProps=|slots=/);
});
