import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppBar, appBarClasses, appBarTokens } from '@flaut-travel/react-md3e/app-bar';

const render = (props, children) => renderToStaticMarkup(createElement(AppBar, props, children));
const classList = (html, tag) => html.match(new RegExp(`<${tag} class="([^"]+)"`))[1].split(/\s+/);
const hasClass = (html, value) => new RegExp(`class="[^"]*\\b${value}\\b`).test(html);

test('ABC-01/ABC-07 semantic classes stay on actual native replacement slots alongside consumer classes', () => {
  const html = render({
    title: 'Collection',
    subtitle: 'Saved items',
    slots: { title: 'h1', subtitle: 'p', navigationIcon: 'aside', actions: 'section' },
    slotProps: {
      root: { 'className': 'consumer-root', 'id': 'application-header', 'aria-label': 'Application' },
      title: { className: 'consumer-title', id: 'collection-title' },
      subtitle: { className: 'consumer-subtitle' },
      navigationIcon: { className: 'consumer-navigation' },
      actions: { className: 'consumer-actions' },
    },
  });

  for (const [tag, key, consumer] of [
    ['header', 'root', 'consumer-root'],
    ['h1', 'title', 'consumer-title'],
    ['p', 'subtitle', 'consumer-subtitle'],
    ['aside', 'navigationIcon', 'consumer-navigation'],
    ['section', 'actions', 'consumer-actions'],
  ]) {
    assert.ok(classList(html, tag).includes(appBarClasses[key]));
    assert.ok(classList(html, tag).includes(consumer));
  }

  assert.match(html, /<header[^>]+id="application-header" aria-label="Application"/);
  assert.match(html, /<h1[^>]+id="collection-title" data-md3-app-bar-title="">Collection<\/h1>/);
  assert.equal((html.match(/Collection/g) ?? []).length, 1);
  assert.equal((html.match(/<div /g) ?? []).length, 4);
  assert.match(html, new RegExp(`^<div class="[^"]*${appBarClasses.scrollFrame}`));
});

test('ABC-01/ABC-02 styling-only parts and finite state classes match every render branch', () => {
  const variants = [
    ['small', 'small'],
    ['search', 'searchVariant'],
    ['mediumFlexible', 'mediumFlexible'],
    ['largeFlexible', 'largeFlexible'],
  ];
  const positions = [
    ['fixed', 'positionFixed'],
    ['absolute', 'positionAbsolute'],
    ['sticky', 'positionSticky'],
    ['static', 'positionStatic'],
    ['relative', 'positionRelative'],
  ];
  const behaviors = [
    ['none', 'scrollNone'],
    ['pinned', 'scrollPinned'],
    ['enterAlways', 'scrollEnterAlways'],
    ['exitUntilCollapsed', 'scrollExitUntilCollapsed'],
  ];

  for (const [variant, variantKey] of variants) {
    for (const [position, positionKey] of positions) {
      for (const [scrollBehavior, scrollKey] of behaviors) {
        const html = render({ variant, position, scrollBehavior, title: 'Collection', subtitle: 'Saved' });
        const root = classList(html, 'header');
        const frame = classList(html, 'div');

        assert.deepEqual(
          root.filter((name) => variants.some(([, key]) => appBarClasses[key] === name)),
          [appBarClasses[variantKey]],
        );
        assert.ok(root.includes(appBarClasses[positionKey]));
        assert.ok(root.includes(appBarClasses[scrollKey]));
        assert.ok(root.includes(appBarClasses.titleAlignStart));
        assert.ok(frame.includes(appBarClasses[positionKey]));
        assert.ok(frame.includes(appBarClasses[scrollKey]));
        assert.equal(root.includes(appBarClasses.hasSubtitle), variant !== 'search');

        for (const key of ['content', 'row', variant === 'search' ? 'search' : 'label']) {
          assert.match(html, new RegExp(`class="[^"]*\\b${appBarClasses[key]}\\b`));
        }

        assert.equal(hasClass(html, appBarClasses.title), variant !== 'search');
        assert.equal(hasClass(html, appBarClasses.subtitle), variant !== 'search');
      }
    }
  }

  const centered = render({ title: 'Collection', titleAlign: 'center' });

  assert.ok(classList(centered, 'header').includes(appBarClasses.titleAlignCenter));
  assert.ok(!classList(centered, 'header').includes(appBarClasses.titleAlignStart));

  const custom = render({ title: 'Ignored', subtitle: 'Ignored' }, createElement('strong', null, 'Custom content'));

  assert.ok(!classList(custom, 'header').includes(appBarClasses.hasSubtitle));
  assert.ok(!custom.includes(appBarClasses.subtitle));
  assert.ok(!custom.includes('Ignored'));
});

test('ABC-08 component token styles remain on the native root without descendant public defaults', () => {
  const html = render({
    title: 'Collection',
    subtitle: 'Saved',
    variant: 'largeFlexible',
    slotProps: {
      root: {
        style: {
          [appBarTokens.containerColor]: 'rebeccapurple',
          [appBarTokens.titleFontSize]: '2rem',
          [appBarTokens.subtitleLineHeight]: '1.25rem',
        },
      },
    },
  });

  assert.equal(appBarClasses.root, 'md3e-AppBar-root');
  assert.equal(appBarTokens.titleFontSize, '--md-comp-app-bar-title-font-size');
  assert.match(
    html,
    /<header[^>]+style="--md-comp-app-bar-container-color:rebeccapurple;--md-comp-app-bar-title-font-size:2rem;--md-comp-app-bar-subtitle-line-height:1.25rem"/,
  );
  assert.equal((html.match(/style=/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-app-bar-title-font-size/g) ?? []).length, 1);
  assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|<style/);
});
