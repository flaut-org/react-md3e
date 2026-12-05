import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Checkbox, checkboxClasses, checkboxTokens } from '@flaut-travel/react-md3e/checkbox';

const { createSlotElement, registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(Checkbox, props));
const inputTag = (html) => html.match(/<input\b[^>]*>/g)?.[0] ?? '';
const rootTag = (html) => html.match(/^<(?:span|div)\b[^>]*>/)?.[0] ?? '';
const classesOf = (tag) => tag.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];
const partTag = (html, key) =>
  [...html.matchAll(/<[a-z][a-z0-9-]*\b[^>]*>/g)].find(([tag]) => classesOf(tag).includes(checkboxClasses[key]))?.[0] ??
  '';

test('CBS-01/02 default checkbox retains one visible root, decorative siblings and one registered input', () => {
  const html = render({ defaultChecked: true, name: 'updates', value: 'yes' });

  assert.match(rootTag(html), /role="checkbox"/);
  assert.match(rootTag(html), /aria-checked="true"/);
  assert.match(rootTag(html), /data-md3-checkbox=""/);
  assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.root));
  assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.checked));
  assert.match(partTag(html, 'indicator'), /^<span\b/);
  assert.match(partTag(html, 'ripple'), /^<span\b/);
  assert.equal((html.match(/<span\b/g) ?? []).length, 3);
  assert.equal((html.match(/<input\b/g) ?? []).length, 1);
  assert.match(html, /data-indicator="checkbox"/);
  assert.match(html, /data-selected="true"/);
  assert.match(html, /<svg[^>]*><path d="m5 12 4 4L19 6"/);
  assert.match(inputTag(html), /type="checkbox"/);
  assert.match(inputTag(html), /name="updates"/);
  assert.match(inputTag(html), /value="yes"/);
  assert.match(inputTag(html), /checked=""/);
  assert.match(inputTag(html), /aria-hidden="true"/);
  assert.match(inputTag(html), /tabindex="-1"/);
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('CBS-04/07 native slot attributes merge while checkbox and decorative semantics stay protected', () => {
  const html = render({
    checked: true,
    error: true,
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: {
        'id': 'visible-checkbox',
        'className': 'consumer-root',
        'style': { color: 'red' },
        'aria-label': 'Updates',
        'role': 'switch',
        'aria-checked': false,
        'aria-invalid': false,
        'data-md3-checkbox': 'wrong',
      },
      input: { id: 'native-checkbox' },
      indicator: { 'className': 'consumer-box', 'aria-hidden': false, 'data-indicator': 'wrong' },
      ripple: { 'className': 'consumer-ripple', 'aria-hidden': false },
    },
  });
  const root = rootTag(html);

  assert.match(root, /id="visible-checkbox"/);
  assert.match(root, /aria-label="Updates"/);
  assert.match(root, /class="[^"]*consumer-root[^"]*"/);
  assert.ok(classesOf(root).includes(checkboxClasses.root));
  assert.ok(classesOf(root).includes(checkboxClasses.error));
  assert.ok(classesOf(partTag(html, 'indicator')).includes('consumer-box'));
  assert.ok(classesOf(partTag(html, 'ripple')).includes('consumer-ripple'));
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length >= 2);
  assert.match(root, /style="color:red"/);
  assert.match(root, /role="checkbox"/);
  assert.match(root, /aria-checked="true"/);
  assert.match(root, /aria-invalid="true"/);
  assert.match(inputTag(html), /id="native-checkbox"/);
  assert.match(html, /class="[^"]*consumer-box[^"]*"[^>]*aria-hidden="true"/);
  assert.match(html, /class="[^"]*consumer-ripple[^"]*"[^>]*aria-hidden="true"/);
  assert.doesNotMatch(html, /ignored-top|wrong|role="switch"|aria-hidden="false"/);
});

test('CBS-05 callbacks receive one shared resolved checkbox state and preserve mixed/disabled semantics', () => {
  const seen = [];
  const slotProps = Object.fromEntries(
    ['root', 'indicator', 'ripple'].map((part) => [
      part,
      (state) => {
        seen.push([part, state]);

        return { 'data-callback-part': part };
      },
    ]),
  );
  const html = render({
    checked: false,
    indeterminate: true,
    disabled: true,
    readOnly: true,
    required: true,
    error: true,
    disableRipple: true,
    slotProps,
  });

  assert.deepEqual(
    seen.map(([part]) => part),
    ['root', 'indicator', 'ripple'],
  );
  assert.ok(seen.every(([, state]) => state === seen[0][1]));
  assert.deepEqual(seen[0][1], {
    checked: false,
    indeterminate: true,
    disabled: true,
    readOnly: true,
    required: true,
    error: true,
    disableRipple: true,
  });
  assert.match(rootTag(html), /aria-checked="mixed"/);
  assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.indeterminate));
  assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.disabled));
  assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.readOnly));
  assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.error));
  assert.ok(!classesOf(rootTag(html)).includes(checkboxClasses.checked));
  assert.doesNotMatch(rootTag(html), /data-checked=|data-unchecked=/);
  assert.match(rootTag(html), /aria-disabled="true"/);
  assert.match(rootTag(html), /aria-readonly="true"/);
  assert.match(rootTag(html), /aria-required="true"/);
  assert.match(rootTag(html), /tabindex="-1"/);
  assert.match(html, /data-selected="true"/);
  assert.match(html, /<path d="M5 12h14"/);
  assert.match(inputTag(html), /disabled=""/);
  assert.match(inputTag(html), /required=""/);
  assert.doesNotMatch(inputTag(html), /checked=""/);
});

test('CBS-05 supported input defaults retain native form routes and explicit own props take precedence', () => {
  const input = {
    id: 'native-input',
    name: 'fallback-name',
    value: 'fallback-value',
    form: 'fallback-form',
    required: true,
    disabled: true,
    readOnly: true,
  };
  const fallback = render({ defaultChecked: true, slotProps: { input } });
  const own = render({
    checked: true,
    name: 'own-name',
    value: 'own-value',
    form: 'own-form',
    required: false,
    disabled: false,
    readOnly: false,
    slotProps: { input },
  });

  assert.match(inputTag(fallback), /name="fallback-name"/);
  assert.match(inputTag(fallback), /value="fallback-value"/);
  assert.match(inputTag(fallback), /form="fallback-form"/);
  assert.match(inputTag(fallback), /required=""/);
  assert.match(inputTag(fallback), /disabled=""/);
  assert.match(inputTag(own), /name="own-name"/);
  assert.match(inputTag(own), /value="own-value"/);
  assert.match(inputTag(own), /form="own-form"/);
  assert.match(inputTag(own), /id="native-input"/);
  assert.doesNotMatch(inputTag(own), /fallback-|required=""|disabled=""/);
  assert.doesNotMatch(rootTag(own), /aria-readonly|aria-disabled|aria-required/);
  assert.equal(input.disabled, true);
  assert.equal(input.required, true);
});

test('CBS-07 forwarding and registered strict roots retain native decoration and indicator content', () => {
  const ForwardingRoot = (props) => createElement('div', { ...props, 'data-forwarding-root': '' });

  function OwnRoot({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  for (const root of [ForwardingRoot, OwnRoot]) {
    const html = render({
      slots: { root, indicator: 'i', ripple: 'b' },
      slotProps: { root: { 'id': 'custom-checkbox', 'aria-label': 'Custom updates' } },
    });

    assert.match(rootTag(html), /id="custom-checkbox"/);
    assert.match(rootTag(html), /aria-label="Custom updates"/);
    assert.match(rootTag(html), /role="checkbox"/);
    assert.ok(classesOf(rootTag(html)).includes(checkboxClasses.root));
    assert.match(partTag(html, 'indicator'), /^<i\b/);
    assert.match(partTag(html, 'ripple'), /^<b\b/);
    assert.match(html, /<b class="[^"]+" aria-hidden="true"><\/b>/);
    assert.match(html, /<i class="[^"]+"[^>]*data-indicator="checkbox"/);
    assert.equal((html.match(/<input\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  }

  const composed = renderToStaticMarkup(
    createSlotElement(Checkbox, { 'id': 'parent-id', 'aria-label': 'Parent name' }),
  );

  assert.match(rootTag(composed), /id="parent-id"/);
  assert.match(rootTag(composed), /aria-label="Parent name"/);
  assert.match(rootTag(composed), /role="checkbox"/);
  assert.ok(classesOf(rootTag(composed)).includes(checkboxClasses.root));
});

test('CBC-02/03/04 native classes follow primitive initial state and ancestor tokens add no descendant defaults', () => {
  for (const checkedState of [{ checked: true }, { defaultChecked: true }, { checked: false }, {}]) {
    for (const indeterminate of [false, true]) {
      const html = render({ ...checkedState, indeterminate });
      const classes = classesOf(rootTag(html));
      const selected = checkedState.checked ?? checkedState.defaultChecked ?? false;

      assert.equal(classes.includes(checkboxClasses.checked), selected && !indeterminate);
      assert.equal(classes.includes(checkboxClasses.indeterminate), indeterminate);
      assert.equal(classes.includes(checkboxClasses.disabled), false);
      assert.equal(classes.includes(checkboxClasses.readOnly), false);
      assert.equal(classes.includes(checkboxClasses.error), false);
      assert.doesNotMatch(html, /--md-comp-checkbox-/);

      for (const key of ['root', 'indicator', 'ripple']) {
        assert.doesNotMatch(partTag(html, key), /style=/);
      }
    }
  }

  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [checkboxTokens.indicatorSize]: '22px', [checkboxTokens.indicatorColor]: 'rebeccapurple' } },
      createElement(Checkbox, {
        defaultChecked: true,
        slotProps: { root: { style: { [checkboxTokens.focusOutlineWidth]: '4px' } } },
      }),
    ),
  );

  assert.equal((html.match(/--md-comp-checkbox-indicator-size:22px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-checkbox-indicator-color:rebeccapurple/g) ?? []).length, 1);
  assert.match(partTag(html, 'root'), /style="--md-comp-checkbox-focus-outline-width:4px"/);
  assert.doesNotMatch(partTag(html, 'indicator'), /style=/);
  assert.doesNotMatch(partTag(html, 'ripple'), /style=/);
});
