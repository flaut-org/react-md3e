import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TextField, textFieldClasses, textFieldTokens } from '@flaut-travel/react-md3e/text-field';

function part(html, tag, className) {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'g'))]
    .map(([element]) => element)
    .find((element) =>
      element
        .match(/class="([^"]*)"/)?.[1]
        .split(/\s+/)
        .includes(className),
    );
}

test('TF-CUSTOM-001 semantic classes survive replacement slots and merge consumer classes', () => {
  const html = renderToStaticMarkup(
    createElement(TextField, {
      label: 'Destination',
      helperText: 'Choose a destination',
      slots: { root: 'section', input: 'article', htmlInput: 'input', inputLabel: 'label', formHelperText: 'p' },
      slotProps: {
        root: { className: 'consumer-field' },
        input: { className: 'consumer-container', startAdornment: '→', endAdornment: 'EUR' },
        htmlInput: { id: 'destination', className: 'consumer-control', defaultValue: 'Lisbon' },
        inputLabel: { className: 'consumer-label', shrink: true },
        formHelperText: { className: 'consumer-helper' },
      },
    }),
  );

  for (const [key, tag, consumer] of [
    ['root', 'section', 'consumer-field'],
    ['input', 'article', 'consumer-container'],
    ['htmlInput', 'input', 'consumer-control'],
    ['inputLabel', 'label', 'consumer-label'],
    ['formHelperText', 'p', 'consumer-helper'],
  ]) {
    assert.match(part(html, tag, textFieldClasses[key]) ?? '', new RegExp(`\\b${consumer}\\b`));
  }

  for (const [key, tag] of [
    ['startAdornment', 'span'],
    ['endAdornment', 'span'],
    ['notchedOutline', 'fieldset'],
    ['notch', 'legend'],
    ['notchText', 'span'],
  ]) {
    assert.ok(part(html, tag, textFieldClasses[key]), `${key} targets its existing native part`);
  }

  assert.equal((html.match(/<section\b/g) ?? []).length, 1);
  assert.equal((html.match(/<article\b/g) ?? []).length, 1);
  assert.equal((html.match(/<input\b/g) ?? []).length, 1);
  assert.match(html, /for="destination"/);
  assert.match(html, /aria-labelledby="destination-label"/);
  assert.match(html, /aria-describedby="destination-helper"/);
  assert.match(html, /value="Lisbon"/);
  assert.match(html, /data-md3-text-field=""/);
  assert.match(html, /data-md3-field-label=""/);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=/);
});

test('TF-CUSTOM-001 explicit and effective states are represented without manufacturing browser state', () => {
  const html = renderToStaticMarkup(
    createElement(TextField, {
      label: 'Notes',
      variant: 'filled',
      multiline: true,
      error: true,
      fullWidth: true,
      slotProps: { input: { disabled: true, startAdornment: '→' }, inputLabel: { shrink: false } },
    }),
  );
  const root = part(html, 'div', textFieldClasses.root) ?? '';

  for (const key of [
    'filled',
    'error',
    'disabled',
    'fullWidth',
    'hasLabel',
    'hasStartAdornment',
    'multiline',
    'notShrink',
  ]) {
    assert.ok(root.includes(textFieldClasses[key]), `root includes resolved ${key}`);
  }

  for (const key of ['outlined', 'hasEndAdornment', 'shrink']) {
    assert.ok(!root.includes(` ${textFieldClasses[key]} `) && !root.includes(` ${textFieldClasses[key]}"`));
  }

  assert.ok(part(html, 'textarea', textFieldClasses.htmlInput));
  assert.doesNotMatch(html, /<fieldset|md3e-TextField-focused|md3e-TextField-floating/);
});

test('TF-CUSTOM-004 public token values remain root-scoped and absent parts do not add wrappers', () => {
  const html = renderToStaticMarkup(
    createElement(TextField, {
      slotProps: {
        root: {
          style: {
            [textFieldTokens.labelFontSize]: '11px',
            [textFieldTokens.floatingLabelLineHeight]: '20px',
          },
        },
        htmlInput: { 'aria-label': 'Unlabelled control' },
      },
    }),
  );

  assert.match(part(html, 'div', textFieldClasses.root) ?? '', /--md-comp-text-field-label-font-size:11px/);
  assert.equal((html.match(/--md-comp-text-field-label-font-size/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-text-field-floating-label-line-height/g) ?? []).length, 1);
  assert.ok(!part(html, 'label', textFieldClasses.inputLabel));
  assert.ok(!part(html, 'p', textFieldClasses.formHelperText));
  assert.ok(!part(html, 'span', textFieldClasses.startAdornment));
  assert.ok(!part(html, 'span', textFieldClasses.endAdornment));
});

test('TF-CUSTOM-006 public class and token maps are stable literal contracts', () => {
  assert.equal(textFieldClasses.inputLabel, 'md3e-TextField-inputLabel');
  assert.equal(textFieldTokens.labelFontSize, '--md-comp-text-field-label-font-size');
  assert.equal(new Set(Object.values(textFieldClasses)).size, Object.keys(textFieldClasses).length);
  assert.equal(new Set(Object.values(textFieldTokens)).size, Object.keys(textFieldTokens).length);

  for (const value of Object.values(textFieldClasses)) {
    assert.match(value, /^md3e-TextField-[a-z][A-Za-z]*$/);
  }

  for (const value of Object.values(textFieldTokens)) {
    assert.match(value, /^--md-comp-text-field-[a-z]+(?:-[a-z]+)*$/);
  }
});
