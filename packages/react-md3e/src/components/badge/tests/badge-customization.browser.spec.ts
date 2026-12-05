import { expect, test } from '@playwright/test';
import { badgeClasses, badgeTokens } from '@flaut-travel/react-md3e/badge';
import type { Locator } from '@playwright/test';

const badge = (root: Locator) => root.locator(`.${badgeClasses.badge}`);

test('BADGE-CSS-02/05 effective state classes reach native slots and follow real visibility changes', async ({
  page,
}) => {
  await page.goto('/badges');

  for (const [id, variant, anchored, invisible] of [
    ['small-badge', 'small', true, false],
    ['large-badge', 'large', true, false],
    ['hidden-zero', 'large', true, true],
    ['visible-zero', 'large', true, false],
    ['standalone-badge', 'large', false, false],
  ] as const) {
    const root = page.getByTestId(id);
    const indicator = badge(root);

    await expect(root).toHaveClass(new RegExp(badgeClasses.root));
    await expect(indicator).toHaveClass(new RegExp(badgeClasses[variant]));
    await expect(indicator).toHaveAttribute('aria-hidden', 'true');
    expect((await root.getAttribute('class'))?.split(' ').includes(badgeClasses.anchored)).toBe(anchored);
    expect((await indicator.getAttribute('class'))?.split(' ').includes(badgeClasses.invisible)).toBe(invisible);
    await expect(root.locator(':scope > span')).toHaveCount(1);
  }

  const changing = badge(page.getByTestId('changing-badge'));

  await page.getByRole('button', { name: 'Toggle badge', exact: true }).click();
  await expect(changing).toHaveClass(new RegExp(badgeClasses.invisible));
  await expect(changing).toHaveCSS('opacity', '0');
  await page.getByRole('button', { name: 'Toggle badge', exact: true }).click();
  await expect(changing).not.toHaveClass(new RegExp(badgeClasses.invisible));
  await expect(changing).toHaveCSS('opacity', '1');
});

test('BADGE-CSS-04/07 one ordinary class overrides variants, anchoring and hidden styles in either CSS order', async ({
  page,
}) => {
  for (const order of ['before', 'after']) {
    await page.goto('/badges');

    const override = await page.addStyleTag({
      content: `
        .badge-single-override {
          background-color: #123456;
          color: #ffffff;
          min-width: 24px;
          min-height: 24px;
          width: 24px;
          height: 24px;
          padding: 2px;
          border-radius: 3px;
          font-size: 13px;
          line-height: 20px;
          opacity: 0.65;
          transform: scale(1);
          position: relative;
          inset-inline-start: 7px;
          inset-block-end: auto;
        }
      `,
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    for (const id of ['small-badge', 'large-badge', 'hidden-zero', 'standalone-badge']) {
      const indicator = badge(page.getByTestId(id));

      await indicator.evaluate((element) => element.classList.add('badge-single-override'));
      await expect(indicator).toHaveCSS('background-color', 'rgb(18, 52, 86)');
      await expect(indicator).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(indicator).toHaveCSS('width', '24px');
      await expect(indicator).toHaveCSS('height', '24px');
      await expect(indicator).toHaveCSS('padding-inline-start', '2px');
      await expect(indicator).toHaveCSS('border-radius', '3px');
      await expect(indicator).toHaveCSS('font-size', '13px');
      await expect(indicator).toHaveCSS('line-height', '20px');
      await expect(indicator).toHaveCSS('opacity', '0.65');
      await expect(indicator).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
      await expect(indicator).toHaveCSS('position', 'relative');
      await expect(indicator).toHaveCSS('inset-inline-start', '7px');
      await expect(indicator).toHaveCSS('pointer-events', 'none');
    }
  }
});

test('BADGE-CSS-01/04/07 all ancestor tokens inherit through theme scopes and nearest root values win', async ({
  page,
}) => {
  await page.goto('/badges');
  await page.addStyleTag({
    content: `
      .badge-token-scope {
        ${badgeTokens.containerColor}: #123456;
        ${badgeTokens.labelColor}: #ffffff;
        ${badgeTokens.containerShape}: 9px;
        ${badgeTokens.smallSize}: 10px;
        ${badgeTokens.largeMinSize}: 24px;
        ${badgeTokens.largePaddingInline}: 5px;
        ${badgeTokens.labelFontFamily}: monospace;
        ${badgeTokens.labelFontSize}: 13px;
        ${badgeTokens.labelLineHeight}: 20px;
        ${badgeTokens.labelFontWeight}: 700;
        ${badgeTokens.labelLetterSpacing}: 1px;
        ${badgeTokens.smallInlineOffset}: 8px;
        ${badgeTokens.smallBlockOffset}: 8px;
        ${badgeTokens.largeInlineOffset}: 17px;
        ${badgeTokens.largeBlockOffset}: 19px;
      }
      .badge-local-token-scope {
        ${badgeTokens.containerColor}: #654321;
        ${badgeTokens.largeMinSize}: 28px;
        ${badgeTokens.labelFontSize}: 15px;
      }
    `,
  });
  await page.locator('body').evaluate((element) => element.classList.add('badge-token-scope'));

  for (const id of ['small-badge', 'large-badge', 'rtl-small-badge', 'rtl-large-badge', 'standalone-badge']) {
    const root = page.getByTestId(id);
    const indicator = badge(root);
    const small = id.includes('small');

    await expect(indicator).toHaveCSS('background-color', 'rgb(18, 52, 86)');
    await expect(indicator).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(indicator).toHaveCSS('border-radius', '9px');
    await expect(indicator).toHaveCSS('min-inline-size', small ? '10px' : '24px');
    await expect(indicator).toHaveCSS('min-block-size', small ? '10px' : '24px');
    await expect(indicator).toHaveCSS('height', small ? '10px' : '24px');
    await expect(indicator).toHaveCSS('padding-inline-start', small ? '0px' : '5px');
    await expect(indicator).toHaveCSS('font-family', 'monospace');
    await expect(indicator).toHaveCSS('font-size', '13px');
    await expect(indicator).toHaveCSS('line-height', '20px');
    await expect(indicator).toHaveCSS('font-weight', '700');
    await expect(indicator).toHaveCSS('letter-spacing', '1px');

    if (id !== 'standalone-badge') {
      const rootBox = await root.boundingBox();
      const indicatorBox = await indicator.boundingBox();

      expect(rootBox).not.toBeNull();
      expect(indicatorBox).not.toBeNull();

      const inlineOverlap = id.startsWith('rtl')
        ? indicatorBox!.x + indicatorBox!.width - rootBox!.x
        : rootBox!.x + rootBox!.width - indicatorBox!.x;
      const blockOverlap = indicatorBox!.y + indicatorBox!.height - rootBox!.y;

      expect(Math.abs(inlineOverlap - (small ? 8 : 17))).toBeLessThanOrEqual(0.5);
      expect(Math.abs(blockOverlap - (small ? 8 : 19))).toBeLessThanOrEqual(0.5);
      expect(rootBox!.width).toBe(24);
      expect(rootBox!.height).toBe(24);
    }
  }

  await page.getByTestId('large-badge').evaluate((element) => element.classList.add('badge-local-token-scope'));
  await expect(badge(page.getByTestId('large-badge'))).toHaveCSS('background-color', 'rgb(101, 67, 33)');
  await expect(badge(page.getByTestId('large-badge'))).toHaveCSS('min-block-size', '28px');
  await expect(badge(page.getByTestId('large-badge'))).toHaveCSS('font-size', '15px');
  await expect(badge(page.getByTestId('rtl-large-badge'))).toHaveCSS('background-color', 'rgb(18, 52, 86)');
  await expect(badge(page.getByTestId('rtl-large-badge'))).toHaveCSS('min-block-size', '24px');
});

test('BADGE-CSS-03/04 forced colors and reduced motion survive public color overrides', async ({ page }) => {
  await page.goto('/badges');
  await page.locator('body').evaluate((element, tokens) => {
    element.style.setProperty(tokens.containerColor, '#123456');
    element.style.setProperty(tokens.labelColor, '#abcdef');
  }, badgeTokens);
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });

  for (const id of ['small-badge', 'large-badge', 'rtl-large-badge']) {
    const indicator = badge(page.getByTestId(id));

    await expect(indicator).toHaveCSS('transition-duration', '0s');
    await expect(indicator).toHaveCSS('forced-color-adjust', 'none');
    await expect(indicator).toHaveCSS('outline-width', '1px');
    await expect(indicator).toHaveCSS('outline-style', 'solid');
    await expect(indicator).not.toHaveCSS('background-color', 'rgb(18, 52, 86)');
    await expect(indicator).not.toHaveCSS('color', 'rgb(171, 205, 239)');
    await expect(indicator).toHaveAttribute('aria-hidden', 'true');
  }
});
