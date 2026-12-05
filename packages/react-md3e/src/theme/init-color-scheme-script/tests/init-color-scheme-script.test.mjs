import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { InitColorSchemeScript } from '@flaut-travel/react-md3e/init-color-scheme-script';
import { InitColorSchemeScript as RootScript } from '@flaut-travel/react-md3e';

function run(props, saved, storageFailure = false) {
  const attributes = {};
  const style = { padding: '7px' };
  const keys = [];

  const { __html: script } = InitColorSchemeScript(props).props.dangerouslySetInnerHTML;

  runInNewContext(script, {
    document: {
      documentElement: {
        style,
        setAttribute: (name, value) => {
          attributes[name] = value;
        },
      },
    },
    get localStorage() {
      if (storageFailure) {
        throw new Error('Storage denied');
      }

      return {
        getItem: (key) => {
          keys.push(key);

          return saved;
        },
      };
    },
  });

  return { attributes, style, keys };
}

test('TPI-001/002 bootstrap restores only valid preferences and preserves unrelated document styles', () => {
  assert.equal(InitColorSchemeScript, RootScript);

  for (const mode of ['light', 'dark', 'system']) {
    const result = run({}, mode);

    assert.deepEqual(result.attributes, { 'data-color-scheme': mode });
    assert.equal(result.style.colorScheme, mode === 'system' ? 'light dark' : mode);
    assert.equal(result.style.padding, '7px');
    assert.deepEqual(result.keys, ['md3e-mode']);
  }

  for (const saved of [null, '', 'inherit', 'LIGHT', 'unknown', '</script>']) {
    assert.equal(run({}, saved).attributes['data-color-scheme'], 'system');
    assert.equal(run({ defaultMode: 'dark' }, saved).style.colorScheme, 'dark');
  }

  assert.equal(run({ defaultMode: 'light' }, null, true).style.colorScheme, 'light');
  assert.equal(run({}, null, true).style.colorScheme, 'light dark');
});

test('TPI-006 custom storage keys are serialized as data, and nonce is forwarded to a single script', () => {
  const storageKey = '</script><script>throw new Error("injected")</script>&\u2028\u2029';
  const result = run({ storageKey }, 'dark');
  const html = renderToStaticMarkup(createElement(InitColorSchemeScript, { storageKey, nonce: 'response-nonce' }));

  assert.deepEqual(result.keys, [storageKey]);
  assert.equal(result.style.colorScheme, 'dark');
  assert.equal((html.match(/<script\b/g) ?? []).length, 1);
  assert.equal((html.match(/<\/script>/g) ?? []).length, 1);
  assert.match(html, /nonce="response-nonce"/);
  assert.match(html, /data-md3-color-scheme-init=""/);
  assert.doesNotMatch(html, /<script>throw|\u2028|\u2029/);
  assert.match(html, /\\u003c\/script\\u003e/);
});

test('invalid bootstrap configuration is rejected on the server, before rendering executable content', () => {
  assert.throws(() => InitColorSchemeScript({ defaultMode: 'inherit' }), /defaultMode/);
  assert.throws(() => InitColorSchemeScript({ storageKey: null }), /storageKey/);
  assert.equal(run({ storageKey: '' }, 'light').keys[0], '');
});
