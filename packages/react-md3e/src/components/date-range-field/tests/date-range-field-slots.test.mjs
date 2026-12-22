import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DateRangeField, dateRangeFieldClasses } from '@flaut-travel/react-md3e/date-range-field';
import { TextField } from '@flaut-travel/react-md3e/text-field';
import { Button } from '@flaut-travel/react-md3e/button';
import { Surface } from '@flaut-travel/react-md3e/surface';

const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(DateRangeField, { today: '2024-02-29', ...props }));
const classesOf = (tag) => tag?.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

function assertPartClasses(html, fieldCount, clearable = false) {
  assert.ok(classesOf(html.match(/^<[^>]+>/)?.[0]).includes(dateRangeFieldClasses.root));

  const fields = html.match(/<[^>]*data-md3-text-field=""[^>]*>/g) ?? [];

  assert.equal(fields.length, fieldCount);

  for (const field of fields) {
    assert.ok(classesOf(field).includes(dateRangeFieldClasses.textField));
  }

  if (clearable) {
    assert.ok(classesOf(html.match(/<button\b[^>]*>/)?.[0]).includes(dateRangeFieldClasses.clearButton));
    assert.ok(classesOf(html.match(/<svg\b[^>]*>/)?.[0]).includes(dateRangeFieldClasses.clearIcon));
  }
}

function labeledInput(html, label) {
  const association = new RegExp(`<label[^>]*for="([^"]+)"[^>]*>${label}<`).exec(html);

  assert.ok(association, `Missing label ${label}`);

  return new RegExp(`<input(?=[^>]*id="${association[1]}")[^>]*>`).exec(html)?.[0];
}

test('DRF-S01/S05 single and multi fields retain masked text and two canonical form values', () => {
  const single = render({ name: 'trip', defaultValue: ['2024-02-29', '2024-03-02'], clearable: true });
  const multi = render({
    name: 'trip',
    fieldType: 'multi-input',
    defaultValue: ['2024-02-29', '2024-03-02'],
    clearable: true,
  });

  assert.equal((single.match(/data-md3-field-input=""/g) ?? []).length, 1);
  assert.equal((multi.match(/data-md3-field-input=""/g) ?? []).length, 2);
  assert.match(single, /value="02\/29\/2024 – 03\/02\/2024"/);
  assert.match(single, /type="hidden"[^>]*name="trip.start"[^>]*value="2024-02-29"/);
  assert.match(single, /type="hidden"[^>]*name="trip.end"[^>]*value="2024-03-02"/);
  assert.doesNotMatch(single + multi, /name="trip"/);
  assert.equal((multi.match(/data-md3-date-entry=""/g) ?? []).length, 1);
  assertPartClasses(single, 1, true);
  assertPartClasses(multi, 2, true);
});

test('DateRangeField requires exactly two endpoints but allows a missing start date', () => {
  for (const prop of ['value', 'defaultValue']) {
    for (const range of [[], ['2024-02-29'], [null, '2024-02-29', null]]) {
      assert.throws(() => render({ [prop]: range }), {
        name: 'TypeError',
        message: /DateRangeField.*exactly two endpoints/,
      });
    }

    const html = render({ name: 'trip', [prop]: [null, '2024-02-29'] });

    assert.match(html, /name="trip\.start"[^>]*value=""/);
    assert.match(html, /name="trip\.end"[^>]*value="2024-02-29"/);
  }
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

  const count = { root: 0, fieldRoot: 0, clearButton: 0, clearIcon: 0 };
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
      textField: (state) => ({
        slotProps: {
          root: () => {
            count.fieldRoot += 1;

            return { 'data-field-position': state.position, 'className': `consumer-${state.position}` };
          },
        },
      }),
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

  assert.deepEqual(count, { root: 1, fieldRoot: 2, clearButton: 1, clearIcon: 1 });
  assert.match(html, /^<section[^>]*id="range-scope"/);
  assert.match(html, /class="[^"]*consumer-scope[^"]*"/);
  assert.match(html, /data-own-range-root=""/);
  assert.match(html, /data-field-position="start"/);
  assert.match(html, /data-field-position="end"/);
  assert.equal((html.match(/data-own-clear=""/g) ?? []).length, 1);
  assert.equal((html.match(/data-own-clear-icon=""/g) ?? []).length, 1);
  assert.match(html, /data-own-clear-icon=""[^>]*aria-hidden="true"|aria-hidden="true"[^>]*data-own-clear-icon=""/);
  assert.match(html, /class="[^"]*consumer-start[^"]*"/);
  assert.match(html, /class="[^"]*consumer-end[^"]*"/);
  assertPartClasses(html, 2, true);
});

test('DRF-CSS-01 registered component replacements retain native semantic and consumer classes', () => {
  const html = render({
    fieldType: 'multi-input',
    clearable: true,
    slots: { root: Surface, clearButton: Button },
    slotProps: {
      root: { className: 'consumer-scope' },
      textField: ({ position }) => ({
        slots: { root: Surface },
        slotProps: { root: { className: `consumer-${position}` } },
      }),
      clearButton: { className: 'consumer-clear' },
      clearIcon: { className: 'consumer-icon' },
    },
  });

  assertPartClasses(html, 2, true);
  assert.ok(classesOf(html.match(/^<[^>]+>/)?.[0]).includes('consumer-scope'));
  assert.ok(classesOf(html.match(/<button\b[^>]*>/)?.[0]).includes('consumer-clear'));
  assert.ok(classesOf(html.match(/<svg\b[^>]*>/)?.[0]).includes('consumer-icon'));

  for (const field of html.match(/<[^>]*data-md3-text-field=""[^>]*>/g) ?? []) {
    assert.ok(classesOf(field).some((name) => name === 'consumer-start' || name === 'consumer-end'));
  }

  assert.doesNotMatch(html, /presentation=|ownerState=|slotProps=|slots=/);
});

test('DRF-CSS-04 own fullWidth state remains independent of nested field presentation', () => {
  for (const fieldType of ['single-input', 'multi-input']) {
    for (const [fullWidth, nestedFullWidth] of [
      [true, false],
      [false, true],
    ]) {
      const html = render({ fieldType, fullWidth, slotProps: { textField: { fullWidth: nestedFullWidth } } });

      assertPartClasses(html, fieldType === 'single-input' ? 1 : 2);
      assert.equal(classesOf(html.match(/^<[^>]+>/)?.[0]).includes(dateRangeFieldClasses.fullWidth), fullWidth);
    }

    for (const flags of [{ disabled: true }, { readOnly: true }, { clearable: false }]) {
      const html = render({ fieldType, clearable: true, ...flags });

      assert.doesNotMatch(html, /<button\b/);
      assertPartClasses(html, fieldType === 'single-input' ? 1 : 2);
    }
  }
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
