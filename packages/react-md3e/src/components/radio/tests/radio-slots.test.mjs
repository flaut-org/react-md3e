import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { Radio, radioClasses, radioTokens } from '@flaut-travel/react-md3e/radio';

const { registerSlotComponent } = await import(
  new URL('../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}, groupProps = {}) =>
  renderToStaticMarkup(
    createElement(
      BaseRadioGroup,
      { defaultValue: 'economy', name: 'cabin', ...groupProps },
      createElement(Radio, { value: 'economy', ...props }),
      createElement(Radio, { value: 'business', slotProps: { root: { 'aria-label': 'Business' } } }),
    ),
  );
const radioTags = (html) => html.match(/<(?:span|div)\b[^>]*data-md3-radio=""[^>]*>/g) ?? [];
const inputTags = (html) => html.match(/<input\b[^>]*>/g) ?? [];
const classesOf = (tag) => tag.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];
const partTag = (html, key) =>
  [...html.matchAll(/<[a-z][a-z0-9-]*\b[^>]*>/g)].find(([tag]) => classesOf(tag).includes(radioClasses[key]))?.[0] ??
  '';

test('RS-01/04/05 defaults retain grouped selection, decorative anatomy and registered native inputs', () => {
  const html = render();
  const roots = radioTags(html);
  const inputs = inputTags(html);

  assert.equal(roots.length, 2);
  assert.equal(inputs.length, 2);
  assert.equal((html.match(/<span\b/g) ?? []).length, 6);
  assert.match(roots[0], /role="radio"/);
  assert.match(roots[0], /aria-checked="true"/);
  assert.match(roots[1], /aria-checked="false"/);
  assert.ok(classesOf(roots[0]).includes(radioClasses.root));
  assert.ok(classesOf(roots[0]).includes(radioClasses.checked));
  assert.ok(!classesOf(roots[1]).includes(radioClasses.checked));
  assert.match(partTag(html, 'indicator'), /^<span\b/);
  assert.match(partTag(html, 'ripple'), /^<span\b/);
  assert.equal((html.match(/data-indicator="radio"/g) ?? []).length, 2);
  assert.equal((html.match(/data-selected="true"/g) ?? []).length, 1);
  assert.doesNotMatch(html, /<svg/);
  assert.match(inputs[0], /type="radio"/);
  assert.match(inputs[0], /name="cabin"/);
  assert.match(inputs[0], /value="economy"/);
  assert.match(inputs[0], /checked=""/);
  assert.match(inputs[1], /value="business"/);
  assert.doesNotMatch(inputs[1], /checked=""/);
  assert.ok(inputs.every((input) => /tabindex="-1"/.test(input) && /aria-hidden="true"/.test(input)));
  assert.doesNotMatch(html, /ownerState=|slots=|slotProps=/);
});

test('RS-04/07/08 slot decorations reach their targets while primitive state and decorative semantics stay owned', () => {
  const html = render({
    error: true,
    id: 'ignored-top-id',
    className: 'ignored-top-class',
    slotProps: {
      root: {
        'id': 'visible-economy',
        'className': 'consumer-root',
        'style': { color: 'red' },
        'aria-label': 'Economy',
        'aria-labelledby': 'cabin-label',
        'role': 'checkbox',
        'aria-checked': false,
        'aria-invalid': false,
        'data-md3-radio': 'wrong',
      },
      input: { id: 'native-economy' },
      indicator: { 'className': 'consumer-indicator', 'aria-hidden': false, 'data-indicator': 'wrong' },
      ripple: { 'className': 'consumer-ripple', 'aria-hidden': false },
    },
  });
  const root = radioTags(html)[0];

  assert.match(root, /id="visible-economy"/);
  assert.match(root, /aria-label="Economy"/);
  assert.match(root, /aria-labelledby="cabin-label"/);
  assert.match(root, /class="[^"]*consumer-root[^"]*"/);
  assert.ok(classesOf(root).includes(radioClasses.root));
  assert.ok(classesOf(root).includes(radioClasses.error));
  assert.ok(classesOf(partTag(html, 'indicator')).includes('consumer-indicator'));
  assert.ok(classesOf(partTag(html, 'ripple')).includes('consumer-ripple'));
  assert.ok(root.match(/class="([^"]+)"/)[1].split(/\s+/).length >= 2);
  assert.match(root, /style="color:red"/);
  assert.match(root, /role="radio"/);
  assert.match(root, /aria-checked="true"/);
  assert.match(root, /aria-invalid="true"/);
  assert.match(inputTags(html)[0], /id="native-economy"/);
  assert.match(html, /class="[^"]*consumer-indicator[^"]*"[^>]*aria-hidden="true"/);
  assert.match(html, /class="[^"]*consumer-ripple[^"]*"[^>]*aria-hidden="true"/);
  assert.doesNotMatch(html, /ignored-top|wrong|role="checkbox"|aria-hidden="false"/);
});

test('RS-05 callbacks share actual group-selected state and effective group restrictions', () => {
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
  const html = render(
    { disabled: false, readOnly: false, required: false, error: true, disableRipple: true, slotProps },
    { value: 'business', disabled: true, readOnly: true, required: true },
  );

  assert.deepEqual(
    seen.map(([part]) => part),
    ['root', 'indicator', 'ripple'],
  );
  assert.ok(seen.every(([, state]) => state === seen[0][1]));
  assert.deepEqual(seen[0][1], {
    value: 'economy',
    checked: false,
    disabled: true,
    readOnly: true,
    required: true,
    error: true,
    disableRipple: true,
  });
  assert.match(radioTags(html)[0], /aria-checked="false"/);
  assert.match(radioTags(html)[0], /aria-disabled="true"/);
  assert.ok(classesOf(radioTags(html)[0]).includes(radioClasses.disabled));
  assert.ok(classesOf(radioTags(html)[0]).includes(radioClasses.readOnly));
  assert.ok(classesOf(radioTags(html)[0]).includes(radioClasses.error));
  assert.ok(!classesOf(radioTags(html)[0]).includes(radioClasses.checked));
  assert.ok(classesOf(radioTags(html)[1]).includes(radioClasses.checked));
  assert.doesNotMatch(radioTags(html)[0], /aria-readonly/);
  assert.match(radioTags(html)[0], /data-readonly=""/);
  assert.match(radioTags(html)[0], /aria-required="true"/);
  assert.match(radioTags(html)[0], /tabindex="-1"/);
  assert.ok(inputTags(html).every((input) => /disabled=""/.test(input) && /required=""/.test(input)));
  assert.match(inputTags(html)[1], /checked=""/);
  assert.doesNotMatch(inputTags(html)[0], /checked=""/);
});

test('RS-05/07 supported input defaults preserve group name/form and required own selection identity', () => {
  const input = { id: 'native-economy', required: true, disabled: true, readOnly: true };
  const fallback = render({ slotProps: { input } }, { form: 'booking-form' });
  const own = render({ disabled: false, readOnly: false, required: false, slotProps: { input } });

  assert.match(inputTags(fallback)[0], /id="native-economy"/);
  assert.match(inputTags(fallback)[0], /name="cabin"/);
  assert.match(inputTags(fallback)[0], /form="booking-form"/);
  assert.match(inputTags(fallback)[0], /value="economy"/);
  assert.match(inputTags(fallback)[0], /required=""/);
  assert.match(inputTags(fallback)[0], /disabled=""/);
  assert.doesNotMatch(radioTags(fallback)[0], /aria-readonly/);
  assert.match(radioTags(fallback)[0], /data-readonly=""/);
  assert.doesNotMatch(inputTags(own)[0], /required=""|disabled=""/);
  assert.doesNotMatch(radioTags(own)[0], /aria-readonly|aria-disabled|aria-required/);
  assert.match(inputTags(own)[0], /checked=""/);
  assert.equal(input.disabled, true);
  assert.equal(input.required, true);
});

test('RS-06/07 forwarding and registered strict roots retain native decoration and selected indicator content', () => {
  const ForwardingRoot = (props) => createElement('div', { ...props, 'data-forwarding-root': '' });

  function OwnRoot({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  for (const root of [ForwardingRoot, OwnRoot]) {
    const html = render({
      slots: { root, indicator: 'i', ripple: 'b' },
      slotProps: { root: { 'id': 'custom-radio', 'aria-label': 'Custom economy' } },
    });

    assert.match(radioTags(html)[0], /id="custom-radio"/);
    assert.match(radioTags(html)[0], /aria-label="Custom economy"/);
    assert.match(radioTags(html)[0], /role="radio"/);
    assert.match(radioTags(html)[0], /aria-checked="true"/);
    assert.ok(classesOf(radioTags(html)[0]).includes(radioClasses.root));
    assert.match(partTag(html, 'indicator'), /^<i\b/);
    assert.match(partTag(html, 'ripple'), /^<b\b/);
    assert.match(html, /<b class="[^"]+" aria-hidden="true"><\/b>/);
    assert.match(html, /<i class="[^"]+"[^>]*data-indicator="radio"[^>]*data-selected="true"/);
    assert.equal(inputTags(html).length, 2);
    assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
  }
});

test('RC-02/03 controlled and uncontrolled group classes match selection without descendant token defaults', () => {
  for (const groupProps of [
    { defaultValue: 'economy' },
    { defaultValue: 'business' },
    { value: 'business' },
    { value: null },
  ]) {
    const html = render({}, groupProps);
    const roots = radioTags(html);
    const selected = groupProps.value !== undefined ? groupProps.value : groupProps.defaultValue;

    assert.equal(classesOf(roots[0]).includes(radioClasses.checked), selected === 'economy');
    assert.equal(classesOf(roots[1]).includes(radioClasses.checked), selected === 'business');
    assert.ok(roots.every((root) => !classesOf(root).includes(radioClasses.disabled)));
    assert.doesNotMatch(html, /--md-comp-radio-/);
  }

  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [radioTokens.indicatorSize]: '24px', [radioTokens.indicatorColor]: 'rebeccapurple' } },
      createElement(
        BaseRadioGroup,
        { defaultValue: 'economy' },
        createElement(Radio, {
          value: 'economy',
          slotProps: { root: { style: { [radioTokens.dotSize]: '12px' } } },
        }),
      ),
    ),
  );

  assert.equal((html.match(/--md-comp-radio-indicator-size:24px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-radio-indicator-color:rebeccapurple/g) ?? []).length, 1);
  assert.match(partTag(html, 'root'), /style="--md-comp-radio-dot-size:12px"/);
  assert.doesNotMatch(partTag(html, 'indicator'), /style=/);
  assert.doesNotMatch(partTag(html, 'ripple'), /style=/);
});
