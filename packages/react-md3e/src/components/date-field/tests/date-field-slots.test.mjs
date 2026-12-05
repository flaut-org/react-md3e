import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DateField, dateFieldClasses, dateFieldTokens } from '@flaut-travel/react-md3e/date-field';
import { TextField } from '@flaut-travel/react-md3e/text-field';
import { Button } from '@flaut-travel/react-md3e/button';
import { Surface } from '@flaut-travel/react-md3e/surface';

const { DateEntry } = await import(
  new URL('../../../../dist/node/components/date-entry/date-entry.component.js', import.meta.url)
);
const { dateEntryInputProps } = await import(
  new URL('../../../../dist/node/components/date-entry/date-entry-input/date-entry-input-props.js', import.meta.url)
);
const { mergeDateEntryFieldProps } = await import(
  new URL('../../../../dist/node/components/date-entry/date-entry-field-props.js', import.meta.url)
);
const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(DateField, { today: '2024-02-29', ...props }));
const inputs = (html) => html.match(/<input\b[^>]*>/g) ?? [];
const classesOf = (tag) => tag?.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

function assertPartClasses(html) {
  for (const [key, tag] of [
    ['root', html.match(/^<[^>]+>/)?.[0]],
    ['textField', html.match(/<[^>]*data-md3-text-field=""[^>]*>/)?.[0]],
    ['clearButton', html.match(/<button\b[^>]*>/)?.[0]],
    ['clearIcon', html.match(/<svg\b[^>]*>/)?.[0]],
  ]) {
    assert.ok(classesOf(tag).includes(dateFieldClasses[key]), `${key} must reach its actual native element`);
  }
}

test('DFS-01/03 default DateField retains its native textbox and canonical hidden form value', () => {
  const html = render({ label: 'Departure', name: 'departure', defaultValue: '2024-02-29', clearable: true });
  const tags = inputs(html);

  assert.match(html, /^<div[^>]*data-md3-date-entry=""/);
  assert.equal((html.match(/data-md3-text-field=""/g) ?? []).length, 1);
  assert.equal(tags.length, 2);
  assert.match(tags[0], /type="text"/);
  assert.match(tags[0], /inputMode="numeric"/i);
  assert.match(tags[0], /value="02\/29\/2024"/);
  assert.doesNotMatch(tags[0], /\bname=/);
  assert.match(tags[1], /type="hidden"/);
  assert.match(tags[1], /name="departure"/);
  assert.match(tags[1], /value="2024-02-29"/);
  assert.match(html, /<button[^>]*aria-label="Clear"/);
  assertPartClasses(html);
  assert.deepEqual(dateFieldTokens, {});
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('DFS-02/05/07 all real slots retain owned content and nested input associations', () => {
  const seen = [];
  let fieldRootCalls = 0;

  function Field(props) {
    seen.push(['field', props]);

    return createElement(TextField, props);
  }

  const html = render({
    label: 'Departure',
    helperText: 'Choose a day',
    defaultValue: '2024-02-29',
    clearable: true,
    inputProps: { id: 'legacy-input', maxLength: 10 },
    slots: {
      root: 'section',
      textField: Field,
      clearButton: (props) => createElement('button', { ...props, 'data-custom-clear': '' }),
      clearIcon: (props) => createElement('svg', { ...props, 'data-custom-icon': '' }),
    },
    slotProps: {
      root: (state) => {
        seen.push(['root', state]);

        return { id: 'departure-scope', className: 'consumer-root', dir: 'rtl' };
      },
      textField: (state) => {
        seen.push(['textField', state]);

        return {
          variant: 'filled',
          slotProps: {
            root: () => {
              fieldRootCalls += 1;

              return { 'data-custom-field': '', 'className': 'consumer-field' };
            },
            htmlInput: { 'id': 'departure-input', 'data-native': 'control' },
            inputLabel: { id: 'departure-label' },
            formHelperText: { id: 'departure-help' },
          },
        };
      },
      clearButton: (state) => {
        seen.push(['clearButton', state]);

        return { title: state.value.toString() };
      },
      clearIcon: (state) => {
        seen.push(['clearIcon', state]);

        return { 'className': 'consumer-icon', 'aria-hidden': false };
      },
    },
  });

  assert.match(html, /^<section[^>]*id="departure-scope"/);
  assert.match(html, /class="[^"]*consumer-root[^"]*"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /data-custom-field=""/);
  assert.match(html, /id="departure-input"/);
  assert.match(html, /data-native="control"/);
  assert.match(html, /aria-labelledby="departure-label"/);
  assert.match(html, /aria-describedby="departure-help"/);
  assert.match(html, /id="departure-label"[^>]*for="departure-input"/);
  assert.match(html, /id="departure-help"/);
  assert.match(html, /data-custom-clear=""/);
  assert.match(html, /data-custom-icon=""/);
  assert.match(html, /class="[^"]*consumer-icon[^"]*"[^>]*aria-hidden="true"/);
  assert.match(html, /class="[^"]*consumer-field[^"]*"/);
  assertPartClasses(html);
  assert.equal(fieldRootCalls, 1);
  assert.equal(seen.filter(([part]) => part === 'field').length, 1);
  assert.deepEqual(
    seen
      .filter(([part]) => part !== 'field')
      .map(([part]) => part)
      .sort(),
    ['clearButton', 'clearIcon', 'root', 'textField'],
  );

  const state = seen.find(([part]) => part === 'root')[1];

  assert.equal(state.value.toString(), '2024-02-29');
  assert.equal(state.locale, 'en-US');
  assert.equal(state.fieldType, 'single-input');
  assert.equal(state.validationError, null);
  assert.equal(state.index, 0);
  assert.doesNotMatch(html, /legacy-input|aria-hidden="false"|ownerState=|slotProps=/);
});

test('DF-CSS-04 fullWidth belongs to the outer own prop while clear parts follow editability', () => {
  for (const [fullWidth, nestedFullWidth] of [
    [true, false],
    [false, true],
  ]) {
    const html = render({ fullWidth, slotProps: { textField: { fullWidth: nestedFullWidth } } });

    assert.equal(classesOf(html.match(/^<[^>]+>/)?.[0]).includes(dateFieldClasses.fullWidth), fullWidth);
  }

  for (const flags of [{ disabled: true }, { readOnly: true }, { clearable: false }]) {
    const html = render({ clearable: true, ...flags });

    assert.ok(classesOf(html.match(/^<[^>]+>/)?.[0]).includes(dateFieldClasses.root));
    assert.doesNotMatch(html, /<button\b/);
  }
});

test('DF-CSS-01 registered component replacements keep all semantic classes on their native roots', () => {
  const html = render({
    label: 'Departure',
    clearable: true,
    slots: { root: Surface, clearButton: Button },
    slotProps: {
      root: { className: 'consumer-scope' },
      textField: {
        slots: { root: Surface },
        slotProps: { root: { className: 'consumer-field' } },
      },
      clearButton: { className: 'consumer-clear' },
      clearIcon: { className: 'consumer-icon' },
    },
  });

  assertPartClasses(html);
  assert.ok(classesOf(html.match(/^<[^>]+>/)?.[0]).includes('consumer-scope'));
  assert.ok(classesOf(html.match(/<[^>]*data-md3-text-field=""[^>]*>/)?.[0]).includes('consumer-field'));
  assert.ok(classesOf(html.match(/<button\b[^>]*>/)?.[0]).includes('consumer-clear'));
  assert.ok(classesOf(html.match(/<svg\b[^>]*>/)?.[0]).includes('consumer-icon'));
  assert.doesNotMatch(html, /presentation=|ownerState=|slotProps=|slots=/);
});

test('DFS-03/05 validation and restrictions stay semantic while unsupported raw slot values cannot submit', () => {
  const html = render({
    label: 'Departure',
    name: 'departure',
    form: 'booking',
    defaultValue: '2024-02-29',
    minDate: '2024-03-01',
    required: true,
    readOnly: true,
    clearable: true,
    inputProps: { name: 'raw-date', form: 'wrong-form', value: 'wrong-value' },
    slotProps: {
      textField: {
        slotProps: {
          input: { required: false, readOnly: false },
          htmlInput: { 'id': 'departure', 'name': 'raw-slot-date', 'value': 'wrong-slot-value', 'aria-invalid': false },
        },
      },
    },
  });
  const tags = inputs(html);

  assert.match(tags[0], /value="02\/29\/2024"/);
  assert.match(tags[0], /form="booking"/);
  assert.match(tags[0], /required=""/);
  assert.match(tags[0], /readOnly=""/i);
  assert.match(tags[0], /aria-invalid="true"/);
  assert.doesNotMatch(tags[0], /\bname=/);
  assert.match(tags[1], /name="departure"/);
  assert.match(tags[1], /form="booking"/);
  assert.doesNotMatch(html, /<button\b|wrong-|raw-date|raw-slot-date/);
});

test('DFS-04 native consumer handlers run once before the mask across supported legacy and slot paths', () => {
  const calls = [];
  const stateCalls = [];
  const handler = (name) => () => calls.push(name);
  const mask = {
    value: '02/29/2024',
    onChange: handler('mask-change'),
    onKeyDown: (event) => calls.push(event.defaultPrevented ? 'mask-vetoed' : 'mask-key'),
    onPaste: handler('mask-paste'),
    onCut: handler('mask-cut'),
    onFocus: handler('mask-focus'),
    onClick: handler('mask-click'),
    onBlur: handler('mask-blur'),
    onCompositionStart: handler('mask-composition-start'),
    onCompositionEnd: handler('mask-composition-end'),
  };
  const props = dateEntryInputProps(
    {
      inputProps: { onKeyDown: handler('legacy-key'), onFocus: handler('legacy-focus') },
      slotProps: {
        input: (state) => {
          stateCalls.push(['input', state]);

          return {
            onFocus: handler('direct-focus'),
            inputProps: { onKeyDown: handler('nested-key'), onFocus: handler('nested-focus') },
          };
        },
        htmlInput: (state) => {
          stateCalls.push(['htmlInput', state]);

          return {
            onKeyDown: (event) => {
              calls.push('native-key');
              event.preventDefault();
            },
            onFocus: handler('native-focus'),
          };
        },
      },
    },
    mask,
    null,
    handler('normalize-blur'),
    false,
    '',
  );
  const native = props.slotProps.htmlInput;

  native.onKeyDown(new Event('keydown', { cancelable: true }));
  assert.deepEqual(calls, ['native-key', 'nested-key', 'legacy-key', 'mask-vetoed']);
  calls.length = 0;
  native.onFocus(new Event('focus'));
  assert.deepEqual(calls, ['native-focus', 'direct-focus', 'nested-focus', 'legacy-focus', 'mask-focus']);
  calls.length = 0;
  native.onBlur(new Event('blur'));
  assert.deepEqual(calls, ['mask-blur', 'normalize-blur']);
  assert.equal(props.inputProps.onKeyDown, undefined);
  assert.equal(props.slotProps.input.onFocus, undefined);
  assert.equal(props.slotProps.input.inputProps.onKeyDown, undefined);
  assert.equal(props.onChange, mask.onChange);
  assert.equal(stateCalls.length, 2);
  assert.ok(stateCalls.every(([, state]) => state.value === mask.value && state.multiline === false));
});

test('DFS-04 logical TextField merging retains classes, event order and React 19 ref cleanup', () => {
  const calls = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => calls.push([name, 'cleanup']);
  };
  const merged = mergeDateEntryFieldProps(
    {
      inputRef: ref('base-input'),
      InputProps: { className: 'base-container', ref: ref('base-container'), onClick: () => calls.push('base-click') },
      slotProps: { root: { className: 'base-root', ref: ref('base-root') } },
    },
    {
      inputRef: ref('slot-input'),
      InputProps: { className: 'slot-container', ref: ref('slot-container'), onClick: () => calls.push('slot-click') },
      slotProps: { root: () => ({ className: 'slot-root', ref: ref('slot-root') }) },
    },
  );
  const root = merged.slotProps.root({});
  const node = { id: 'native-node' };
  const detachInput = merged.inputRef(node);
  const detachContainer = merged.InputProps.ref(node);
  const detachRoot = root.ref(node);

  merged.InputProps.onClick(new Event('click'));
  assert.match(merged.InputProps.className, /base-container/);
  assert.match(merged.InputProps.className, /slot-container/);
  assert.match(root.className, /base-root/);
  assert.match(root.className, /slot-root/);
  assert.deepEqual(calls.slice(-2), ['slot-click', 'base-click']);
  detachInput();
  detachContainer();
  detachRoot();
  assert.equal(calls.filter((entry) => Array.isArray(entry) && entry[1] === node).length, 6);
  assert.equal(calls.filter((entry) => Array.isArray(entry) && entry[1] === 'cleanup').length, 6);
});

test('DFS-01/07 shared multi-input entry retains per-field IDs, canonical endpoints and registered root composition', () => {
  function Scope({ slotProps, children }) {
    return createElement('section', { ...slotProps.root, 'data-own-scope': '' }, children);
  }

  registerSlotComponent(Scope);

  const html = renderToStaticMarkup(
    createElement(DateEntry, {
      values: [Temporal.PlainDate.from('2024-02-29'), Temporal.PlainDate.from('2024-03-01')],
      onValuesChange() {},
      onValidation() {},
      rules: { today: '2024-02-29' },
      fieldProps: { name: 'trip', inputProps: { id: 'trip-input' } },
      fieldType: 'multi-input',
      slots: { root: Scope },
      slotProps: { textField: (state) => ({ slotProps: { root: { 'data-position': state.position } } }) },
    }),
  );

  assert.match(html, /^<section[^>]*data-own-scope=""/);
  assert.equal((html.match(/data-md3-text-field=""/g) ?? []).length, 2);
  assert.match(html, /data-position="start"/);
  assert.match(html, /data-position="end"/);
  assert.match(html, /id="trip-input-0"/);
  assert.match(html, /id="trip-input-1"/);
  assert.match(html, /for="trip-input-0"/);
  assert.match(html, /for="trip-input-1"/);
  assert.match(html, /name="trip.start" value="2024-02-29"/);
  assert.match(html, /name="trip.end" value="2024-03-01"/);
});
