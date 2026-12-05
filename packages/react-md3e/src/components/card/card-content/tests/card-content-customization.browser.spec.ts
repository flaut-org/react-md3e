import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { CardActions, CardContent, CardMedia } from '@flaut-travel/react-md3e/card';
import type { ComponentPropsWithRef } from 'react';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { cardContentClasses } from '../card-content.classes';
import { cardContentTokens } from '../card-content.tokens';

// Fresh integrated package/CSS only. Source SSR class stubs do not establish padding/token/cascade
// behavior, mounted refs/events or RSC package boundaries. The parent owns the fresh batch build.
const cardCss = readCss(new URL('../../../../../dist/card.css', import.meta.url));
const imageSource =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="180" height="20"%3E%3Cpath fill="%23123456" d="M0 0h180v20H0z"/%3E%3C/svg%3E';
const fixtureCss = `
  body { margin: 0; padding: 16px; }
  main { display: grid; gap: 16px; justify-content: start; }
  .frame { inline-size: 180px; }
  .probe { display: block; }
`;
const ids = ['sole', 'before-actions', 'last-after-media', 'adjacent-first', 'adjacent-last', 'forwarded', 'nested'];

function ForwardRoot(props: ComponentPropsWithRef<'div'>) {
  return createElement('div', { ...props, 'data-forwarded-body': '' });
}

function content(id: string, root?: 'section' | typeof ForwardRoot) {
  return createElement(
    CardContent,
    {
      ...(root === undefined ? {} : { slots: { root } }),
      slotProps: { root: { 'data-testid': id, 'className': 'consumer-body', 'aria-label': id } },
    },
    createElement('span', { className: 'probe' }, 'UnbrokenJourneyDetails'.repeat(8)),
  );
}

async function mount(page: Page, direction: 'ltr' | 'rtl' = 'ltr') {
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'dir': direction, 'data-testid': 'scope' },
      createElement('section', { className: 'frame' }, content('sole')),
      createElement(
        'section',
        { className: 'frame' },
        content('before-actions'),
        createElement(CardActions, null, createElement('button', { type: 'button' }, 'Save')),
      ),
      createElement(
        'section',
        { className: 'frame' },
        createElement(CardMedia, { alt: '', src: imageSource }),
        content('last-after-media', 'section'),
      ),
      createElement('section', { className: 'frame' }, content('adjacent-first'), content('adjacent-last')),
      createElement('section', { className: 'frame' }, content('forwarded', ForwardRoot)),
      createElement('section', { 'className': 'frame', 'data-testid': 'nested-frame' }, content('nested')),
    ),
  );

  await page.setContent(
    `<style>@layer reset, md3e, app;</style><style>${fixtureCss}</style><style data-library>${cardCss}</style>${html}`,
  );
}

test('CC-CSS-001/003/007/010: native body defaults stay uniform for sole, sibling and last-child positions', async ({
  page,
}) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await mount(page);

    for (const id of ids) {
      const root = page.getByTestId(id);

      await expect(root).toHaveClass(new RegExp(cardContentClasses.root));
      await expect(root).toHaveClass(/consumer-body/);
      await expect(root).toHaveAttribute('data-md3-card-content', '');
      await expect(root).toHaveAttribute('aria-label', id);
      await expect(root).not.toHaveAttribute('role');
      await expect(root).not.toHaveAttribute('tabindex');
      await expect(root).not.toHaveAttribute('style');
      await expect(root).toHaveCSS('padding', '16px');
      await expect(root).toHaveCSS('min-inline-size', '0px');
      await expect(root).toHaveCSS('overflow-wrap', 'anywhere');
      await expect(root).toHaveCSS('animation-name', 'none');
      await expect(root).toHaveCSS('transition-duration', '0s');
      expect(await root.locator(':scope > .probe').count()).toBe(1);

      const rootBox = (await root.boundingBox())!;
      const childBox = (await root.locator('.probe').boundingBox())!;

      expect(Math.abs(childBox.x - rootBox.x - 16)).toBeLessThanOrEqual(0.25);
      expect(Math.abs(childBox.y - rootBox.y - 16)).toBeLessThanOrEqual(0.25);
      expect(Math.abs(rootBox.x + rootBox.width - childBox.x - childBox.width - 16)).toBeLessThanOrEqual(0.25);
      expect(Math.abs(rootBox.y + rootBox.height - childBox.y - childBox.height - 16)).toBeLessThanOrEqual(0.25);
    }

    await expect(page.getByTestId('last-after-media')).toHaveJSProperty('tagName', 'SECTION');
    await expect(page.getByTestId('forwarded')).toHaveAttribute('data-forwarded-body', '');
    expect(await page.getByTestId('scope').locator(`.${cardContentClasses.root}`).count()).toBe(ids.length);
  }
});

test('CC-CSS-005: ancestor, nested and local public padding controls inherit without descendant defaults', async ({
  page,
}) => {
  await mount(page);
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.paddingBlock, '9px 15px');
    element.style.setProperty(tokens.paddingInline, '21px 25px');
  }, cardContentTokens);

  for (const id of ids) {
    await expect(page.getByTestId(id)).toHaveCSS('padding', '9px 25px 15px 21px');
    await expect(page.getByTestId(id)).not.toHaveAttribute('style');
  }

  await page.getByTestId('nested-frame').evaluate((element, tokens) => {
    element.style.setProperty(tokens.paddingBlock, '5px');
    element.style.setProperty(tokens.paddingInline, '7px 11px');
  }, cardContentTokens);
  await expect(page.getByTestId('nested')).toHaveCSS('padding', '5px 11px 5px 7px');
  await page.getByTestId('nested').evaluate((element, tokens) => {
    element.style.setProperty(tokens.paddingBlock, '3px 13px');
    element.style.setProperty(tokens.paddingInline, '17px');
  }, cardContentTokens);
  await expect(page.getByTestId('nested')).toHaveCSS('padding', '3px 17px 13px');
  await expect(page.getByTestId('sole')).toHaveCSS('padding', '9px 25px 15px 21px');
});

test('CC-CSS-006: logical padding follows RTL and vertical writing mode on the actual body', async ({ page }) => {
  await mount(page, 'rtl');
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.paddingBlock, '6px 10px');
    element.style.setProperty(tokens.paddingInline, '14px 18px');
  }, cardContentTokens);

  for (const id of ['sole', 'last-after-media', 'forwarded']) {
    await expect(page.getByTestId(id)).toHaveCSS('direction', 'rtl');
    await expect(page.getByTestId(id)).toHaveCSS('padding', '6px 14px 10px 18px');
  }

  await page.getByTestId('forwarded').evaluate((element) => {
    element.style.setProperty('writing-mode', 'vertical-rl');
    element.setAttribute('dir', 'ltr');
  });
  await expect(page.getByTestId('forwarded')).toHaveCSS('padding', '14px 6px 18px 10px');
});

test('CC-CSS-004: one app-layer or ordinary class overrides the body before and after library CSS', async ({
  page,
}) => {
  for (const layer of ['app', 'ordinary']) {
    for (const position of ['before', 'after']) {
      await mount(page);

      const declarations = '.body-override { padding: 4px 8px 12px 16px; }';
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

      for (const id of ids) {
        const root = page.getByTestId(id);

        await root.evaluate((element) => element.classList.add('body-override'));
        await expect(root).toHaveCSS('padding', '4px 8px 12px 16px');
      }
    }
  }
});

test('CC-CSS-002/006: long content reflows in a narrow RTL body with enlarged text and no added clipping', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 240, height: 1200 });
  await mount(page, 'rtl');
  await page.getByTestId('scope').evaluate((element) => {
    element.style.setProperty('font-size', '32px');
  });

  for (const id of ids) {
    const root = page.getByTestId(id);

    await expect(root).toHaveCSS('overflow', 'visible');
    expect(await root.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    expect((await root.boundingBox())!.height).toBeGreaterThan(64);
    expect((await root.boundingBox())!.width).toBe(180);
  }

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(240);
  await page.screenshot({ path: info.outputPath('card-content-narrow-rtl-large-text.png'), fullPage: true });
});
