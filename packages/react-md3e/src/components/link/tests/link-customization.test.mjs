import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Link, linkClasses, linkTokens } from '@flaut-travel/react-md3e/link';

const render = (props = {}) => renderToStaticMarkup(createElement(Link, props, 'Plan a trip'));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(' ') ?? [];
const underlineStates = {
  always: linkClasses.underlineAlways,
  hover: linkClasses.underlineHover,
  none: linkClasses.underlineNone,
};

test('LK-CSS-1: native roots carry exactly the selected underline class alongside Typography and local classes', () => {
  for (const [underline, stateClass] of Object.entries(underlineStates)) {
    const html = render({
      underline,
      variant: 'labelLarge',
      emphasized: true,
      color: 'tertiary',
      slotProps: { root: { className: 'trip-link', href: '/trips' } },
    });
    const classes = classesOf(html);

    assert.ok(classes.includes(linkClasses.root));
    assert.ok(classes.includes(stateClass));
    assert.equal(classes.filter((name) => Object.values(underlineStates).includes(name)).length, 1);
    assert.ok(classes.includes('trip-link'));
    assert.ok(classes.includes('md3e-Typography-root'));
    assert.ok(classes.includes('md3e-Typography-labelLarge'));
    assert.ok(classes.includes('md3e-Typography-emphasized'));
    assert.ok(classes.includes('md3e-Typography-colorTertiary'));
    assert.match(html, /^<a /);
    assert.match(html, /href="\/trips"/);
    assert.match(html, /data-md3-link=""/);
    assert.match(html, new RegExp(`data-underline="${underline}"`));
    assert.match(html, />Plan a trip<\/a>$/);
    assert.doesNotMatch(html, /style=|role=|tabindex=|<span/);
  }

  assert.ok(classesOf(render()).includes(linkClasses.underlineAlways));
});

test('LK-CSS-1/7: replaced roots merge stable classes and preserve native disabled semantics', () => {
  const states = [];
  const html = render({
    component: 'button',
    slots: { root: (props) => createElement('button', { ...props, 'data-forwarded': '' }) },
    underline: 'hover',
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'className': 'native-action', 'disabled': true, 'aria-describedby': 'help' };
      },
    },
  });
  const classes = classesOf(html);

  assert.ok(classes.includes(linkClasses.root));
  assert.ok(classes.includes(linkClasses.underlineHover));
  assert.ok(classes.includes('native-action'));
  assert.match(html, /^<button /);
  assert.match(html, /data-forwarded=""/);
  assert.match(html, /disabled=""/);
  assert.match(html, /aria-describedby="help"/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 1);
  assert.equal(states.length, 1);
  assert.equal(states[0].component, 'button');
  assert.equal(states[0].underline, 'hover');
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|aria-disabled=|tabindex=/);
});

test('LK-CSS-1/7: routing adapters receive semantic classes on their native destination', () => {
  const RouteLink = ({ destination, ...props }) => createElement('a', { ...props, href: destination });
  const html = render({
    component: RouteLink,
    underline: 'none',
    slotProps: { root: { 'destination': '/routes', 'className': 'route-adapter', 'aria-label': 'Routes' } },
  });
  const classes = classesOf(html);

  assert.ok(classes.includes(linkClasses.root));
  assert.ok(classes.includes(linkClasses.underlineNone));
  assert.ok(classes.includes('route-adapter'));
  assert.match(html, /^<a /);
  assert.match(html, /href="\/routes"/);
  assert.match(html, /aria-label="Routes"/);
  assert.doesNotMatch(html, /destination=|<span|role=|tabindex=/);
});

test('LK-CSS-2: root token styles forward verbatim and ancestors are never shadowed by default styles', () => {
  const html = render({
    slotProps: {
      root: {
        style: {
          [linkTokens.color]: '#123456',
          [linkTokens.underlineThickness]: '2px',
          [linkTokens.focusOutlineWidth]: '4px',
          [linkTokens.disabledOpacity]: 0.6,
          marginInline: 4,
        },
      },
    },
  });

  assert.match(html, /--md-comp-link-color:#123456/);
  assert.match(html, /--md-comp-link-underline-thickness:2px/);
  assert.match(html, /--md-comp-link-focus-outline-width:4px/);
  assert.match(html, /--md-comp-link-disabled-opacity:0\.6/);
  assert.match(html, /margin-inline:4px/);
  assert.doesNotMatch(render(), /style=|--md-comp-link-/);

  const nested = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [linkTokens.color]: '#123456' } },
      createElement(Link, { color: 'inherit', underline: 'hover' }, 'Explore'),
    ),
  );

  assert.equal((nested.match(/--md-comp-link-color:/g) ?? []).length, 1);
  assert.match(nested, /<a class="[^"]*md3e-Link-root[^"]*" data-md3-link/);
});
