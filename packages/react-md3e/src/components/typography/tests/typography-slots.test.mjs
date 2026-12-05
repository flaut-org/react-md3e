import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Typography, typographyClasses } from '@flaut-travel/react-md3e/typography';

const { createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

const render = (props = {}) => renderToStaticMarkup(createElement(Typography, props, 'Complete trip details'));

test('TY-SLOT-01/02/03 default Typography keeps its native root, rich text and MD3 selectors', () => {
  const defaults = render();

  assert.match(defaults, /^<span class="[^"]+" data-md3-typography="" /);
  assert.match(defaults, /data-variant="bodyLarge"/);
  assert.match(defaults, /data-emphasized="false"/);
  assert.match(defaults, /data-color="inherit"/);
  assert.match(defaults, /data-align="inherit"/);
  assert.match(defaults, /data-no-wrap="false"/);
  assert.match(defaults, />Complete trip details<\/span>$/);
  assert.doesNotMatch(defaults, /role=|tabindex=|style=/);

  const richText = renderToStaticMarkup(
    createElement(
      Typography,
      { component: 'h1', variant: 'displaySmall' },
      'Fly ',
      createElement('strong', undefined, 'direct'),
      ' and leave ',
      createElement('em', undefined, 'today'),
      '.',
    ),
  );

  assert.match(richText, /^<h1 /);
  assert.match(richText, /data-variant="displaySmall"/);
  assert.match(richText, />Fly <strong>direct<\/strong> and leave <em>today<\/em>\.<\/h1>$/);

  const roles = ['display', 'headline', 'title', 'body', 'label'].flatMap((family) =>
    ['Large', 'Medium', 'Small'].map((size) => `${family}${size}`),
  );

  for (const variant of [...roles, 'inherit']) {
    for (const emphasized of [false, true]) {
      const html = render({ variant, emphasized });

      assert.match(html, new RegExp(`data-variant="${variant}"`));
      assert.match(html, new RegExp(`data-emphasized="${emphasized}"`));

      const classes = html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];
      const defaultClasses = defaults.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];

      assert.ok(classes.includes(typographyClasses.root));
      assert.ok(classes.includes(typographyClasses[variant]));
      assert.equal(classes.includes(typographyClasses.emphasized), emphasized);
      assert.deepEqual(
        classes.filter((name) => !name.startsWith('md3e-')),
        defaultClasses.filter((name) => !name.startsWith('md3e-')),
        'Visual states retain the one shared compiled style class rather than generating runtime rules.',
      );
    }
  }
});

test('TY-SLOT-03/04/06 native root props merge while Typography owns its styling selectors', () => {
  const html = render({
    variant: 'labelLarge',
    emphasized: true,
    color: 'onSurfaceVariant',
    align: 'start',
    noWrap: true,
    slotProps: {
      root: {
        'id': 'trip',
        'dir': 'rtl',
        'aria-label': 'Complete trip details',
        'className': 'consumer-text',
        'style': { display: 'inline-block', inlineSize: 120 },
        'data-custom': 'text',
        'data-md3-typography': 'wrong',
        'data-variant': 'wrong',
        'data-emphasized': false,
        'data-color': 'wrong',
        'data-align': 'wrong',
        'data-no-wrap': false,
      },
    },
  });

  assert.match(html, /^<span /);
  assert.match(html, /id="trip"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /aria-label="Complete trip details"/);
  assert.match(html, /class="[^"]*consumer-text[^"]*"/);
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-text');
  assert.match(html, /style="display:inline-block;inline-size:120px"/);
  assert.match(html, /data-custom="text"/);
  assert.match(html, /data-md3-typography=""/);
  assert.match(html, /data-variant="labelLarge"/);
  assert.match(html, /data-emphasized="true"/);
  assert.match(html, /data-color="onSurfaceVariant"/);
  assert.match(html, /data-align="start"/);
  assert.match(html, /data-no-wrap="true"/);
  assert.match(html, />Complete trip details<\/span>$/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|wrong/);
});

test('TY-SLOT-01/04/06 root replacements and callbacks retain semantics and resolved own state', () => {
  const states = [];
  const html = render({
    component: 'h1',
    slots: { root: 'h2' },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { id: 'heading', title: state.variant };
      },
    },
  });

  assert.deepEqual(states, [
    { component: 'h1', variant: 'bodyLarge', emphasized: false, color: 'inherit', align: 'inherit', noWrap: false },
  ]);
  assert.match(html, /^<h2 /);
  assert.match(html, /id="heading"/);
  assert.match(html, /title="bodyLarge"/);
  assert.match(html, />Complete trip details<\/h2>$/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);

  const label = render({ component: 'label', slotProps: { root: { htmlFor: 'destination' } } });
  const link = render({
    component: ({ destination, children, ...props }) => createElement('a', { ...props, href: destination }, children),
    slotProps: { root: { destination: '/trips', title: 'Trips' } },
  });

  assert.match(label, /^<label /);
  assert.match(label, /for="destination"/);
  assert.match(link, /^<a /);
  assert.match(link, /href="\/trips"/);
  assert.match(link, /title="Trips"/);
  assert.match(link, /data-md3-typography=""/);

  const currentStates = [];

  render({
    variant: 'titleSmall',
    emphasized: true,
    color: 'primary',
    align: 'end',
    noWrap: true,
    slotProps: {
      root: (state) => {
        currentStates.push(state);

        return {};
      },
    },
  });

  assert.deepEqual(currentStates, [
    { component: 'span', variant: 'titleSmall', emphasized: true, color: 'primary', align: 'end', noWrap: true },
  ]);
});

test('TY-SLOT-05 events and refs reach native and forwarding custom roots without a hook boundary', () => {
  const events = [];
  const ref = () => undefined;
  const onClick = (event) => events.push(event);
  const root = Typography({ slotProps: { root: { ref, onClick } } });
  const CustomRoot = (props) => createElement('span', props);
  const custom = Typography({ slots: { root: CustomRoot }, slotProps: { root: { ref, onClick } } });
  const rootEvent = new Event('click');
  const customEvent = new Event('click');

  root.props.onClick(rootEvent);
  custom.props.onClick(customEvent);

  assert.equal(root.props.ref, ref);
  assert.equal(custom.type, CustomRoot);
  assert.equal(custom.props.ref, ref);
  assert.deepEqual(events, [rootEvent, customEvent]);
});

test('TY-SLOT-05/07 Typography composition retains native relationships, handler order and both ref cleanups', () => {
  const calls = [];
  const cleanups = [];
  const ownRef = (node) => {
    calls.push(['own-ref', node]);

    return () => cleanups.push('own-ref');
  };
  const primitiveRef = (node) => {
    calls.push(['primitive-ref', node]);

    return () => cleanups.push('primitive-ref');
  };
  const composed = renderSlotElement(
    createElement(
      Typography,
      {
        component: 'h2',
        variant: 'titleLarge',
        slotProps: {
          root: () => ({
            'id': 'consumer-id',
            'aria-describedby': 'consumer-description',
            'className': 'consumer-class',
            'style': { color: 'blue' },
            'ref': ownRef,
            'onClick': () => calls.push('consumer-click'),
          }),
        },
      },
      'Dialog title',
    ),
    {
      'id': 'dialog-title',
      'aria-describedby': 'primitive-description',
      'className': 'primitive-class',
      'style': { padding: 12 },
      'ref': primitiveRef,
      'onClick': () => calls.push('primitive-click'),
    },
  );
  const root = Typography(composed.props);
  const html = renderToStaticMarkup(root);

  assert.match(html, /^<h2 /);
  assert.match(html, /id="dialog-title"/);
  assert.match(html, /aria-describedby="consumer-description primitive-description"/);
  assert.match(html, /class="[^"]*consumer-class[^"]*primitive-class[^"]*"/);
  assert.match(html, /style="padding:12px;color:blue"/);
  assert.match(html, /data-variant="titleLarge"/);
  assert.match(html, />Dialog title<\/h2>$/);

  const node = { nodeType: 1 };
  const cleanup = root.props.ref(node);

  root.props.onClick(new Event('click'));
  cleanup();

  assert.deepEqual(calls, [['own-ref', node], ['primitive-ref', node], 'consumer-click', 'primitive-click']);
  assert.deepEqual(cleanups, ['own-ref', 'primitive-ref']);

  const passive = renderToStaticMarkup(
    createSlotElement(Typography, { 'id': 'parent-text', 'aria-label': 'Trip details' }, 'Parent text'),
  );

  assert.match(passive, /id="parent-text"/);
  assert.match(passive, /aria-label="Trip details"/);
  assert.match(passive, />Parent text<\/span>$/);
});

test('TY-SLOT-01/06/07 registered own-prop-only roots receive Typography native decorations', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('p', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot, 'root');

  const html = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'id': 'own-root', 'aria-label': 'Trip', 'className': 'consumer-text' } },
  });

  assert.match(html, /^<p /);
  assert.match(html, /id="own-root"/);
  assert.match(html, /aria-label="Trip"/);
  assert.match(html, /data-own-root=""/);
  assert.match(html, /data-md3-typography=""/);
  assert.match(html, /class="[^"]*consumer-text[^"]*"/);
  assert.match(html, />Complete trip details<\/p>$/);
});
