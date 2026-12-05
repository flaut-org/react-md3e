import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { Card, CardActionArea } from '@flaut-travel/react-md3e/card';
import { Surface } from '@flaut-travel/react-md3e/surface';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../tests/browser/css-assets';
import { recordMotion, captureFrames } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import { surfaceTokens } from '../../surface/surface.tokens';
import { cardActionAreaClasses } from '../card-action-area/card-action-area.classes';
import { cardClasses } from '../card.classes';
import { cardTokens } from '../card.tokens';
import type { ElevationLevel } from '../../../styles/elevation';
import type { CardVariant } from '../card.types';

const variants: readonly CardVariant[] = ['filled', 'elevated', 'outlined'];
const cardCss = readCss(new URL('../../../../dist/card.css', import.meta.url));
const fixtureCss = `
  body { margin: 0; padding: 16px; font: 16px/1.5 sans-serif; }
  main { display: grid; gap: 16px; max-inline-size: 420px; }
  .scope {
    color-scheme: light;
    --md-sys-color-surface-container-highest: rgb(231, 226, 237);
    --md-sys-color-surface-container-low: rgb(248, 243, 251);
    --md-sys-color-surface: rgb(255, 249, 255);
    --md-sys-color-on-surface: rgb(31, 27, 34);
    --md-sys-color-outline-variant: rgb(201, 193, 207);
    --md-sys-color-secondary: rgb(91, 80, 110);
    --md-sys-color-shadow: #000;
    --md-sys-shape-corner-medium: 12px;
  }
  .scope-dark {
    color-scheme: dark;
    --md-sys-color-surface-container-highest: rgb(55, 50, 61);
    --md-sys-color-surface-container-low: rgb(32, 28, 37);
    --md-sys-color-surface: rgb(20, 17, 25);
    --md-sys-color-on-surface: rgb(236, 228, 243);
    --md-sys-color-outline-variant: rgb(77, 69, 85);
  }
  .shadow-references { display: none; }
  .card-copy { display: block; padding: 16px; overflow-wrap: anywhere; }
`;

function renderCard(id: string, variant: CardVariant = 'filled', dragged = false, disabled = false) {
  return createElement(
    Card,
    { component: 'article', variant, dragged, slotProps: { root: { 'data-testid': id } } },
    createElement(
      CardActionArea,
      { disabled, slotProps: { root: { 'data-testid': `${id}-action` } } },
      createElement('span', { className: 'card-copy' }, 'Mountain escape — a longer trip description that may wrap.'),
    ),
    createElement('button', { 'type': 'button', 'data-testid': `${id}-independent` }, 'Save independently'),
  );
}

async function mount(page: Page, scheme = 'light', direction = 'ltr') {
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'className': `scope scope-${scheme}`, 'dir': direction, 'data-testid': 'card-scope' },
      createElement('button', { type: 'button', id: 'before-cards' }, 'Before cards'),
      ...variants.flatMap((variant) => [
        renderCard(`rest-${variant}`, variant),
        renderCard(`drag-${variant}`, variant, true),
        renderCard(`disabled-${variant}`, variant, false, true),
      ]),
      createElement(
        Card,
        { slotProps: { root: { 'data-testid': 'native-link' } } },
        createElement(
          CardActionArea,
          { href: '#destination', slotProps: { root: { 'data-testid': 'native-link-action' } } },
          'Read trip guide',
        ),
      ),
      createElement(
        Card,
        { slotProps: { root: { 'data-testid': 'disabled-link' } } },
        createElement(
          CardActionArea,
          { disabled: true, href: '#unavailable', slotProps: { root: { 'data-testid': 'disabled-link-action' } } },
          'Unavailable trip guide',
        ),
      ),
      createElement(
        Card,
        { slotProps: { root: { 'data-testid': 'nested-action' } } },
        createElement(
          'div',
          undefined,
          createElement(
            CardActionArea,
            { slotProps: { root: { 'data-testid': 'nested-action-action' } } },
            'Nested area is not the container action',
          ),
        ),
      ),
      createElement('section', { 'data-testid': 'nested-scope' }, renderCard('nested-scope-card')),
      createElement(Card, { slotProps: { root: { 'data-testid': 'hidden-card', 'hidden': true } } }, 'Hidden'),
      createElement(
        Card,
        { slots: { root: 'section' }, slotProps: { root: { 'data-testid': 'replacement-card' } } },
        'Replacement native root',
      ),
      createElement(
        'div',
        { className: 'shadow-references' },
        ...([0, 1, 2, 3, 4] as const).map((elevation) =>
          createElement(Surface, { key: elevation, elevation, slotProps: { root: { id: `level-${elevation}` } } }),
        ),
      ),
    ),
  );

  await page.setContent(`<style>${fixtureCss}</style><style data-card-library>${cardCss}</style>${html}`);
}

async function shadowAt(page: Page, level: ElevationLevel) {
  return page.locator(`#level-${level}`).evaluate((element) => getComputedStyle(element).boxShadow);
}

async function normalizedShadow(page: Page, value: string) {
  return page.evaluate((shadow) => {
    const sample = document.createElement('div');

    sample.style.boxShadow = shadow;
    document.body.append(sample);

    const result = getComputedStyle(sample).boxShadow;

    sample.remove();

    return result;
  }, value);
}

test('CARD-CSS-01/02/03/04: fresh-built variants preserve default skin, native anatomy and narrow RTL reflow', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 320, height: 900 });

  for (const scheme of ['light', 'dark']) {
    await mount(page, scheme, 'rtl');

    for (const variant of variants) {
      const root = page.getByTestId(`rest-${variant}`);
      const action = page.getByTestId(`rest-${variant}-action`);
      const colors =
        scheme === 'light'
          ? { filled: 'rgb(231, 226, 237)', elevated: 'rgb(248, 243, 251)', outlined: 'rgb(255, 249, 255)' }
          : { filled: 'rgb(55, 50, 61)', elevated: 'rgb(32, 28, 37)', outlined: 'rgb(20, 17, 25)' };

      await expect(root).toHaveClass(new RegExp(cardClasses.root));
      await expect(root).toHaveClass(new RegExp(cardClasses[variant]));
      await expect(root).not.toHaveClass(new RegExp(cardClasses.dragged));
      await expect(action).toHaveClass(new RegExp(cardActionAreaClasses.root));
      await expect(root).toHaveCSS('background-color', colors[variant]);
      await expect(root).toHaveCSS('color', scheme === 'light' ? 'rgb(31, 27, 34)' : 'rgb(236, 228, 243)');
      await expect(root).toHaveCSS('border-radius', '12px');
      await expect(root).toHaveCSS('border-top-width', variant === 'outlined' ? '1px' : '0px');
      await expect(root).toHaveCSS('overflow', 'hidden');
      await expect(root).toHaveCSS('direction', 'rtl');
      await expect(root).toHaveCSS('box-shadow', await shadowAt(page, variant === 'elevated' ? 1 : 0));
      await expect(root).not.toHaveAttribute('role');
      await expect(root).not.toHaveAttribute('tabindex');
      await expect(root).not.toHaveAttribute('style');
      await expect(root.locator(':scope > button')).toHaveCount(2);
      await expect(root.locator(`:scope > .${cardClasses.root}`)).toHaveCount(0);

      const rootBox = (await root.boundingBox())!;
      const copyBox = (await action.locator('.card-copy').boundingBox())!;

      expect(rootBox.width).toBeLessThanOrEqual(288);
      expect(copyBox.height).toBeGreaterThan(48);
      expect(copyBox.x).toBeGreaterThanOrEqual(rootBox.x - 0.5);
      expect(copyBox.x + copyBox.width).toBeLessThanOrEqual(rootBox.x + rootBox.width + 0.5);
      await expect(page.getByTestId(`drag-${variant}`)).toHaveClass(new RegExp(cardClasses.dragged));
      await expect(page.getByTestId(`drag-${variant}`)).toHaveCSS(
        'box-shadow',
        await shadowAt(page, variant === 'elevated' ? 4 : 3),
      );
    }

    await expect(page.getByTestId('hidden-card')).toBeHidden();
    await expect(page.getByTestId('replacement-card')).toHaveClass(new RegExp(cardClasses.root));
    expect(await page.getByTestId('replacement-card').evaluate((element) => element.tagName)).toBe('SECTION');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }

  await page.screenshot({ path: testInfo.outputPath('card-default-dark-rtl.png'), fullPage: true });
});

test('CARD-CSS-05: only direct enabled button/link areas promote hover, while focus and press retain rest', async ({
  page,
}) => {
  await mount(page);

  for (const variant of variants) {
    const root = page.getByTestId(`rest-${variant}`);
    const action = page.getByTestId(`rest-${variant}-action`);
    const rest = await shadowAt(page, variant === 'elevated' ? 1 : 0);

    await action.hover();
    await expect(root).toHaveCSS('box-shadow', await shadowAt(page, variant === 'elevated' ? 2 : 1));
    await page.mouse.down();
    await expect(root).toHaveCSS('box-shadow', rest);
    await page.mouse.up();
    await page.keyboard.press('Tab');
    await action.focus();
    await expect(action).toBeFocused();
    await expect(root).toHaveCSS('box-shadow', rest);

    if (variant === 'outlined') {
      await expect(root).toHaveCSS('border-top-color', 'rgb(31, 27, 34)');
    }

    await page.getByTestId(`rest-${variant}-independent`).hover();
    await expect(root).toHaveCSS('box-shadow', rest);
    await page.getByTestId(`disabled-${variant}-action`).hover();
    await expect(page.getByTestId(`disabled-${variant}`)).toHaveCSS('box-shadow', rest);
  }

  await page.getByTestId('native-link-action').hover();
  await expect(page.getByTestId('native-link')).toHaveCSS('box-shadow', await shadowAt(page, 1));

  for (const id of ['disabled-link', 'nested-action']) {
    await page.getByTestId(`${id}-action`).hover();
    await expect(page.getByTestId(id)).toHaveCSS('box-shadow', await shadowAt(page, 0));
  }
});

test('CARD-CSS-04/06: inherited own tokens style every real state and nested/root overrides remain local', async ({
  page,
}, testInfo) => {
  await mount(page);
  await page.getByTestId('card-scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.disabledContainerColor, '#224466');
    element.style.setProperty(tokens.focusOutlineColor, '#123456');
    element.style.setProperty(tokens.hoverBoxShadow, '0 3px 0 #314151');
    element.style.setProperty(tokens.elevatedHoverBoxShadow, '0 5px 0 #516171');
    element.style.setProperty(tokens.draggedBoxShadow, '0 7px 0 #718191');
    element.style.setProperty(tokens.elevatedDraggedBoxShadow, '0 9px 0 #91a1b1');
  }, cardTokens);

  for (const variant of variants) {
    const root = page.getByTestId(`rest-${variant}`);
    const dragged = page.getByTestId(`drag-${variant}`);

    await page.getByTestId(`rest-${variant}-action`).hover();
    await expect(root).toHaveCSS(
      'box-shadow',
      await normalizedShadow(page, variant === 'elevated' ? '0 5px 0 #516171' : '0 3px 0 #314151'),
    );
    await page.getByTestId(`drag-${variant}-action`).hover();
    await expect(dragged).toHaveCSS(
      'box-shadow',
      await normalizedShadow(page, variant === 'elevated' ? '0 9px 0 #91a1b1' : '0 7px 0 #718191'),
    );
    await expect(page.getByTestId(`disabled-${variant}-action`)).toHaveCSS('background-color', 'rgb(34, 68, 102)');
    await expect(root).not.toHaveAttribute('style');
  }

  await page.keyboard.press('Tab');
  await page.getByTestId('rest-outlined-action').focus();
  await expect(page.getByTestId('rest-outlined')).toHaveCSS('border-top-color', 'rgb(18, 52, 86)');
  await page.getByTestId('nested-scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.hoverBoxShadow, '0 11px 0 #abcdef');
  }, cardTokens);
  await page.getByTestId('nested-scope-card-action').hover();
  await expect(page.getByTestId('nested-scope-card')).toHaveCSS(
    'box-shadow',
    await normalizedShadow(page, '0 11px 0 #abcdef'),
  );
  await page.getByTestId('nested-scope-card').evaluate((element, tokens) => {
    element.style.setProperty(tokens.hoverBoxShadow, '0 13px 0 #fedcba');
  }, cardTokens);
  await expect(page.getByTestId('nested-scope-card')).toHaveCSS(
    'box-shadow',
    await normalizedShadow(page, '0 13px 0 #fedcba'),
  );
  await page.getByTestId('rest-filled-action').hover();
  await expect(page.getByTestId('rest-filled')).toHaveCSS(
    'box-shadow',
    await normalizedShadow(page, '0 3px 0 #314151'),
  );
  await page.screenshot({ path: testInfo.outputPath('card-inherited-state-tokens.png'), fullPage: true });
});

test('CARD-CSS-06: delegated Surface tokens remain effective at resting, focus, hover and dragged levels', async ({
  page,
}) => {
  await mount(page);
  await page.getByTestId('card-scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.containerColor, '#f2ecff');
    element.style.setProperty(tokens.color, '#27134a');
    element.style.setProperty(tokens.borderRadius, '20px');
    element.style.setProperty(tokens.outlineWidth, '2px');
    element.style.setProperty(tokens.outlineColor, '#654321');
    element.style.setProperty(tokens.boxShadow, '0 2px 0 #112233');
  }, surfaceTokens);

  const generalShadow = await normalizedShadow(page, '0 2px 0 #112233');

  for (const variant of variants) {
    const root = page.getByTestId(`rest-${variant}`);

    await expect(root).toHaveCSS('background-color', 'rgb(242, 236, 255)');
    await expect(root).toHaveCSS('color', 'rgb(39, 19, 74)');
    await expect(root).toHaveCSS('border-radius', '20px');
    await expect(root).toHaveCSS('border-top-width', '2px');
    await expect(root).toHaveCSS('box-shadow', generalShadow);
    await page.getByTestId(`rest-${variant}-action`).hover();
    await expect(root).toHaveCSS('box-shadow', generalShadow);
    await expect(page.getByTestId(`drag-${variant}`)).toHaveCSS('box-shadow', generalShadow);
  }

  await page.getByTestId('card-scope').evaluate((element, tokens) => {
    for (const [key, value] of [
      ['elevation0Shadow', '0 1px 0 #112233'],
      ['elevation1Shadow', '0 3px 0 #223344'],
      ['elevation2Shadow', '0 5px 0 #334455'],
      ['elevation3Shadow', '0 7px 0 #445566'],
      ['elevation4Shadow', '0 9px 0 #556677'],
    ] as const) {
      element.style.setProperty(tokens[key], value);
    }
  }, surfaceTokens);

  for (const variant of variants) {
    const root = page.getByTestId(`rest-${variant}`);

    await page.getByTestId(`rest-${variant}-action`).hover();
    await expect(root).toHaveCSS('box-shadow', await shadowAt(page, variant === 'elevated' ? 2 : 1));
    await page.keyboard.press('Tab');
    await page.getByTestId(`rest-${variant}-action`).focus();
    await expect(root).toHaveCSS('box-shadow', await shadowAt(page, variant === 'elevated' ? 1 : 0));
    await expect(page.getByTestId(`drag-${variant}`)).toHaveCSS(
      'box-shadow',
      await shadowAt(page, variant === 'elevated' ? 4 : 3),
    );
  }

  await expect(page.getByTestId('rest-outlined')).toHaveCSS('border-top-color', 'rgb(101, 67, 33)');
});

test('CARD-CSS-07: one ordinary application class overrides state CSS before and after the library layer', async ({
  page,
}) => {
  for (const order of ['before', 'after']) {
    await mount(page);

    const override = await page.addStyleTag({
      content: '.single-card-override { background-color: #123456; border-radius: 7px; box-shadow: none; }',
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    for (const id of ['rest-outlined', 'drag-elevated']) {
      const root = page.getByTestId(id);

      await root.evaluate((element) => element.classList.add('single-card-override'));
      await page.getByTestId(`${id}-action`).hover();
      await expect(root).toHaveCSS('background-color', 'rgb(18, 52, 86)');
      await expect(root).toHaveCSS('border-radius', '7px');
      await expect(root).toHaveCSS('box-shadow', 'none');
      await page.keyboard.press('Tab');
      await page.getByTestId(`${id}-action`).focus();
      await expect(root).toHaveCSS('box-shadow', 'none');
    }
  }
});

test('CARD-CSS-08: normal and reduced shadow state changes keep native root/action geometry coupled', async ({
  page,
}, testInfo) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await mount(page);

    const root = page.getByTestId('rest-filled');
    const action = page.getByTestId('rest-filled-action');

    await action.scrollIntoViewIfNeeded();

    const rootBox = (await root.boundingBox())!;
    const actionBox = (await action.boundingBox())!;
    const recorder = await recordMotion(page, {
      root: '[data-testid="rest-filled"]',
      action: '[data-testid="rest-filled-action"]',
    });

    await action.hover();
    await captureFrames(page, testInfo, `card-${reducedMotion}`, 3, 1);
    await expect(root).toHaveCSS('box-shadow', await shadowAt(page, 1));

    const recording = await recorder.stop(testInfo, `card-${reducedMotion}-motion`);

    expectSpatialConstraints(
      recording,
      [
        { id: 'root-x', kind: 'range', target: 'root', metric: 'x', min: rootBox.x, max: rootBox.x },
        { id: 'root-y', kind: 'range', target: 'root', metric: 'y', min: rootBox.y, max: rootBox.y },
        { id: 'root-width', kind: 'range', target: 'root', metric: 'width', min: rootBox.width, max: rootBox.width },
        {
          id: 'root-height',
          kind: 'range',
          target: 'root',
          metric: 'height',
          min: rootBox.height,
          max: rootBox.height,
        },
        { id: 'action-contained', kind: 'containment', target: 'action', boundary: 'root' },
        {
          id: 'action-root-y',
          kind: 'relative',
          target: 'action',
          other: 'root',
          metric: 'y',
          min: actionBox.y - rootBox.y,
          max: actionBox.y - rootBox.y,
        },
      ],
      { tolerancePx: 0.5, minSamples: 3, maxFrameGapMs: 100 },
    );

    const rootFrames = recording.frames.map((frame) => {
      expect(frame.elements.root).toBeDefined();

      return frame.elements.root!;
    });

    if (reducedMotion === 'no-preference') {
      expect(rootFrames.filter((frame) => frame.animations > 0).length).toBeGreaterThanOrEqual(2);
    } else {
      await expect(root).toHaveCSS('transition-duration', '0s');
      expect(rootFrames.every((frame) => frame.animations === 0)).toBe(true);
    }
  }
});

test('CARD-CSS-03/04/08: forced colors defeat dragged/custom shadows and retain system boundaries', async ({
  page,
}, testInfo) => {
  await mount(page, 'dark');
  await page.getByTestId('card-scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.draggedBoxShadow, '0 9px 0 red');
    element.style.setProperty(tokens.elevatedDraggedBoxShadow, '0 11px 0 blue');
    element.style.setProperty(tokens.focusOutlineColor, 'yellow');
  }, cardTokens);
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });

  for (const variant of variants) {
    const root = page.getByTestId(`drag-${variant}`);

    await page.getByTestId(`drag-${variant}-action`).hover();
    await expect(root).toHaveCSS('box-shadow', 'none');
    await expect(root).toHaveCSS('border-top-width', '1px');
    await expect(root).toHaveCSS('transition-duration', '0s');
    await expect(root).toBeVisible();
  }

  await page.keyboard.press('Tab');
  await page.getByTestId('drag-outlined-action').focus();
  await expect(page.getByTestId('drag-outlined')).toHaveCSS('box-shadow', 'none');
  await expect(page.getByTestId('drag-outlined-action')).toHaveCSS('outline-width', '3px');
  await page.screenshot({ path: testInfo.outputPath('card-forced-colors-dragged.png'), fullPage: true });
});
