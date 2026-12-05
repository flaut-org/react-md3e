import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { CardActionArea, CardMedia } from '@flaut-travel/react-md3e/card';
import type { ComponentPropsWithRef } from 'react';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { cardActionAreaTokens } from '../../card-action-area/card-action-area.tokens';
import { cardMediaClasses } from '../card-media.classes';
import { cardMediaTokens } from '../card-media.tokens';

// Deliberately consume the integrated, freshly built package/CSS. Source SSR class stubs cannot
// establish token consumption, cascade order, geometry, native image loading or disabled dimming.
const cardCss = readCss(new URL('../../../../../dist/card.css', import.meta.url));
const source =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="640" height="320"%3E%3Cpath fill="%23123456" d="M0 0h640v320H0z"/%3E%3Cpath fill="%23abcdef" d="M0 0h320v320H0z"/%3E%3C/svg%3E';
const fixtureCss = `
  body { margin: 0; padding: 16px; }
  main { display: grid; gap: 16px; }
  .frame { inline-size: 320px; max-inline-size: 100%; }
`;

function ImageRoot(props: ComponentPropsWithRef<'img'>) {
  return createElement('img', { ...props, 'data-forwarded-image': '' });
}

function image(id: string, forwarding = false) {
  return createElement(CardMedia, {
    alt: id === 'decorative' ? '' : 'An alpine lake',
    src: source,
    ...(forwarding ? { slots: { root: ImageRoot } } : {}),
    slotProps: { root: { 'data-testid': id, 'decoding': 'async', 'className': 'consumer-image' } },
  });
}

async function mount(page: Page, direction: 'ltr' | 'rtl' = 'ltr') {
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'dir': direction, 'data-testid': 'scope' },
      createElement('section', { 'className': 'frame', 'data-testid': 'default-frame' }, image('default')),
      createElement('section', { 'className': 'frame', 'data-testid': 'nested-frame' }, image('forwarded', true)),
      createElement('section', { className: 'frame' }, image('decorative')),
      createElement(
        'section',
        { className: 'frame' },
        createElement(CardActionArea, { disabled: true, disableRipple: true }, image('disabled-button', true)),
      ),
      createElement(
        'section',
        { className: 'frame' },
        createElement(
          CardActionArea,
          { href: '#unavailable', disabled: true, disableRipple: true, slotProps: { root: { 'data-testid': 'link' } } },
          image('disabled-link'),
        ),
      ),
    ),
  );

  await page.setContent(
    `<style>@layer reset, md3e, app;</style><style>${fixtureCss}</style><style data-library>${cardCss}</style>${html}`,
  );
  await expect(page.getByTestId('default')).toHaveJSProperty('complete', true);
  await expect(page.getByTestId('default')).toHaveJSProperty('naturalWidth', 640);
}

test('CM-CSS-01/02/06/08: default native and forwarding images keep block/cover geometry in narrow RTL and reduced motion', async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const width of [360, 240]) {
    await page.setViewportSize({ width, height: 1200 });
    await mount(page, 'rtl');

    for (const [id, frameId] of [
      ['default', 'default-frame'],
      ['forwarded', 'nested-frame'],
    ]) {
      const root = page.getByTestId(id!);
      const parent = page.getByTestId(frameId!);
      const rootBox = (await root.boundingBox())!;
      const parentBox = (await parent.boundingBox())!;

      await expect(root).toHaveClass(new RegExp(cardMediaClasses.root));
      await expect(root).toHaveClass(/consumer-image/);
      await expect(root).toHaveAttribute('data-md3-card-media', '');
      await expect(root).toHaveAttribute('alt', 'An alpine lake');
      await expect(root).toHaveAttribute('decoding', 'async');
      await expect(root).toHaveCSS('display', 'block');
      await expect(root).toHaveCSS('max-inline-size', '100%');
      await expect(root).toHaveCSS('object-fit', 'cover');
      await expect(root).toHaveCSS('direction', 'rtl');
      await expect(root).toHaveCSS('animation-name', 'none');
      await expect(root).toHaveCSS('transition-duration', '0s');
      await expect(root).not.toHaveAttribute('style');
      expect(await parent.locator(':scope > img').count()).toBe(1);
      expect(Math.abs(rootBox.width - parentBox.width)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(rootBox.x - parentBox.x)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(rootBox.height - rootBox.width / 2)).toBeLessThanOrEqual(0.5);
    }

    await expect(page.getByTestId('forwarded')).toHaveAttribute('data-forwarded-image', '');
    await expect(page.getByTestId('decorative')).toHaveAttribute('alt', '');
    await expect(page.getByTestId('decorative')).not.toHaveAttribute('role');
    await expect(page.getByTestId('decorative')).not.toHaveAttribute('tabindex');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }

  await page.screenshot({ path: info.outputPath('card-media-narrow-rtl-reduced.png'), fullPage: true });
});

test('CM-CSS-03/05: inherited, nested and local tokens affect real image sizing and crop without rewriting native sources', async ({
  page,
}) => {
  await mount(page);
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.width, '75%');
    element.style.setProperty(tokens.maxWidth, '200px');
    element.style.setProperty(tokens.objectFit, 'contain');
  }, cardMediaTokens);

  for (const id of ['default', 'forwarded']) {
    await expect(page.getByTestId(id)).toHaveCSS('inline-size', '200px');
    await expect(page.getByTestId(id)).toHaveCSS('max-inline-size', '200px');
    await expect(page.getByTestId(id)).toHaveCSS('object-fit', 'contain');
    await expect(page.getByTestId(id)).not.toHaveAttribute('style');
  }

  await page.getByTestId('nested-frame').evaluate((element, tokens) => {
    element.style.setProperty(tokens.width, '50%');
    element.style.setProperty(tokens.maxWidth, '150px');
    element.style.setProperty(tokens.objectFit, 'scale-down');
  }, cardMediaTokens);
  await expect(page.getByTestId('forwarded')).toHaveCSS('inline-size', '150px');
  await expect(page.getByTestId('forwarded')).toHaveCSS('object-fit', 'scale-down');
  await page.getByTestId('forwarded').evaluate((element, tokens) => {
    element.style.setProperty(tokens.width, '128px');
    element.style.setProperty(tokens.maxWidth, '140px');
    element.style.setProperty(tokens.objectFit, 'none');
  }, cardMediaTokens);
  await expect(page.getByTestId('forwarded')).toHaveCSS('inline-size', '128px');
  await expect(page.getByTestId('forwarded')).toHaveCSS('max-inline-size', '140px');
  await expect(page.getByTestId('forwarded')).toHaveCSS('object-fit', 'none');
  await expect(page.getByTestId('default')).toHaveCSS('object-fit', 'contain');
  await expect(page.getByTestId('forwarded')).toHaveAttribute('src', source);
  await expect(page.getByTestId('forwarded')).not.toHaveCSS('background-image', /url/);
});

test('CM-CSS-07: one application class wins before and after the library; native inline style keeps normal precedence', async ({
  page,
}) => {
  for (const layer of ['app', 'ordinary']) {
    for (const position of ['before', 'after']) {
      await mount(page);

      const declarations = '.image-override { inline-size: 120px; max-inline-size: 160px; object-fit: contain; }';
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

      for (const id of ['default', 'forwarded', 'disabled-button', 'disabled-link']) {
        const root = page.getByTestId(id);

        await root.evaluate((element) => element.classList.add('image-override'));
        await expect(root).toHaveCSS('inline-size', '120px');
        await expect(root).toHaveCSS('max-inline-size', '160px');
        await expect(root).toHaveCSS('object-fit', 'contain');
      }

      await page.getByTestId('forwarded').evaluate((element) => {
        element.style.setProperty('object-fit', 'none');
      });
      await expect(page.getByTestId('forwarded')).toHaveCSS('object-fit', 'none');
    }
  }
});

test('CM-CSS-04/06: native stable image mounts enable only disabled button/link descendant dimming', async ({
  page,
}) => {
  await mount(page);

  for (const id of ['disabled-button', 'disabled-link']) {
    await expect(page.getByTestId(id)).toHaveClass(new RegExp(cardMediaClasses.root));
    await expect(page.getByTestId(id)).toHaveCSS('opacity', '0.38');
  }

  await page.getByTestId('scope').evaluate((element, token) => {
    element.style.setProperty(token, '0.6');
  }, cardActionAreaTokens.disabledMediaOpacity);

  for (const id of ['disabled-button', 'disabled-link']) {
    await expect(page.getByTestId(id)).toHaveCSS('opacity', '0.6');
  }

  await expect(page.getByTestId('default')).toHaveCSS('opacity', '1');
  await expect(page.getByTestId('forwarded')).toHaveCSS('opacity', '1');
  await expect(page.getByTestId('link')).toHaveJSProperty('tagName', 'A');
  await expect(page.getByTestId('link')).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByTestId('link')).not.toHaveAttribute('href');
});
