import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RadioGroup, Radio } from '@flaut-travel/react-md3e';

const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const choices = () => [
  createElement(Radio, { key: 'economy', value: 'economy', slotProps: { root: { 'aria-label': 'Economy' } } }),
  createElement(Radio, { key: 'business', value: 'business', slotProps: { root: { 'aria-label': 'Business' } } }),
];
const render = (props = {}) =>
  renderToStaticMarkup(createElement(RadioGroup, { defaultValue: 'economy', name: 'cabin', ...props }, choices()));
const groupTag = (html) => html.match(/<(?:div|section)\b[^>]*data-md3-radio-group=""[^>]*>/)?.[0];
const inputTags = (html) => html.match(/<input\b[^>]*>/g) ?? [];

test('RGS-01/02/05 defaults retain one group root, exclusive selection, child order and native form fields', () => {
  const html = render({ form: 'booking-form' });
  const inputs = inputTags(html);

  assert.match(html, /^<div /);
  assert.equal((html.match(/data-md3-radio-group=""/g) ?? []).length, 1);
  assert.match(groupTag(html), /role="radiogroup"/);
  assert.match(groupTag(html), /data-row="false"/);
  assert.equal(inputs.length, 2);
  assert.ok(inputs.every((input) => /name="cabin"/.test(input) && /form="booking-form"/.test(input)));
  assert.match(inputs[0], /value="economy"/);
  assert.match(inputs[0], /checked=""/);
  assert.match(inputs[1], /value="business"/);
  assert.doesNotMatch(inputs[1], /checked=""/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('RGS-04/05/06 callback configuration and nested native props preserve controlled null and group restrictions', () => {
  const seen = [];
  const html = render({
    value: null,
    row: true,
    disabled: true,
    readOnly: true,
    required: true,
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: (state) => {
        seen.push(state);

        return {
          'id': 'cabin-group',
          'className': 'consumer-group',
          'style': { color: 'red' },
          'dir': 'rtl',
          'aria-label': 'Cabin',
          'role': 'checkbox',
          'aria-disabled': false,
          'aria-readonly': false,
          'aria-required': false,
          'data-md3-radio-group': 'wrong',
          'data-row': false,
        };
      },
    },
  });
  const root = groupTag(html);

  assert.equal(seen.length, 1);
  assert.equal(seen[0].value, null);
  assert.equal(seen[0].defaultValue, 'economy');
  assert.equal(seen[0].name, 'cabin');
  assert.equal(seen[0].disabled, true);
  assert.equal(seen[0].readOnly, true);
  assert.equal(seen[0].required, true);
  assert.equal(seen[0].row, true);
  assert.match(root, /id="cabin-group"/);
  assert.match(root, /class="[^"]*consumer-group[^"]*"/);
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length >= 2);
  assert.match(root, /style="color:red"/);
  assert.match(root, /dir="rtl"/);
  assert.match(root, /aria-label="Cabin"/);
  assert.match(root, /role="radiogroup"/);
  assert.match(root, /aria-disabled="true"/);
  assert.match(root, /aria-readonly="true"/);
  assert.match(root, /aria-required="true"/);
  assert.match(root, /data-row="true"/);
  assert.ok(inputTags(html).every((input) => /disabled=""/.test(input) && /required=""/.test(input)));
  assert.ok(inputTags(html).every((input) => !/\schecked=""/.test(input)));
  assert.doesNotMatch(html, /ignored-top|wrong|role="checkbox"|ownerState=|slots=|slotProps=/);
});

test('RGS-01/06/07 forwarding and registered strict roots retain group decoration and both radio inputs', () => {
  const ForwardingRoot = (props) => createElement('section', { ...props, 'data-forwarding-group': '' });

  function OwnRoot({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-group': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  for (const root of [ForwardingRoot, OwnRoot]) {
    const html = render({
      slots: { root },
      slotProps: { root: { 'id': 'custom-group', 'aria-label': 'Custom cabin', 'data-root-decoration': 'kept' } },
    });

    assert.match(html, /^<section /);
    assert.match(groupTag(html), /id="custom-group"/);
    assert.match(groupTag(html), /aria-label="Custom cabin"/);
    assert.match(groupTag(html), /role="radiogroup"/);
    assert.match(groupTag(html), /data-root-decoration="kept"/);
    assert.equal(inputTags(html).length, 2);
    assert.equal((html.match(/role="radio"/g) ?? []).length, 2);
    assert.equal((html.match(/data-md3-radio-group=""/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
  }
});

test('RGS-02/05/06 native refs and direction reach Base UI while change cancellation remains component-owned', () => {
  const calls = [];
  const rootRef = createRef();
  const keyDown = () => calls.push('native-keydown');
  const component = RadioGroup({
    defaultValue: 'economy',
    onChange: (event, value) => {
      calls.push(value);
      event.preventDefault();
    },
    slotProps: { root: { 'ref': rootRef, 'onKeyDown': keyDown, 'dir': 'rtl', 'aria-label': 'Cabin' } },
  });
  const group = component.props.children;
  const event = new Event('change', { cancelable: true });
  let cancelled = 0;

  assert.equal(component.props.direction, 'rtl');
  assert.equal(group.props.dir, 'rtl');
  assert.equal(group.props.ref, rootRef);
  group.props.onKeyDown();
  group.props.onValueChange('business', {
    event,
    cancel: () => {
      cancelled += 1;
    },
  });
  assert.equal(event.defaultPrevented, true);
  assert.equal(cancelled, 1);
  assert.deepEqual(calls, ['native-keydown', 'business']);

  group.props.onValueChange(null, { event: new Event('change'), cancel: () => calls.push('unexpected-cancel') });
  assert.deepEqual(calls, ['native-keydown', 'business']);
});
