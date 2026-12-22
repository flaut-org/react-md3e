import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IconButton, List, ListItem } from '@flaut-travel/react-md3e';

const render = (props) => renderToStaticMarkup(createElement(List, null, createElement(ListItem, props)));

function renderActionLink({ action, ...props }) {
  let link;

  render({
    primary: 'Visit trip',
    action: { href: '/journeys', ...action },
    slots: {
      action(nativeProps) {
        link = nativeProps;

        return createElement('a', nativeProps);
      },
    },
    ...props,
  });

  return link;
}

test('action rows render list, listitem and native action semantics without selection', () => {
  const button = render({
    primary: 'Open trip',
    action: { onClick() {} },
    slotProps: {
      root: {},
    },
  });
  const link = render({
    primary: 'Visit trip',
    action: { href: '/journeys', target: '_blank', rel: 'noopener' },
    slotProps: {
      root: {},
    },
  });

  assert.match(button, /<ul[^>]*data-md3-list=""/);
  assert.match(button, /<li[^>]*data-md3-list-item=""/);
  assert.match(button, /<button[^>]*type="button"/);
  assert.doesNotMatch(button, /aria-selected|aria-pressed|role="option"|role="listbox"/);
  assert.match(link, /<a[^>]*href="\/journeys"[^>]*target="_blank"[^>]*rel="noopener"/);
});
test('multi-action SSR places independently named native actions in sibling areas', () => {
  const html = render({
    primary: 'Journey details',
    action: { href: '/journey' },
    trailingAction: createElement(
      IconButton,
      {
        slotProps: {
          root: {
            'aria-label': 'Save journey',
          },
        },
      },
      'star',
    ),
    slotProps: {
      root: {},
    },
  });

  assert.match(html, /<\/a><span[^>]*data-action-position="end"[^>]*><button/);
  assert.doesNotMatch(html, /aria-hidden="true"[^>]*><button/);
  assert.doesNotMatch(html, /<a\b[^>]*>(?:(?!<\/a>).)*<button/);
});
test('disabled actions keep their announced role and cannot retain a navigation destination', () => {
  const button = render({
    primary: 'Disabled',
    action: {},
    disabled: true,
    slotProps: {
      root: {},
    },
  });
  const link = render({
    primary: 'Disabled',
    action: { href: '/disabled' },
    disabled: true,
    slotProps: {
      root: {},
    },
  });

  assert.match(button, /<button[^>]*disabled=""/);
  assert.match(link, /role="link" aria-disabled="true" tabindex="-1"/);
  assert.doesNotMatch(link, /href=/);
});
test('link actions forward primary and auxiliary clicks to both handlers unless disabled', () => {
  for (const disabled of [false, true]) {
    const calls = [];
    const link = renderActionLink({
      disabled,
      action: { onClick: () => calls.push('click'), onAuxClick: () => calls.push('auxclick') },
      slotProps: {
        action: { onClick: () => calls.push('slot click'), onAuxClick: () => calls.push('slot auxclick') },
      },
    });
    const click = new Event('click', { cancelable: true });
    const auxiliary = new Event('auxclick', { cancelable: true });

    link.onClick(click);
    link.onAuxClick(auxiliary);
    assert.equal(click.defaultPrevented, disabled);
    assert.equal(auxiliary.defaultPrevented, disabled);
    assert.deepEqual(calls, disabled ? [] : ['slot click', 'click', 'slot auxclick', 'auxclick']);
  }
});
test('link actions synthesize a click only on uncanceled Space release', (t) => {
  for (const disabled of [false, true]) {
    const link = renderActionLink({
      disabled,
      slotProps: {
        action: {
          onKeyUp(event) {
            if (event.shiftKey) {
              event.preventDefault();
            }
          },
        },
      },
    });
    const target = new EventTarget();

    target.click = t.mock.fn();
    target.addEventListener('keydown', link.onKeyDown);
    target.addEventListener('keyup', link.onKeyUp);

    const send = (type, key, shiftKey = false) => {
      const event = Object.assign(new Event(type, { cancelable: true }), { key, shiftKey });

      target.dispatchEvent(event);

      return event;
    };

    assert.equal(send('keydown', 'Enter').defaultPrevented, false);
    assert.equal(send('keyup', 'Enter').defaultPrevented, false);
    send('keydown', ' ', true);
    assert.equal(send('keyup', ' ', true).defaultPrevented, true);
    assert.equal(send('keydown', ' ').defaultPrevented, !disabled);
    assert.equal(target.click.mock.callCount(), 0);
    assert.equal(send('keyup', ' ').defaultPrevented, !disabled);
    assert.equal(target.click.mock.callCount(), disabled ? 0 : 1);
  }
});
test('expansion has deterministic server IDs, controlled precedence and hidden kept content', () => {
  const content = createElement('button', { type: 'button' }, 'Nested action');
  const closed = render({
    primary: 'Folder',
    expansion: { content, keepMounted: true },
    slotProps: {
      root: {
        id: 'folder',
      },
    },
  });
  const open = render({
    primary: 'Folder',
    expansion: { content, defaultOpen: true },
    slotProps: {
      root: {
        id: 'folder',
      },
    },
  });
  const controlled = render({
    primary: 'Folder',
    expansion: { content, open: false, defaultOpen: true },
    slotProps: {
      root: {
        id: 'folder',
      },
    },
  });

  assert.match(closed, /id="folder-trigger"/);
  assert.match(closed, /aria-expanded="false"/);
  assert.match(closed, /aria-controls="folder-panel"/);
  assert.match(closed, /inert="" aria-hidden="true"/);
  assert.match(closed, /Nested action/);
  assert.match(open, /aria-expanded="true"/);
  assert.match(open, /Nested action/);
  assert.doesNotMatch(controlled, /Nested action/);

  const panelId = /aria-controls="([^"]+)"/.exec(open)?.[1];

  assert.ok(panelId);
  assert.ok(open.includes(`id="${panelId}"`));
});
test('selection lists reject action and expansion rows at runtime', () => {
  for (const props of [{ action: {} }, { expansion: { content: 'Nested content' } }]) {
    assert.throws(
      () =>
        renderToStaticMarkup(
          createElement(
            List,
            {
              selectionMode: 'single',
              slotProps: {
                root: {
                  'aria-label': 'Options',
                },
              },
            },
            createElement(ListItem, { primary: 'Invalid', ...props }),
          ),
        ),
      /require a List without selection/,
    );
  }
});
