import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { segmentedButtonTokens } from '../../segmented-button.tokens';
import { buttonSegmentClasses } from '../button-segment.classes';
import { buttonSegmentTokens } from '../button-segment.tokens';

const part = (root: Locator, key: keyof typeof buttonSegmentClasses) => root.locator(`.${buttonSegmentClasses[key]}`);

test('BSC-01/04 native semantic classes follow actual controlled/uncontrolled state and reset', async ({ page }) => {
  await page.goto('/segmented-buttons');

  const cabin = page.getByRole('radiogroup', { name: 'Cabin', exact: true });
  const economy = cabin.getByRole('radio', { name: 'Economy', exact: true });
  const business = cabin.getByRole('radio', { name: 'Business', exact: true });

  await expect(economy).toHaveClass(new RegExp(buttonSegmentClasses.root));
  await expect(economy).toHaveClass(new RegExp(buttonSegmentClasses.selected));

  for (const key of ['container', 'ripple', 'content', 'iconContainer', 'selectedIcon', 'label', 'input'] as const) {
    await expect(part(economy, key)).toHaveCount(1);
  }

  await expect(part(economy, 'input')).toHaveAttribute('type', 'hidden');
  await expect(part(economy, 'input')).toBeEnabled();
  await business.press('Enter');
  await expect(business).toHaveClass(new RegExp(buttonSegmentClasses.selected));
  await expect(economy).not.toHaveClass(new RegExp(buttonSegmentClasses.selected));
  await expect(part(economy, 'input')).toBeDisabled();
  await expect(part(business, 'input')).toBeEnabled();
  await page.getByRole('button', { name: 'Reset segments', exact: true }).click();
  await expect(economy).toHaveClass(new RegExp(buttonSegmentClasses.selected));
  await expect(business).not.toHaveClass(new RegExp(buttonSegmentClasses.selected));

  const trip = page.getByRole('radiogroup', { name: 'Trip type', exact: true });

  await page.getByRole('button', { name: 'Set one way', exact: true }).click();
  await expect(trip.getByRole('radio', { name: 'One way', exact: true })).toHaveClass(
    new RegExp(buttonSegmentClasses.selected),
  );
  await expect(trip.getByRole('radio', { name: 'Return', exact: true })).not.toHaveClass(
    new RegExp(buttonSegmentClasses.selected),
  );
  await expect(trip.getByRole('radio', { name: 'Multi-city', exact: true })).toHaveClass(
    new RegExp(buttonSegmentClasses.disabled),
  );

  const iconOnly = page.getByRole('radio', { name: 'Align left', exact: true });

  await expect(iconOnly).toHaveClass(new RegExp(buttonSegmentClasses.iconOnly));
  await expect(part(iconOnly, 'icon')).toHaveCount(1);
  await expect(part(iconOnly, 'label')).toHaveCount(0);
  await expect(page.getByRole('checkbox', { name: 'Wi-Fi', exact: true })).toHaveClass(
    new RegExp(buttonSegmentClasses.leadingIcon),
  );
  await expect(page.getByRole('radio', { name: 'Read one', exact: true })).toHaveClass(
    new RegExp(buttonSegmentClasses.readOnly),
  );

  const hidden = page.getByRole('radiogroup', { name: 'Hidden indicators', exact: true }).getByRole('radio').first();

  await expect(hidden).toHaveClass(new RegExp(buttonSegmentClasses.hideSelectionIndicator));
  await expect(part(hidden, 'selectedIcon')).toHaveCount(0);
});

for (const libraryLast of [false, true]) {
  test(`BSC-02/03/08 leaf tokens, coupled geometry and ordinary classes survive library ${libraryLast ? 'last' : 'first'}`, async ({
    page,
  }) => {
    await page.goto('/segmented-buttons');
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const css = readCss(new URL('../../../../../dist/segmented-button.css', import.meta.url));
    const appCss = `
      .segment-leaf-scope {
        ${buttonSegmentTokens.minInlineSize}: 100px;
        ${buttonSegmentTokens.minBlockSize}: 56px;
        ${buttonSegmentTokens.containerMinBlockSize}: 48px;
        ${buttonSegmentTokens.containerPaddingBlock}: 7px;
        ${buttonSegmentTokens.containerPaddingInline}: 14px;
        ${buttonSegmentTokens.iconSize}: 24px;
        ${buttonSegmentTokens.contentGap}: 10px;
        ${buttonSegmentTokens.labelFontFamily}: serif;
        ${buttonSegmentTokens.labelFontSize}: 16px;
        ${buttonSegmentTokens.labelLineHeight}: 24px;
        ${buttonSegmentTokens.labelFontWeight}: 600;
        ${buttonSegmentTokens.labelLetterSpacing}: 1px;
        ${buttonSegmentTokens.outlineWidth}: 3px;
        ${buttonSegmentTokens.outlineColor}: rgb(21, 32, 43);
        ${buttonSegmentTokens.selectedContainerColor}: rgb(10, 40, 70);
        ${buttonSegmentTokens.contentColor}: rgb(11, 22, 33);
        ${buttonSegmentTokens.selectedContentColor}: rgb(44, 55, 66);
        ${buttonSegmentTokens.disabledContentColor}: rgb(100, 101, 102);
        ${buttonSegmentTokens.focusIndicatorColor}: rgb(15, 25, 35);
        ${buttonSegmentTokens.focusIndicatorWidth}: 4px;
        ${buttonSegmentTokens.focusIndicatorOffset}: 5px;
        ${buttonSegmentTokens.focusStateLayerOpacity}: 0.23;
      }
      .segment-group-design {
        ${segmentedButtonTokens.segmentMinInlineSize}: 80px;
        ${segmentedButtonTokens.outlineWidth}: 2px;
        ${segmentedButtonTokens.outlineColor}: rgb(12, 34, 56);
        ${segmentedButtonTokens.containerShape}: 12px;
      }
      .ordinary-segment { color: rgb(91, 81, 71); }
      .ordinary-segment-container { background-color: rgb(77, 88, 99); }
      .ordinary-segment-label { text-transform: uppercase; }
    `;
    const group = page.getByRole('radiogroup', { name: 'Calendar view', exact: true });
    const segments = group.getByRole('radio');
    const first = segments.first();
    const selected = segments.nth(1);
    const rtl = page.getByRole('radiogroup', { name: 'Inherited RTL', exact: true });
    const disabled = rtl.getByRole('radio', { name: 'RTL disabled', exact: true });

    await page.locator('html').evaluate((node) => node.classList.add('segment-leaf-scope'));
    await group.evaluate((node) => node.classList.add('segment-group-design'));
    await rtl.evaluate((node) => node.classList.add('segment-group-design'));
    await selected.evaluate((node) => node.classList.add('ordinary-segment'));
    await part(first, 'container').evaluate((node) => node.classList.add('ordinary-segment-container'));
    await part(first, 'label').evaluate((node) => node.classList.add('ordinary-segment-label'));

    for (const content of libraryLast ? [appCss, css] : [css, appCss]) {
      await page.addStyleTag({ content });
    }

    await expect(first).toHaveCSS('min-inline-size', '100px');
    await expect(first).toHaveCSS('min-block-size', '56px');
    await expect(first).toHaveCSS('font-family', 'serif');
    await expect(first).toHaveCSS('font-size', '16px');
    await expect(first).toHaveCSS('line-height', '24px');
    await expect(first).toHaveCSS('font-weight', '600');
    await expect(first).toHaveCSS('letter-spacing', '1px');
    await expect(first).toHaveCSS('color', 'rgb(11, 22, 33)');
    await expect(selected).toHaveCSS('color', 'rgb(91, 81, 71)');
    await expect(disabled).toHaveCSS('color', 'rgb(100, 101, 102)');
    await expect(part(first, 'container')).toHaveCSS('min-block-size', '48px');
    await expect(part(first, 'container')).toHaveCSS('padding-block-start', '7px');
    await expect(part(first, 'container')).toHaveCSS('padding-inline-start', '14px');
    await expect(part(first, 'container')).toHaveCSS('background-color', 'rgb(77, 88, 99)');
    await expect(part(selected, 'container')).toHaveCSS('background-color', 'rgb(10, 40, 70)');
    await expect(part(first, 'label')).toHaveCSS('text-transform', 'uppercase');
    await expect(part(first, 'content')).toHaveCSS('gap', '10px');
    await expect(part(first, 'content')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, -17, 0)');
    await expect(part(first, 'iconContainer')).toHaveCSS('inline-size', '24px');
    await expect(part(first, 'selectedIcon')).toHaveCSS('block-size', '24px');
    await expect(part(first, 'container')).toHaveCSS('border-inline-start-width', '3px');
    await expect(part(selected, 'container')).toHaveCSS('border-inline-start-width', '0px');
    await expect(part(first, 'container')).toHaveCSS('border-top-width', '3px');
    await expect(part(first, 'container')).toHaveCSS('border-top-color', 'rgb(21, 32, 43)');
    await expect(first).toHaveCSS('border-start-start-radius', '12px');
    await expect(selected).toHaveCSS('border-radius', '0px');
    expect(await part(first, 'container').evaluate((node) => getComputedStyle(node, '::before').inset)).toBe('-3px');
    await expect(part(rtl.getByRole('radio').first(), 'container')).toHaveCSS('border-inline-start-width', '3px');
    await expect(part(disabled, 'container')).toHaveCSS('border-top-color', 'rgb(21, 32, 43)');

    await rtl.evaluate(
      (node, token) => node.style.setProperty(token, 'rgb(70, 80, 90)'),
      segmentedButtonTokens.disabledOutlineColor,
    );
    await expect(part(disabled, 'container')).toHaveCSS('border-top-color', 'rgb(70, 80, 90)');
    await page
      .locator('html')
      .evaluate(
        (node, token) => node.style.setProperty(token, 'rgb(101, 111, 121)'),
        buttonSegmentTokens.disabledOutlineColor,
      );
    await expect(part(disabled, 'container')).toHaveCSS('border-top-color', 'rgb(101, 111, 121)');
    await expect(part(disabled, 'container')).toHaveCSS('border-inline-end-color', 'rgb(21, 32, 43)');
    await page
      .locator('html')
      .evaluate((node, token) => node.style.removeProperty(token), buttonSegmentTokens.disabledOutlineColor);
    await expect(part(disabled, 'container')).toHaveCSS('border-top-color', 'rgb(70, 80, 90)');
    await rtl.evaluate((node, token) => node.style.removeProperty(token), segmentedButtonTokens.disabledOutlineColor);
    await expect(part(disabled, 'container')).toHaveCSS('border-top-color', 'rgb(21, 32, 43)');
    await page
      .locator('html')
      .evaluate((node, token) => node.style.setProperty(token, 'initial'), buttonSegmentTokens.outlineColor);
    await expect(part(disabled, 'container')).toHaveCSS('border-top-color', 'rgb(12, 34, 56)');
    await expect(part(disabled, 'container')).toHaveCSS('border-inline-end-color', 'rgb(12, 34, 56)');

    await first.focus();
    await expect(part(first, 'container')).toHaveCSS('outline-width', '4px');
    await expect(part(first, 'container')).toHaveCSS('outline-color', 'rgb(15, 25, 35)');
    await expect(part(first, 'container')).toHaveCSS('outline-offset', '5px');
    expect(await part(first, 'container').evaluate((node) => getComputedStyle(node, '::before').opacity)).toBe('0.23');
  });
}
