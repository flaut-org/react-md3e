import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Link as RootLink } from '@flaut-travel/react-md3e';
import { Link } from '@flaut-travel/react-md3e/link';

const { renderSlotElement } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);

test('LINK-001/008 anchor navigation and theme defaults render on the server from both exports', () => {
  assert.equal(Link, RootLink);

  const html = renderToStaticMarkup(
    createElement(
      Link,
      { slotProps: { root: { href: '/trips', target: '_blank', rel: 'noreferrer', download: 'guide' } } },
      'Plan ',
      createElement('strong', undefined, 'a trip'),
    ),
  );

  assert.match(html, /^<a /);
  assert.match(html, /href="\/trips"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noreferrer"/);
  assert.match(html, /download="guide"/);
  assert.match(html, /data-md3-link=""/);
  assert.match(html, /data-underline="always"/);
  assert.match(html, /data-variant="inherit"/);
  assert.match(html, /data-color="primary"/);
  assert.match(html, />Plan <strong>a trip<\/strong><\/a>$/);
  assert.doesNotMatch(html, /role=|tabindex=|style=|<span/);
});

test('LINK-009 root replacement callbacks retain resolved state and native button type', () => {
  const states = [];
  const html = renderToStaticMarkup(
    createElement(
      Link,
      {
        component: 'button',
        underline: 'hover',
        slotProps: {
          root: (state) => {
            states.push(state);

            return { 'disabled': true, 'data-underline': 'wrong' };
          },
        },
      },
      'Details',
    ),
  );

  assert.deepEqual(states, [
    {
      component: 'button',
      underline: 'hover',
      variant: 'inherit',
      emphasized: false,
      color: 'primary',
      align: 'inherit',
      noWrap: false,
    },
  ]);
  assert.match(html, /^<button /);
  assert.match(html, /type="button"/);
  assert.match(html, /disabled=""/);
  assert.match(html, /data-underline="hover"/);
  assert.doesNotMatch(html, /wrong|slotProps|ownerState/);

  const submit = renderToStaticMarkup(
    createElement(Link, { slots: { root: 'button' }, slotProps: { root: { type: 'submit' } } }, 'Submit'),
  );

  assert.match(submit, /^<button /);
  assert.match(submit, /type="submit"/);
});

test('LINK-009 custom routing roots receive the required props and merged decoration', () => {
  const RouteLink = ({ destination, ...props }) => createElement('a', { ...props, href: destination });
  const html = renderToStaticMarkup(
    createElement(
      Link,
      {
        component: RouteLink,
        variant: 'labelLarge',
        emphasized: true,
        color: 'inherit',
        slotProps: { root: { destination: '/trips', className: 'consumer-link' } },
      },
      'Trips',
    ),
  );

  assert.match(html, /^<a /);
  assert.match(html, /href="\/trips"/);
  assert.match(html, /class="[^"]*consumer-link[^"]*"/);
  assert.match(html, /data-variant="labelLarge"/);
  assert.match(html, /data-emphasized="true"/);
  assert.match(html, /data-color="inherit"/);
  assert.doesNotMatch(html, /destination=/);
});

test('LINK-009 composition transports native relationships and consumer events through Link', () => {
  const calls = [];
  const element = renderSlotElement(
    createElement(
      Link,
      {
        slotProps: { root: { 'href': '/trips', 'aria-describedby': 'help', 'onClick': () => calls.push('consumer') } },
      },
      'Trips',
    ),
    { 'id': 'trigger', 'aria-describedby': 'primitive-help', 'onClick': () => calls.push('primitive') },
  );
  const typography = Link(element.props);
  const root = typography.type(typography.props);
  const html = renderToStaticMarkup(root);

  root.props.onClick(new Event('click'));

  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.match(html, /href="\/trips"/);
  assert.match(html, /id="trigger"/);
  assert.match(html, /aria-describedby="help primitive-help"/);
});
