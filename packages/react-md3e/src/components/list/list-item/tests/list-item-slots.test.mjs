import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { List, ListItem, listItemClasses } from '@flaut-travel/react-md3e/list';

const render = (props) => renderToStaticMarkup(createElement(List, undefined, createElement(ListItem, props)));

test('LI-SLOT-01/04 static native and text slots preserve ownership, classes and default DOM', () => {
  const html = render({
    primary: 'Trip',
    secondary: 'Lisbon',
    overline: 'Saved',
    leading: 'L',
    trailing: 'Soon',
    slotProps: {
      root: { 'id': 'trip', 'className': 'consumer-row', 'data-lines': 1, 'data-md3-list-item': 'wrong' },
      content: { 'data-part': 'content' },
      primary: { 'data-part': 'primary' },
      secondary: { 'data-part': 'secondary' },
      overline: { 'data-part': 'overline' },
      leading: { 'data-part': 'leading', 'aria-hidden': false },
      trailing: { 'data-part': 'trailing' },
    },
  });

  assert.match(html, /<ul[^>]*><li[^>]*id="trip"[^>]*>/);
  assert.match(html, /class="[^"]*consumer-row[^"]*"/);
  assert.match(html, /<li(?=[^>]*class="[^"]*md3e-ListItem-root)(?=[^>]*class="[^"]*md3e-ListItem-static)[^>]*>/);

  for (const key of ['content', 'primary', 'secondary', 'overline', 'leading', 'trailing']) {
    assert.match(
      html,
      new RegExp(`<span(?=[^>]*data-part="${key}")(?=[^>]*class="[^"]*${listItemClasses[key]})[^>]*>`),
    );
  }

  assert.match(html, /data-lines="3"/);
  assert.match(html, /data-md3-list-item=""/);
  assert.match(html, /data-part="leading"[^>]*aria-hidden="true"/);
  assert.match(
    html,
    /data-part="content"[^>]*><span[^>]*data-part="overline"[^>]*>Saved<\/span><span[^>]*data-part="primary"[^>]*>Trip<\/span><span[^>]*data-part="secondary"[^>]*>Lisbon<\/span>/,
  );
  assert.doesNotMatch(html, /wrong|ownerState=|slotProps=|slots=/);
});
test('LI-SLOT-04/07 static callbacks receive resolved owner state and roots can be replaced', () => {
  const states = [];
  const html = render({
    primary: 'Trip',
    slots: { root: 'li', primary: 'strong' },
    slotProps: {
      root: (state) => {
        states.push(state);

        return { title: 'Custom root' };
      },
    },
  });

  assert.deepEqual(states, [
    {
      kind: 'static',
      value: undefined,
      lines: 1,
      divider: false,
      disabled: false,
      readOnly: false,
      disableRipple: false,
      selected: false,
      expanded: false,
    },
  ]);
  assert.match(html, /title="Custom root"/);
  assert.match(html, /<strong[^>]*data-md3-list-primary="">Trip<\/strong>/);
  assert.match(html, /<strong[^>]*class="[^"]*md3e-ListItem-primary/);
});
test('LI-SLOT-04/05 selectable callbacks follow primitive selection without exposing conflicting ARIA', () => {
  const states = [];
  const html = renderToStaticMarkup(
    createElement(
      List,
      { selectionMode: 'single', defaultValue: 'trip', slotProps: { root: { 'aria-label': 'Trips' } } },
      createElement(ListItem, {
        value: 'trip',
        primary: 'Trip',
        slotProps: {
          root: (state) => {
            states.push(state);

            return { id: 'trip-row' };
          },
          action: { 'aria-selected': false, 'aria-pressed': true, 'role': 'menuitem', 'aria-label': 'Trip action' },
          selectionIndicator: { 'aria-hidden': false, 'data-selected': false },
        },
      }),
    ),
  );

  assert.equal(states.length, 1);
  assert.equal(states[0].selected, true);
  assert.match(html, /id="trip-row"[^>]*role="presentation"/);
  assert.match(html, /<button[^>]*aria-selected="true"[^>]*role="option"/);
  assert.match(html, /<li[^>]*class="[^"]*md3e-ListItem-root[^>]*>/);
  assert.match(html, /<button[^>]*class="[^"]*md3e-ListItem-action/);
  assert.match(html, /<span[^>]*class="[^"]*md3e-ListItem-selectionIndicator/);
  assert.match(html, /<span[^>]*class="[^"]*md3e-ListItem-ripple/);
  assert.match(html, /aria-label="Trip action"/);
  assert.match(
    html,
    /<span(?=[^>]*data-indicator="radio")(?=[^>]*data-selected="true")(?=[^>]*aria-hidden="true")[^>]*>/,
  );
  assert.doesNotMatch(html, /aria-pressed|menuitem/);
});
test('LI-SLOT-04/06 expansion panel overrides preserve association and hidden content semantics', () => {
  const html = render({
    primary: 'Folder',
    expansion: {
      content: createElement('button', { type: 'button' }, 'Nested'),
      keepMounted: true,
      panelProps: { id: 'legacy-panel', className: 'legacy-panel' },
    },
    slotProps: {
      root: { id: 'folder' },
      expansionPanel: { 'id': 'slot-panel', 'className': 'consumer-panel', 'inert': false, 'aria-hidden': false },
    },
  });

  assert.match(html, /id="folder-trigger"/);
  assert.match(html, /aria-controls="slot-panel"/);
  assert.match(html, /id="slot-panel"/);
  assert.match(html, /class="(?=[^"]*legacy-panel)(?=[^"]*consumer-panel)[^"]*"/);
  assert.match(html, /inert="" aria-hidden="true"/);
  assert.match(html, /Nested/);
  assert.doesNotMatch(html, /id="legacy-panel"/);
});

test('LI-CSS-01 primary and disclosure replacements retain native slot classes without extra wrappers', () => {
  const NativeRow = (props) => createElement('li', { ...props, 'data-custom-row': '' });

  for (const action of [{}, { href: '/trip' }]) {
    const tag = action.href ? 'a' : 'button';
    const html = render({
      primary: 'Trip',
      action,
      leadingAction: createElement('button', { type: 'button' }, 'Keep'),
      trailingAction: createElement('button', { type: 'button' }, 'Save'),
      slots: { root: NativeRow, action: tag },
      slotProps: { root: { className: 'consumer-native-row' }, action: { className: 'consumer-native-action' } },
    });

    assert.match(
      html,
      /<ul[^>]*><li(?=[^>]*data-custom-row)(?=[^>]*class="[^"]*md3e-ListItem-root)(?=[^>]*class="[^"]*consumer-native-row)[^>]*><div[^>]*class="[^"]*md3e-ListItem-actionRow/,
    );
    assert.match(
      html,
      new RegExp(
        `<${tag}(?=[^>]*class="[^"]*${listItemClasses.action})(?=[^>]*class="[^"]*consumer-native-action)[^>]*>`,
      ),
    );
    assert.match(html, /<span[^>]*class="[^"]*md3e-ListItem-leadingAction/);
    assert.match(html, /<span[^>]*class="[^"]*md3e-ListItem-secondaryAction/);
  }

  const html = render({
    primary: 'Folder',
    slots: { root: NativeRow, expansionPanel: 'section', expansionContent: 'article' },
    expansion: { defaultOpen: true, content: 'Nested' },
  });

  assert.match(html, /<li(?=[^>]*data-custom-row)(?=[^>]*data-open="")(?=[^>]*class="[^"]*md3e-ListItem-root)[^>]*>/);
  assert.match(html, /<span[^>]*class="[^"]*md3e-ListItem-expansionIndicator/);
  assert.match(html, /<section[^>]*class="[^"]*md3e-ListItem-expansionPanel/);
  assert.match(html, /<article[^>]*class="[^"]*md3e-ListItem-expansionContent/);
});
