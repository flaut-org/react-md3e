import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DateRangeField } from '@flaut-travel/react-md3e/date-range-field';
import { TextField } from '@flaut-travel/react-md3e/text-field';

const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(DateRangeField, { today: '2024-02-29', ...props }));

function labeledInput(html, label) {
  const association = new RegExp(`<label[^>]*for="([^"]+)"[^>]*>${label}<`).exec(html);

  assert.ok(association, `Missing label ${label}`);

  return new RegExp(`<input(?=[^>]*id="${association[1]}")[^>]*>`).exec(html)?.[0];
}

test('DRF-S01/S05 single and multi fields retain masked text and two canonical form values', () => {
  const single = render({ name: 'trip', defaultValue: ['2024-02-29', '2024-03-02'] });
  const multi = render({ name: 'trip', fieldType: 'multi-input', defaultValue: ['2024-02-29', '2024-03-02'] });

  assert.equal((single.match(/data-md3-field-input=""/g) ?? []).length, 1);
  assert.equal((multi.match(/data-md3-field-input=""/g) ?? []).length, 2);
  assert.match(single, /value="02\/29\/2024 – 03\/02\/2024"/);
  assert.match(single, /type="hidden"[^>]*name="trip.start"[^>]*value="2024-02-29"/);
  assert.match(single, /type="hidden"[^>]*name="trip.end"[^>]*value="2024-03-02"/);
  assert.doesNotMatch(single + multi, /name="trip"/);
  assert.equal((multi.match(/data-md3-date-entry=""/g) ?? []).length, 1);
});

test('DRF-S06 position-specific textField callback labels name both native range inputs', () => {
  const positions = [];
  const html = render({
    fieldType: 'multi-input',
    defaultValue: ['2024-02-29', '2024-03-02'],
    slotProps: {
      textField: (state) => {
        positions.push([state.position, state.index, state.value?.toString()]);

        return {
          label: state.position === 'start' ? 'Departure callback' : 'Return callback',
          slotProps: { htmlInput: { id: `input-${state.position}` } },
        };
      },
    },
  });

  assert.deepEqual(positions, [
    ['start', 0, '2024-02-29'],
    ['end', 1, '2024-03-02'],
  ]);
  assert.ok(labeledInput(html, 'Departure callback'));
  assert.ok(labeledInput(html, 'Return callback'));
  assert.match(html, /id="input-start-0"/);
  assert.match(html, /id="input-end-1"/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('DRF-S06 explicit range labels override callback labels and locale labels remain default fallbacks', () => {
  const explicit = render({
    fieldType: 'multi-input',
    startLabel: 'Start own',
    endLabel: 'End own',
    slotProps: { textField: { label: 'Ignored callback label' } },
  });
  const defaults = render({ fieldType: 'multi-input', localeText: { start: 'Localized start', end: 'Localized end' } });

  assert.ok(labeledInput(explicit, 'Start own'));
  assert.ok(labeledInput(explicit, 'End own'));
  assert.doesNotMatch(explicit, /Ignored callback label/);
  assert.ok(labeledInput(defaults, 'Localized start'));
  assert.ok(labeledInput(defaults, 'Localized end'));
});

test('DRF-S02/S07 registered roots and logical TextField replacements retain each native target', () => {
  function OwnRoot({ children, slotProps }) {
    return createElement('section', { ...slotProps.root, 'data-own-range-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const count = { root: 0, clearButton: 0, clearIcon: 0 };
  const html = render({
    fieldType: 'multi-input',
    clearable: true,
    defaultValue: ['2024-02-29', '2024-03-02'],
    slots: {
      root: OwnRoot,
      textField: (props) => createElement(TextField, props),
      clearButton: (props) => createElement('button', { ...props, 'data-own-clear': '' }),
      clearIcon: (props) => createElement('svg', { ...props, 'data-own-clear-icon': '' }),
    },
    slotProps: {
      root: (state) => {
        count.root += 1;
        assert.equal(state.values.length, 2);

        return { id: 'range-scope', className: 'consumer-scope', dir: 'rtl' };
      },
      textField: (state) => ({ slotProps: { root: { 'data-field-position': state.position } } }),
      clearButton: (state) => {
        count.clearButton += 1;
        assert.equal(state.position, 'end');

        return { title: 'Clear range' };
      },
      clearIcon: (state) => {
        count.clearIcon += 1;
        assert.equal(state.position, 'end');

        return { 'aria-hidden': false };
      },
    },
  });

  assert.deepEqual(count, { root: 1, clearButton: 1, clearIcon: 1 });
  assert.match(html, /^<section[^>]*id="range-scope"/);
  assert.match(html, /class="[^"]*consumer-scope[^"]*"/);
  assert.match(html, /data-own-range-root=""/);
  assert.match(html, /data-field-position="start"/);
  assert.match(html, /data-field-position="end"/);
  assert.equal((html.match(/data-own-clear=""/g) ?? []).length, 1);
  assert.equal((html.match(/data-own-clear-icon=""/g) ?? []).length, 1);
  assert.match(html, /data-own-clear-icon=""[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-own-clear-icon=""/);
});

test('DRF-S05 controlled partial values and owned restrictions protect canonical submission and clear visibility', () => {
  const html = render({
    value: ['2024-02-29', null],
    defaultValue: ['2024-01-01', '2024-01-02'],
    fieldType: 'multi-input',
    name: 'trip',
    form: 'trip-form',
    startName: 'departure',
    endName: 'return',
    disabled: true,
    readOnly: true,
    required: true,
    clearable: true,
    slotProps: {
      textField: {
        slotProps: { htmlInput: { name: 'wrong-raw-name', value: 'wrong-value', disabled: false, required: false } },
      },
    },
  });
  const inputs = html.match(/<input[^>]*>/g) ?? [];

  assert.equal(inputs.length, 4);
  assert.equal(inputs.filter((input) => /\sdisabled=""/.test(input)).length, 4);
  assert.equal(inputs.filter((input) => /\srequired=""/.test(input)).length, 2);
  assert.match(html, /name="departure"[^>]*value="2024-02-29"/);
  assert.match(html, /name="return"[^>]*value=""/);
  assert.doesNotMatch(html, /wrong-raw-name|wrong-value|2024-01-01|data-own-clear|<button/);
});
