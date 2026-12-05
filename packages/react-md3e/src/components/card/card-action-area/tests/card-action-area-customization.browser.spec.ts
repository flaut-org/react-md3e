import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { Card, CardActionArea, CardMedia } from '@flaut-travel/react-md3e/card';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { cardTokens } from '../../card.tokens';
import { cardMediaClasses } from '../../card-media/card-media.classes';
import type { CardVariant } from '../../card.types';
import { cardActionAreaClasses } from '../card-action-area.classes';
import { cardActionAreaTokens } from '../card-action-area.tokens';
import type { CardActionAreaProps } from '../card-action-area.types';

// These regressions intentionally read the integrated build, not a handcrafted CSS substitute.
// The parent runs them after the batch build and CardMedia's stable native mount are complete.
const cardCss = readCss(new URL('../../../../../dist/card.css', import.meta.url));
const variants: readonly CardVariant[] = ['filled', 'elevated', 'outlined'];
const fixtureCss = `
  body { margin: 0; padding: 16px; font: 16px/1.5 sans-serif; }
  main { display: grid; gap: 16px; max-inline-size: 360px; }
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
    --md-sys-color-secondary: rgb(204, 190, 222);
  }
  .copy { display: block; padding: 16px; overflow-wrap: anywhere; }
`;

function action(id: string, variant: CardVariant = 'filled', disabled = false, href?: string) {
  const slotProps = { root: { 'data-testid': id }, ripple: { 'data-testid': `${id}-ripple` } };
  const areaProps: CardActionAreaProps =
    href === undefined
      ? { disabled, disableRipple: true, slotProps }
      : { disabled, disableRipple: true, href, slotProps };

  return createElement(
    Card,
    { variant, slotProps: { root: { 'data-testid': `${id}-card` } } },
    createElement(
      CardActionArea,
      areaProps,
      createElement(CardMedia, {
        alt: '',
        src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="20"/%3E',
        slotProps: { root: { 'data-testid': `${id}-media`, 'style': { blockSize: 20 } } },
      }),
      createElement('span', { className: 'copy' }, 'Mountain escape — a longer trip description that may wrap.'),
    ),
    createElement('button', { 'type': 'button', 'data-testid': `${id}-sibling` }, 'Save independently'),
  );
}

async function mount(page: Page, scheme = 'light', direction = 'ltr') {
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'className': `scope scope-${scheme}`, 'dir': direction, 'data-testid': 'scope' },
      createElement('button', { type: 'button' }, 'Before actions'),
      action('button'),
      action('link', 'outlined', false, '#destination'),
      ...variants.map((variant) => action(`disabled-${variant}`, variant, true)),
      action('disabled-link', 'elevated', true, '#unavailable'),
      createElement('section', { 'data-testid': 'nested-scope' }, action('nested')),
      createElement('div', { id: 'destination' }, 'Destination'),
    ),
  );

  await page.setContent(
    `<style>@layer reset, md3e, app;</style><style>${fixtureCss}</style><style data-library>${cardCss}</style>${html}`,
  );
}

async function beforeStyle(page: Page, id: string, property: 'opacity' | 'backgroundColor' | 'transitionDuration') {
  return page.getByTestId(id).evaluate((element, key) => getComputedStyle(element, '::before')[key], property);
}

test('CAA-CSS-01/02: fresh native slots preserve default dimensions, corners and narrow RTL content growth', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 320, height: 900 });

  for (const scheme of ['light', 'dark']) {
    await mount(page, scheme, 'rtl');

    for (const id of ['button', 'link']) {
      const root = page.getByTestId(id);
      const ripple = page.getByTestId(`${id}-ripple`);

      await expect(root).toHaveClass(new RegExp(cardActionAreaClasses.root));
      await expect(ripple).toHaveClass(new RegExp(cardActionAreaClasses.ripple));
      await expect(root).toHaveJSProperty('tagName', id === 'button' ? 'BUTTON' : 'A');
      await expect(root).toHaveCSS('min-block-size', '48px');
      await expect(root).toHaveCSS('border-radius', '12px');
      await expect(root).toHaveCSS('direction', 'rtl');
      await expect(root).not.toHaveAttribute('style');
      await expect(ripple).toHaveAttribute('aria-hidden', 'true');
      await expect(ripple).not.toHaveAttribute('tabindex');
      expect(await beforeStyle(page, id, 'opacity')).toBe('0');

      const cardBox = (await page.getByTestId(`${id}-card`).boundingBox())!;
      const rootBox = (await root.boundingBox())!;
      const copyBox = (await root.locator('.copy').boundingBox())!;

      expect(rootBox.width).toBeLessThanOrEqual(cardBox.width + 0.5);
      expect(rootBox.x).toBeGreaterThanOrEqual(cardBox.x - 0.5);
      expect(rootBox.x + rootBox.width).toBeLessThanOrEqual(cardBox.x + cardBox.width + 0.5);
      expect(rootBox.height).toBeGreaterThanOrEqual(48);
      expect(rootBox.height).toBeGreaterThanOrEqual(copyBox.height);
      expect(copyBox.y + copyBox.height).toBeLessThanOrEqual(rootBox.y + rootBox.height + 0.5);
      await expect(root.locator('button, a, input')).toHaveCount(0);
    }

    await expect(page.getByTestId('button')).toHaveAttribute('type', 'button');
    await expect(page.getByTestId('link')).toHaveAttribute('href', '#destination');
    await expect(page.getByTestId('link')).not.toHaveAttribute('role', 'button');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.screenshot({ path: info.outputPath(`card-action-area-${scheme}-rtl.png`), fullPage: true });
  }
});

test('CAA-CSS-04/07: ancestor, nested and root tokens drive real hover, focus and pressed state layers', async ({
  page,
}) => {
  await mount(page);
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.minHeight, '96px');
    element.style.setProperty(tokens.stateLayerColor, '#123456');
    element.style.setProperty(tokens.hoverStateLayerOpacity, '0.22');
    element.style.setProperty(tokens.focusStateLayerOpacity, '0.33');
    element.style.setProperty(tokens.pressedStateLayerOpacity, '0.44');
    element.style.setProperty(tokens.focusOutlineColor, '#654321');
    element.style.setProperty(tokens.focusOutlineWidth, '5px');
  }, cardActionAreaTokens);

  for (const id of ['button', 'link']) {
    const root = page.getByTestId(id);

    await root.hover();
    await expect(root).toHaveCSS('min-block-size', '96px');
    await expect.poll(() => beforeStyle(page, id, 'backgroundColor')).toBe('rgb(18, 52, 86)');
    await expect.poll(() => beforeStyle(page, id, 'opacity')).toBe('0.22');
    await page.keyboard.press('Tab');
    await root.focus();
    await expect(root).toHaveCSS('outline-color', 'rgb(101, 67, 33)');
    await expect(root).toHaveCSS('outline-width', '5px');
    await expect(root).toHaveCSS('outline-offset', '-5px');
    await expect.poll(() => beforeStyle(page, id, 'opacity')).toBe('0.33');
    await expect(root).not.toHaveAttribute('style');
  }

  await page.getByTestId('button').hover();
  await page.mouse.down();
  await expect.poll(() => beforeStyle(page, 'button', 'opacity')).toBe('0.44');
  await page.mouse.up();
  await page.getByTestId('nested-scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.minHeight, '112px');
    element.style.setProperty(tokens.stateLayerColor, '#987654');
    element.style.setProperty(tokens.hoverStateLayerOpacity, '0.55');
  }, cardActionAreaTokens);
  await page.getByTestId('nested').hover();
  await expect(page.getByTestId('nested')).toHaveCSS('min-block-size', '112px');
  await expect.poll(() => beforeStyle(page, 'nested', 'backgroundColor')).toBe('rgb(152, 118, 84)');
  await expect.poll(() => beforeStyle(page, 'nested', 'opacity')).toBe('0.55');
  await page.getByTestId('nested').evaluate((element, tokens) => {
    element.style.setProperty(tokens.minHeight, '120px');
    element.style.setProperty(tokens.focusOutlineWidth, '7px');
  }, cardActionAreaTokens);
  await page.keyboard.press('Tab');
  await page.getByTestId('nested').focus();
  await expect(page.getByTestId('nested')).toHaveCSS('min-block-size', '120px');
  await expect(page.getByTestId('nested')).toHaveCSS('outline-width', '7px');
  await expect(page.getByTestId('nested')).toHaveCSS('outline-offset', '-7px');
  await expect(page.getByTestId('button')).toHaveCSS('min-block-size', '96px');
});

test('CAA-CSS-05/07: disabled native branches preserve Card fill inheritance, action precedence and media opacity', async ({
  page,
}) => {
  await mount(page);

  for (const variant of variants) {
    const root = page.getByTestId(`disabled-${variant}`);

    await expect(root).toBeDisabled();
    await expect(root).toHaveCSS(
      'background-color',
      variant === 'filled' ? 'rgb(231, 226, 237)' : 'rgb(255, 249, 255)',
    );
    await expect(root.locator(`.${cardMediaClasses.root}`)).toHaveCSS('opacity', '0.38');
  }

  await page.getByTestId('scope').evaluate(
    (element, tokens) => {
      element.style.setProperty(tokens.card.disabledContainerColor, '#445566');
      element.style.setProperty(tokens.action.disabledColor, '#778899');
      element.style.setProperty(tokens.action.disabledMediaOpacity, '0.6');
      element.style.setProperty(tokens.action.hoverStateLayerOpacity, '0.9');
      element.style.setProperty(tokens.action.pressedStateLayerOpacity, '0.9');
    },
    { card: cardTokens, action: cardActionAreaTokens },
  );

  for (const id of [...variants.map((variant) => `disabled-${variant}`), 'disabled-link']) {
    const root = page.getByTestId(id);

    await root.hover();
    await expect(root).toHaveCSS('background-color', 'rgb(68, 85, 102)');
    await expect(root).toHaveCSS('color', 'rgb(119, 136, 153)');
    await expect(page.getByTestId(`${id}-media`)).toHaveCSS('opacity', '0.6');
    await expect.poll(() => beforeStyle(page, id, 'opacity')).toBe('0');
    await expect(page.getByTestId(`${id}-sibling`)).toBeEnabled();
    await expect(page.getByTestId(`${id}-sibling`)).toHaveCSS('opacity', '1');
  }

  await page.getByTestId('scope').evaluate((element, token) => {
    element.style.setProperty(token, '#223344');
  }, cardActionAreaTokens.disabledContainerColor);

  for (const id of ['disabled-filled', 'disabled-elevated', 'disabled-outlined', 'disabled-link']) {
    await expect(page.getByTestId(id)).toHaveCSS('background-color', 'rgb(34, 51, 68)');
  }

  await expect(page.getByTestId('disabled-link')).not.toHaveAttribute('href');
  await expect(page.getByTestId('disabled-link')).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId('disabled-link')).toHaveAttribute('tabindex', '-1');
  await expect(page.getByTestId('button-media')).toHaveCSS('opacity', '1');
});

test('CAA-CSS-08: one app or ordinary class wins before and after library CSS in native states and ripple', async ({
  page,
}) => {
  for (const layer of ['app', 'ordinary']) {
    for (const position of ['before', 'after']) {
      await mount(page);

      const declarations = `
        .action-override { min-block-size: 144px; color: #123456; background: #ddeeff; outline: 2px solid #345678; }
        .action-override::before { background-color: #abcdef; opacity: 0.27; }
        .feedback-override { border-radius: 3px; }
      `;
      const style = await page.addStyleTag({
        content: layer === 'app' ? `@layer app { ${declarations} }` : declarations,
      });

      await style.evaluate((element, placement) => {
        const library = document.querySelector('style[data-library]')!;

        if (placement === 'before') {
          library.before(element);
        } else {
          library.after(element);
        }
      }, position);

      for (const id of ['button', 'link', 'disabled-filled', 'disabled-link']) {
        const root = page.getByTestId(id);

        await root.evaluate((element) => element.classList.add('action-override'));
        await page.getByTestId(`${id}-ripple`).evaluate((element) => element.classList.add('feedback-override'));
        await root.hover();
        await expect(root).toHaveCSS('min-block-size', '144px');
        await expect(root).toHaveCSS('color', 'rgb(18, 52, 86)');
        await expect(root).toHaveCSS('background-color', 'rgb(221, 238, 255)');
        await expect.poll(() => beforeStyle(page, id, 'opacity')).toBe('0.27');
        await expect.poll(() => beforeStyle(page, id, 'backgroundColor')).toBe('rgb(171, 205, 239)');
        await expect(page.getByTestId(`${id}-ripple`)).toHaveCSS('border-radius', '3px');

        if (!id.startsWith('disabled')) {
          await page.keyboard.press('Tab');
          await root.focus();
          await expect(root).toHaveCSS('outline-width', '2px');
          await expect(root).toHaveCSS('outline-color', 'rgb(52, 86, 120)');
        }
      }
    }
  }
});

test('CAA-CSS-05/06/09: inherited customization keeps hydrated keyboard, independent actions, form and refs intact', async ({
  page,
}) => {
  await page.goto('/surfaces');
  await page.locator('body').evaluate((element, tokens) => {
    element.style.setProperty(tokens.focusOutlineWidth, '4px');
    element.style.setProperty(tokens.focusOutlineColor, '#123456');
  }, cardActionAreaTokens);

  const primary = page.getByRole('button', { name: /^Mountain escape/ });
  const link = page.getByRole('link', { name: 'Read mountain guide', exact: true });
  const count = page.getByTestId('surface-action-count');

  await expect(primary).toHaveClass(new RegExp(cardActionAreaClasses.root));
  await expect(primary.locator(`.${cardActionAreaClasses.ripple}`)).toHaveCount(1);
  await expect(link).toHaveClass(new RegExp(cardActionAreaClasses.root));
  await expect(link.locator(`.${cardActionAreaClasses.ripple}`)).toHaveCount(1);
  await primary.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await expect(count).toHaveText('Opened: 2; Saved: 0; Submitted: 0');
  await expect(primary).toHaveCSS('outline-width', '4px');
  await expect(primary).toHaveCSS('outline-offset', '-4px');
  await page.getByRole('button', { name: 'Save trip', exact: true }).click();
  await page.getByRole('button', { name: 'Submit booking', exact: true }).click();
  await expect(count).toHaveText('Opened: 2; Saved: 1; Submitted: 1');
  await page.getByRole('button', { name: 'Check surface refs', exact: true }).click();
  await expect(primary).toHaveAttribute('data-ref-checked', 'true');
  await expect(link).toHaveAttribute('data-ref-checked', 'true');
  await link.focus();
  await page.keyboard.press('Space');
  await expect(page).not.toHaveURL(/#booking-details$/);
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#booking-details$/);

  const disabled = page.getByRole('link', { name: 'Unavailable guide', exact: true });

  await disabled.evaluate((element) => (element as HTMLAnchorElement).click());
  await expect(disabled).not.toHaveAttribute('href');
  await expect(count).toHaveText('Opened: 2; Saved: 1; Submitted: 1');
});

test('CAA-CSS-03/04/08: reduced motion and forced colors retain stable geometry and visible native feedback', async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await mount(page, 'dark', 'rtl');

  const root = page.getByTestId('button');
  const before = (await root.boundingBox())!;

  await root.hover();
  await expect.poll(() => beforeStyle(page, 'button', 'transitionDuration')).toBe('0s');
  await expect(page.getByTestId('button-ripple')).toHaveCSS('display', 'none');
  await page.keyboard.press('Tab');
  await root.focus();
  await expect(root).toHaveCSS('outline-width', '3px');

  const after = (await root.boundingBox())!;

  for (const key of ['x', 'y', 'width', 'height'] as const) {
    expect(Math.abs(before[key] - after[key])).toBeLessThanOrEqual(0.5);
  }

  await page.emulateMedia({ forcedColors: 'active' });
  await expect(root).toHaveCSS('outline-style', 'solid');
  await expect(root).toHaveCSS('outline-width', '3px');
  await expect(root).not.toHaveCSS('outline-color', 'rgba(0, 0, 0, 0)');
  await expect(page.getByTestId('disabled-filled')).not.toHaveCSS('color', 'rgba(0, 0, 0, 0)');
  await expect(page.getByTestId('button-ripple')).toHaveCSS('display', 'none');
  await page.screenshot({ path: info.outputPath('card-action-area-forced-colors-reduced.png'), fullPage: true });
});
