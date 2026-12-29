import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { Divider, dividerClasses, dividerTokens } from '@flaut-travel/react-md3e/divider';
import type { DividerVariant } from '@flaut-travel/react-md3e/divider';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../tests/browser/css-assets';

const variants: readonly DividerVariant[] = ['fullWidth', 'inset', 'middle'];
const directions = ['ltr', 'rtl'] as const;
const schemes = ['light', 'dark'] as const;
const dividerCss = readCss(new URL('../../../../dist/divider.css', import.meta.url));
const fixtureCss = `
  body { margin: 0; padding: 16px; font: 16px/1.5 sans-serif; }
  main { display: grid; grid-template-columns: repeat(2, 180px); gap: 24px; }
  section { display: grid; gap: 8px; }
  .horizontal-host { inline-size: 180px; }
  .vertical-host { display: flex; align-items: center; inline-size: 180px; block-size: 80px; }
  .vertical-fixed-host { inline-size: 180px; block-size: 80px; }
  .scope-light { color-scheme: light; background: #ffffff; --md-sys-color-outline-variant: rgb(81, 91, 101); }
  .scope-dark { color-scheme: dark; background: #171717; --md-sys-color-outline-variant: rgb(141, 151, 161); }
`;

async function mount(page: Page) {
  const groups = schemes.flatMap((scheme) =>
    directions.map((direction) =>
      createElement(
        'section',
        { key: `${scheme}-${direction}`, className: `scope-${scheme}`, dir: direction },
        ...variants.flatMap((variant) => [
          createElement(
            'div',
            {
              'key': `horizontal-${variant}`,
              'className': 'horizontal-host',
              'data-testid': `${scheme}-${direction}-${variant}-host`,
            },
            createElement(Divider, {
              variant,
              slotProps: { root: { 'data-testid': `${scheme}-${direction}-${variant}` } },
            }),
          ),
          createElement(
            'div',
            { key: `vertical-${variant}`, className: 'vertical-host' },
            createElement(Divider, {
              variant,
              orientation: 'vertical',
              flexItem: true,
              slotProps: { root: { 'data-testid': `${scheme}-${direction}-vertical-${variant}` } },
            }),
          ),
        ]),
      ),
    ),
  );
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { id: 'divider-customization-fixture' },
      createElement('button', { id: 'before-dividers' }, 'Before separators'),
      ...groups,
      createElement(
        'div',
        { className: 'vertical-fixed-host' },
        createElement(Divider, {
          orientation: 'vertical',
          slotProps: { root: { 'data-testid': 'vertical-fixed' } },
        }),
      ),
      createElement(Divider, {
        decorative: true,
        variant: 'middle',
        slots: { root: 'div' },
        slotProps: { root: { 'data-testid': 'replacement-decorative' } },
      }),
      createElement('button', { id: 'after-dividers' }, 'After separators'),
    ),
  );

  await page.setContent(`<style>${fixtureCss}</style><style data-divider-library>${dividerCss}</style>${html}`);
}

test('DIV-CSS-01/02/03: built native rules retain default geometry, semantics and logical RTL insets', async ({
  page,
}) => {
  await mount(page);

  for (const scheme of schemes) {
    for (const direction of directions) {
      for (const variant of variants) {
        const root = page.getByTestId(`${scheme}-${direction}-${variant}`);
        const host = page.getByTestId(`${scheme}-${direction}-${variant}-host`);
        const vertical = page.getByTestId(`${scheme}-${direction}-vertical-${variant}`);
        const startInset = variant === 'fullWidth' ? 0 : 16;
        const endInset = variant === 'middle' ? 16 : 0;
        const expectedLength = 180 - startInset - endInset;

        await expect(root).toHaveClass(new RegExp(dividerClasses.root));
        await expect(root).toHaveClass(new RegExp(dividerClasses.horizontal));
        await expect(root).toHaveClass(new RegExp(dividerClasses[variant]));
        await expect(root).toHaveAttribute('role', 'separator');
        await expect(root).toHaveAttribute('aria-orientation', 'horizontal');
        await expect(root).toHaveCSS('block-size', '1px');
        await expect(root).toHaveCSS('border-top-width', '0px');
        await expect(root).toHaveCSS('margin-inline-start', `${startInset}px`);
        await expect(root).toHaveCSS('margin-inline-end', `${endInset}px`);
        await expect(root).toHaveCSS(
          'background-color',
          scheme === 'light' ? 'rgb(81, 91, 101)' : 'rgb(141, 151, 161)',
        );

        const rootBox = (await root.boundingBox())!;
        const hostBox = (await host.boundingBox())!;
        const physicalLeftInset = direction === 'ltr' ? startInset : endInset;

        expect(Math.abs(rootBox.width - expectedLength)).toBeLessThanOrEqual(0.5);
        expect(Math.abs(rootBox.x - hostBox.x - physicalLeftInset)).toBeLessThanOrEqual(0.5);
        await expect(vertical).toHaveClass(new RegExp(dividerClasses.vertical));
        await expect(vertical).toHaveClass(new RegExp(dividerClasses.flexItem));
        await expect(vertical).toHaveAttribute('aria-orientation', 'vertical');
        await expect(vertical).toHaveCSS('inline-size', '1px');
        await expect(vertical).toHaveCSS('block-size', `${80 - startInset - endInset}px`);
        await expect(vertical).toHaveCSS('min-block-size', 'auto');

        const edges = await vertical.evaluate((rule) => {
          const bounds = rule.getBoundingClientRect();
          const row = rule.parentElement!.getBoundingClientRect();

          return [bounds.top - row.top, row.bottom - bounds.bottom];
        });

        expect(edges).toEqual([startInset, endInset]);
        await expect(vertical).toHaveCSS('margin-block-start', `${startInset}px`);
        await expect(vertical).toHaveCSS('margin-block-end', `${endInset}px`);
      }
    }
  }

  await expect(page.getByTestId('vertical-fixed')).toHaveCSS('block-size', '80px');

  const decorative = page.getByTestId('replacement-decorative');

  await expect(decorative).toHaveClass(new RegExp(dividerClasses.decorative));
  await expect(decorative).toHaveAttribute('role', 'presentation');
  await expect(decorative).toHaveAttribute('aria-hidden', 'true');
  await expect(decorative).not.toHaveAttribute('aria-orientation');
  await expect(decorative).toHaveCSS('block-size', '1px');
  expect(await decorative.evaluate((element) => element.tagName)).toBe('DIV');
  await page.keyboard.press('Tab');
  await expect(page.locator('#before-dividers')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#after-dividers')).toBeFocused();
});

test('DIV-CSS-04/05: ancestor tokens reach both axes and nested/root overrides stay local', async ({
  page,
}, testInfo) => {
  await mount(page);
  await page.locator('main').evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, '#123456');
    element.style.setProperty(tokens.thickness, '3px');
    element.style.setProperty(tokens.insetSize, '24px');
  }, dividerTokens);

  for (const scheme of schemes) {
    for (const direction of directions) {
      for (const variant of variants) {
        const root = page.getByTestId(`${scheme}-${direction}-${variant}`);
        const vertical = page.getByTestId(`${scheme}-${direction}-vertical-${variant}`);
        const startInset = variant === 'fullWidth' ? 0 : 24;
        const endInset = variant === 'middle' ? 24 : 0;

        await expect(root).toHaveCSS('background-color', 'rgb(18, 52, 86)');
        await expect(root).toHaveCSS('block-size', '3px');
        await expect(root).toHaveCSS('margin-inline-start', `${startInset}px`);
        await expect(root).toHaveCSS('margin-inline-end', `${endInset}px`);
        await expect(root).toHaveCSS('inline-size', `${180 - startInset - endInset}px`);
        await expect(root).not.toHaveAttribute('style', /--md-comp-divider-/);
        await expect(vertical).toHaveCSS('background-color', 'rgb(18, 52, 86)');
        await expect(vertical).toHaveCSS('inline-size', '3px');
        await expect(vertical).toHaveCSS('block-size', `${80 - startInset - endInset}px`);
        await expect(vertical).toHaveCSS('margin-block-start', `${startInset}px`);
        await expect(vertical).toHaveCSS('margin-block-end', `${endInset}px`);
      }
    }
  }

  await page.locator('.scope-dark[dir="rtl"]').evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, '#654321');
    element.style.setProperty(tokens.thickness, '5px');
    element.style.setProperty(tokens.insetSize, '8px');
  }, dividerTokens);

  const nested = page.getByTestId('dark-rtl-middle');
  const outer = page.getByTestId('dark-ltr-middle');

  await expect(nested).toHaveCSS('background-color', 'rgb(101, 67, 33)');
  await expect(nested).toHaveCSS('block-size', '5px');
  await expect(nested).toHaveCSS('margin-inline-start', '8px');
  await expect(outer).toHaveCSS('background-color', 'rgb(18, 52, 86)');
  await expect(outer).toHaveCSS('block-size', '3px');
  await expect(outer).toHaveCSS('margin-inline-start', '24px');
  await nested.evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, '#abcdef');
    element.style.setProperty(tokens.thickness, '2px');
    element.style.setProperty(tokens.insetSize, '12px');
  }, dividerTokens);
  await expect(nested).toHaveCSS('background-color', 'rgb(171, 205, 239)');
  await expect(nested).toHaveCSS('block-size', '2px');
  await expect(nested).toHaveCSS('margin-inline-start', '12px');
  await expect(page.getByTestId('dark-rtl-inset')).toHaveCSS('block-size', '5px');
  await page.screenshot({ path: testInfo.outputPath('divider-token-scopes.png'), fullPage: true });
});

test('DIV-CSS-05: one ordinary native class overrides either orientation before or after library CSS', async ({
  page,
}) => {
  for (const order of ['before', 'after']) {
    await mount(page);

    const override = await page.addStyleTag({
      content: `
        .divider-single-override {
          background-color: #123456;
          block-size: 6px;
          inline-size: 27px;
          min-block-size: 0;
          margin: 3px;
          align-self: center;
        }
      `,
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    for (const id of ['light-ltr-middle', 'dark-rtl-inset', 'dark-rtl-vertical-middle', 'replacement-decorative']) {
      const root = page.getByTestId(id);

      await root.evaluate((element) => element.classList.add('divider-single-override'));
      await expect(root).toHaveCSS('background-color', 'rgb(18, 52, 86)');
      await expect(root).toHaveCSS('block-size', '6px');
      await expect(root).toHaveCSS('inline-size', '27px');
      await expect(root).toHaveCSS('margin-inline-start', '3px');
      await expect(root).toHaveCSS('margin-inline-end', '3px');
      await expect(root).toHaveCSS('margin-block-start', '3px');
      await expect(root).toHaveCSS('margin-block-end', '3px');
    }
  }
});

test('DIV-CSS-04/06: forced colors retain CanvasText and token geometry without animation', async ({
  page,
}, testInfo) => {
  await mount(page);
  await page.locator('main').evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, '#123456');
    element.style.setProperty(tokens.thickness, '3px');
  }, dividerTokens);
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });

  for (const id of ['light-ltr-middle', 'dark-rtl-vertical-middle', 'replacement-decorative']) {
    const root = page.getByTestId(id);
    const canvasText = await root.evaluate((element) => {
      const sample = document.createElement('span');

      sample.style.backgroundColor = 'CanvasText';
      sample.style.forcedColorAdjust = 'none';
      element.parentElement!.append(sample);

      const value = getComputedStyle(sample).backgroundColor;

      sample.remove();

      return value;
    });

    await expect(root).toHaveCSS('background-color', canvasText);
    await expect(root).toHaveCSS('forced-color-adjust', 'none');
    await expect(root).toHaveCSS('animation-name', 'none');
    await expect(root).toHaveCSS('transition-duration', '0s');
    await expect(root).toBeVisible();
  }

  await expect(page.getByTestId('light-ltr-middle')).toHaveCSS('block-size', '3px');
  await expect(page.getByTestId('dark-rtl-vertical-middle')).toHaveCSS('inline-size', '3px');
  await page.screenshot({ path: testInfo.outputPath('divider-forced-colors.png'), fullPage: true });
});
