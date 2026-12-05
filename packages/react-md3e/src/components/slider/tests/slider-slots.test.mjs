import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Slider, sliderClasses } from '@flaut-travel/react-md3e/slider';

const render = (props = {}) => renderToStaticMarkup(createElement(Slider, { label: 'Level', ...props }));
const replacement = (element, name) => (props) => createElement(element, { ...props, [`data-slot-${name}`]: '' });

test('Slider named slots replace the generated anatomy and retain owner classes, values and associations', () => {
  const html = render({
    defaultValue: 40,
    marks: [
      { value: 20, label: 'Low' },
      { value: 80, label: 'High' },
    ],
    valueLabelDisplay: 'on',
    name: 'level',
    form: 'external-form',
    slots: {
      root: replacement('section', 'root'),
      rail: replacement('span', 'rail'),
      track: replacement('span', 'track'),
      thumb: replacement('div', 'thumb'),
      input: replacement('input', 'input'),
      mark: replacement('span', 'mark'),
      markLabel: replacement('span', 'mark-label'),
      valueLabel: replacement('span', 'value-label'),
    },
    slotProps: {
      root: { 'className': 'custom-root', 'style': { width: 320 }, 'data-size': 'wrong', 'role': 'button' },
      rail: { className: 'custom-rail' },
      track: { className: 'custom-track' },
      thumb: { 'className': 'custom-thumb', 'data-index': 99 },
      input: { className: 'custom-input', type: 'text', value: 99, min: -1, name: 'wrong', form: 'wrong' },
      mark: { 'className': 'custom-mark', 'aria-hidden': false },
      markLabel: { 'className': 'custom-mark-label', 'aria-hidden': false },
      valueLabel: { 'className': 'custom-value-label', 'aria-hidden': false, 'data-open': false },
    },
  });

  assert.match(html, /^<section /);
  assert.match(html, /role="group"/);
  assert.match(html, /class="[^"]*custom-root[^"]*"/);
  assert.match(html, /style="width:320px"/);
  assert.match(html, /data-size="extraSmall"/);

  for (const name of ['root', 'rail', 'track', 'thumb', 'input', 'mark', 'mark-label', 'value-label']) {
    assert.match(html, new RegExp(`data-slot-${name}=""`));
  }

  for (const [name, key] of [
    ['root', 'root'],
    ['rail', 'rail'],
    ['track', 'track'],
    ['thumb', 'thumb'],
    ['input', 'input'],
    ['mark', 'mark'],
    ['mark-label', 'markLabel'],
    ['value-label', 'valueLabel'],
  ]) {
    const tag = [...html.matchAll(/<[^/!][^>]*>/g)].find(([element]) => element.includes(`data-slot-${name}=""`))?.[0];

    assert.ok(tag, `A native ${name} replacement is rendered.`);
    assert.match(tag, new RegExp(`class="[^"]*\\b${sliderClasses[key]}\\b[^"]*"`));
    assert.match(tag, new RegExp(`class="[^"]*\\bcustom-${name}\\b[^"]*"`));
  }

  const thumb = html.match(/<div[^>]*data-md3-slider-thumb=""[^>]*>/)?.[0] ?? '';
  const valueLabel = html.match(/<span[^>]*data-md3-slider-value-label=""[^>]*>/)?.[0] ?? '';

  assert.match(thumb, /data-index="0"/);
  assert.match(html, /type="range"/);
  assert.match(html, /name="level"/);
  assert.match(html, /form="external-form"/);
  assert.match(html, /min="0"/);
  assert.match(html, /value="40"/);
  assert.match(html, /aria-labelledby="[^"]+"/);
  assert.match(valueLabel, /data-open="true"/);
  assert.match(valueLabel, /aria-hidden="true"/);
  assert.doesNotMatch(html, /type="text"|name="wrong"|form="wrong"|ownerState=|slotProps=|slots=/);
});

test('Slider slot callbacks receive resolved values and identities for range segments, marks and inputs', () => {
  const inputStates = [];
  const railStates = [];
  const html = render({
    variant: 'range',
    size: 'medium',
    defaultValue: [80, 20],
    getAriaLabel: (index) => (index === 0 ? 'Minimum' : 'Maximum'),
    marks: [
      { value: 20, label: 'Low' },
      { value: 50, label: 'Mid' },
      { value: 80, label: 'High' },
    ],
    slotProps: {
      root: (state) => ({ 'data-values': state.values.join(','), 'data-owner-variant': state.variant }),
      rail: (state) => {
        railStates.push(state);

        return { 'data-rail-part': state.part };
      },
      track: (state) => ({ 'data-interval': `${state.from},${state.to}`, 'data-owner-active': state.active }),
      input: (state) => {
        inputStates.push(state);

        return { 'data-input-value': state.value, 'data-input-index': state.index, 'aria-label': 'Ignored' };
      },
      markLabel: (state) => ({ 'data-label-value': state.value, 'data-label-active': state.active }),
    },
  });

  assert.deepEqual(
    inputStates.map((state) => [state.index, state.value]),
    [
      [0, 20],
      [1, 80],
    ],
  );
  assert.deepEqual(
    railStates.map((state) => state.part),
    ['before', 'after'],
  );
  assert.equal(inputStates[0].size, 'medium');
  assert.equal(inputStates[0].disabled, false);
  assert.equal(inputStates[0].open, false);
  assert.match(html, /data-values="20,80"/);
  assert.match(html, /data-owner-variant="range"/);
  assert.match(html, /data-interval="20,80"/);
  assert.match(html, /aria-label="Minimum"/);
  assert.match(html, /aria-label="Maximum"/);
  assert.match(html, /data-label-value="50"[^>]*data-label-active="true"/);
});

test('Slider native input slot labels work without a visible label and disabled semantics remain owned', () => {
  const html = render({
    label: undefined,
    disabled: true,
    defaultValue: 35,
    slotProps: {
      root: { 'data-disabled': undefined, 'data-orientation': 'vertical' },
      input: (state) => ({ 'aria-label': `Value ${state.value}`, 'disabled': false, 'aria-valuenow': 90 }),
    },
  });

  assert.match(html, /data-disabled=""/);
  assert.match(html, new RegExp(`class="[^"]*\\b${sliderClasses.disabled}\\b`));
  assert.match(html, /data-orientation="horizontal"/);
  assert.match(html, /aria-label="Value 35"/);
  assert.match(html, /aria-valuenow="35"/);
  assert.match(html, /disabled=""/);
  assert.doesNotMatch(html, /aria-valuenow="90"/);
  assert.doesNotThrow(() => render({ label: undefined, slotProps: { root: { 'aria-label': 'Root name' } } }));
});

test('Slider default native anatomy exposes stable styling parts, resolved root states and inherited token styles', () => {
  const html = render({
    variant: 'centered',
    size: 'extraLarge',
    orientation: 'vertical',
    marks: [{ value: 50, label: 'Middle' }],
    valueLabelDisplay: 'on',
    slotProps: { root: { dir: 'rtl', style: { '--md-comp-slider-track-size': '30px' } } },
  });

  for (const key of [
    'root',
    'centered',
    'sizeExtraLarge',
    'vertical',
    'rtl',
    'marked',
    'label',
    'control',
    'trackContainer',
    'rail',
    'track',
    'stops',
    'thumb',
    'input',
    'handle',
    'mark',
    'markLabel',
    'markLabelContent',
    'valueLabel',
  ]) {
    assert.match(html, new RegExp(`class="[^"]*\\b${sliderClasses[key]}\\b`));
  }

  assert.match(html, /--md-comp-slider-track-size:30px/);
  assert.equal([...html.matchAll(/type="range"/g)].length, 1);
  assert.match(html, /aria-orientation="vertical"/);

  const icon = render({ size: 'medium', icon: createElement('svg') });

  assert.equal([...icon.matchAll(new RegExp(`\\b${sliderClasses.insetIcon}\\b`, 'g'))].length, 2);
  assert.doesNotMatch(icon, new RegExp(`\\b${sliderClasses.valueLabel}\\b`));
});
