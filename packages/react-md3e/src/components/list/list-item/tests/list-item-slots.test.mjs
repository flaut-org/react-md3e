import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { List, ListItem } from '@flaut-travel/react-md3e/list';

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
