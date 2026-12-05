import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Chip, chipClasses, chipTokens } from '@flaut-travel/react-md3e/chip';

const render = (props) => renderToStaticMarkup(createElement(Chip, props));
const replacement = (element, name) => (props) => createElement(element, { ...props, [`data-slot-${name}`]: '' });

test('Chip passive slots preserve owned anatomy, native root props and complete labels', () => {
  const states = [];
  const html = render({
    kind: 'input',
    label: 'Alex Morgan',
    avatar: 'AM',
    readOnly: true,
    selected: true,
    slots: {
      root: replacement('section', 'root'),
      label: replacement('span', 'label'),
      avatar: replacement('span', 'avatar'),
    },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { 'className': 'root-slot', 'style': { maxWidth: 180 }, 'data-kind': 'wrong', 'role': 'button' };
      },
      label: { 'title': 'Recipient', 'data-md3-chip-label': 'wrong' },
      avatar: { className: 'avatar-slot' },
      action: { onClick: () => assert.fail('ReadOnly inputs cannot activate') },
      deleteButton: { onClick: () => assert.fail('ReadOnly inputs cannot remove') },
    },
  });

  assert.match(html, /^<section /);
  assert.match(html, /role="group"/);
  assert.match(html, /class="[^"]*root-slot[^"]*"/);
  assert.match(html, /style="max-width:180px"/);
  assert.match(html, /data-kind="input"/);
  assert.match(html, /data-selected="true"/);
  assert.match(html, /data-read-only="true"/);
  assert.match(html, /title="Recipient"[^>]*data-md3-chip-label=""[^>]*>Alex Morgan<\/span>/);
  assert.match(html, /data-md3-chip-avatar=""/);
  assert.match(html, /data-slot-avatar=""/);

  for (const key of [
    'root',
    'action',
    'label',
    'avatar',
    'kindInput',
    'selected',
    'readOnly',
    'hasAvatar',
    'passive',
  ]) {
    assert.match(html, new RegExp(`class="[^"]*\\b${chipClasses[key]}\\b[^"]*"`));
  }

  assert.doesNotMatch(html, new RegExp(`\\b${chipClasses.removable}\\b`));
  assert.doesNotMatch(html, /<button|ownerState=|slotProps=|slots=/);
  assert.equal(states.length, 1);
  assert.equal(states[0].readOnly, true);
  assert.equal(states[0].removable, false);
  assert.equal(states[0].selected, true);
});

test('Chip action and icon slots retain protected selection, removal and form semantics', () => {
  const html = render({
    kind: 'filter',
    label: 'Nonstop',
    icon: '+',
    trailingIcon: '→',
    defaultSelected: true,
    disabled: true,
    removable: true,
    slots: {
      action: replacement('button', 'action'),
      label: replacement('span', 'label'),
      icon: replacement('span', 'icon'),
      selectedIcon: replacement('span', 'selected-icon'),
      trailingIcon: replacement('span', 'trailing-icon'),
      deleteButton: replacement('button', 'delete-button'),
      deleteIcon: replacement('span', 'delete-icon'),
    },
    slotProps: {
      action: { 'disabled': false, 'aria-pressed': false, 'type': 'submit', 'name': 'bad', 'form': 'bad' },
      deleteButton: { 'disabled': false, 'aria-label': 'Remove this filter' },
      deleteIcon: { 'aria-hidden': false },
      trailingIcon: { 'aria-hidden': false },
    },
  });

  for (const name of ['action', 'label', 'icon', 'selected-icon', 'trailing-icon', 'delete-button', 'delete-icon']) {
    assert.match(html, new RegExp(`data-slot-${name}=""`));
  }

  for (const key of [
    'root',
    'action',
    'label',
    'icon',
    'selectedIcon',
    'trailingIcon',
    'deleteButton',
    'deleteIcon',
    'kindFilter',
    'outlined',
    'shapeStandard',
    'selected',
    'disabled',
    'removable',
    'hasLeadingIcon',
    'hasTrailingIcon',
  ]) {
    assert.match(html, new RegExp(`class="[^"]*\\b${chipClasses[key]}\\b[^"]*"`));
  }

  assert.equal((html.match(/ disabled=""/g) ?? []).length, 2);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /aria-label="Remove this filter"/);
  assert.match(html, /aria-hidden="true"[^>]*data-slot-delete-icon=""/);
  assert.doesNotMatch(html, /type="submit"|name="bad"|form="bad"/);
  assert.equal((html.match(/<button\b/g) ?? []).length, 2);
});

test('Chip action slot enables input action and assist form attributes remain intentional', () => {
  assert.match(
    render({ kind: 'input', label: 'Alex', slotProps: { action: { title: 'Primary action' } } }),
    /<button /,
  );

  const html = render({
    kind: 'assist',
    label: 'Save',
    type: 'submit',
    name: 'intent',
    value: 'save',
    form: 'booking',
    slotProps: { action: { type: 'reset', name: 'wrong' } },
  });

  assert.match(html, /type="submit"/);
  assert.match(html, /name="intent"/);
  assert.match(html, /value="save"/);
  assert.match(html, /form="booking"/);
});

test('CHIP-CSS-07 public root tokens retain exact consumer values without descendant defaults', () => {
  const html = render({
    kind: 'input',
    label: 'Archived recipient',
    readOnly: true,
    avatar: 'AR',
    slotProps: {
      root: {
        style: { [chipTokens.height]: '40px', [chipTokens.contentGap]: '10px', [chipTokens.labelFontWeight]: 600 },
      },
      avatar: { className: 'consumer-avatar' },
    },
  });

  assert.match(
    html,
    /style="--md-comp-chip-height:40px;--md-comp-chip-content-gap:10px;--md-comp-chip-label-font-weight:600"/,
  );
  assert.equal((html.match(/style=/g) ?? []).length, 1);

  const avatarClasses = [...html.matchAll(/class="([^"]*)"/g)]
    .map(([, names]) => new Set(names.split(/\s+/)))
    .find((names) => names.has(chipClasses.avatar));

  assert.ok(avatarClasses?.has('consumer-avatar'));
  assert.doesNotMatch(html, /<button/);
});
