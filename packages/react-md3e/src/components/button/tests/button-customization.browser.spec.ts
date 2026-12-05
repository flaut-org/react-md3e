import { expect, test } from '@playwright/test';
import { buttonClasses, buttonTokens } from '@flaut-travel/react-md3e/button';

for (const order of ['before', 'after'] as const) {
  test(`BC-004: one ordinary Button class overrides layered defaults ${order} library styles`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const button = page.getByRole('button', { name: 'Favorite', exact: true });

    // Supply this class through slotProps so React preserves it on selection rerenders.
    await expect(button).toHaveClass(/button-customization-override/);
    await page.evaluate((position) => {
      const sheet = document.createElement('style');

      sheet.textContent =
        '.button-customization-override { font-size: 19px; line-height: 27px; font-weight: 600; color: rgb(31, 41, 51); }';

      if (position === 'before') {
        document.head.prepend(sheet);
      } else {
        document.head.append(sheet);
      }
    }, order);

    for (const selected of ['false', 'true']) {
      await expect(button).toHaveAttribute('aria-pressed', selected);
      await expect(button).toHaveCSS('font-size', '19px');
      await expect(button).toHaveCSS('line-height', '27px');
      await expect(button).toHaveCSS('font-weight', '600');
      await expect(button).toHaveCSS('color', 'rgb(31, 41, 51)');

      if (selected === 'false') {
        await button.click();
      }
    }
  });
}

test('BC-003/004: ancestor Button tokens remain effective across sizes and specific state overrides', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.addStyleTag({
    content: `
      body {
        ${buttonTokens.height}: 62px;
        ${buttonTokens.iconSize}: 28px;
        ${buttonTokens.paddingInline}: 22px;
        ${buttonTokens.labelFontSize}: 18px;
        ${buttonTokens.labelLineHeight}: 26px;
        ${buttonTokens.labelFontWeight}: 600;
        ${buttonTokens.containerColor}: rgb(220, 225, 230);
        ${buttonTokens.labelColor}: rgb(21, 31, 41);
        ${buttonTokens.disabledContainerColor}: rgb(190, 195, 200);
        ${buttonTokens.disabledLabelColor}: rgb(61, 71, 81);
        ${buttonTokens.tonalSelectedContainerColor}: rgb(100, 120, 140);
      }
    `,
  });

  for (const size of ['extraSmall', 'small', 'medium', 'large', 'extraLarge']) {
    const button = page.getByTestId('size-examples').getByRole('button', { name: size, exact: true });

    await expect(button).toHaveCSS('height', '62px');
    await expect(button).toHaveCSS('padding-inline-start', '22px');
    await expect(button).toHaveCSS('font-size', '18px');
    await expect(button).toHaveCSS('line-height', '26px');
    await expect(button).toHaveCSS('font-weight', '600');
    await expect(button).toHaveCSS('background-color', 'rgb(220, 225, 230)');
  }

  const disabled = page.getByRole('button', { name: 'Disabled action' });
  const selected = page.getByRole('button', { name: 'Favorite', exact: true });

  await expect(disabled).toHaveCSS('background-color', 'rgb(190, 195, 200)');
  await expect(disabled).toHaveCSS('color', 'rgb(61, 71, 81)');
  await selected.click();
  await expect(selected).toHaveCSS('background-color', 'rgb(100, 120, 140)');
  await expect(selected).toHaveClass(new RegExp(buttonClasses.selected));
});

test('BC-003: Button loading spinner uses inherited icon size without inline defaults', async ({ page }) => {
  await page.goto('/automatic-css');
  await page.addStyleTag({ content: `body { ${buttonTokens.iconSize}: 29px; }` });

  const loading = page.getByRole('button', { name: 'Saving' });
  const spinner = loading.locator(`.${buttonClasses.loadingSpinner}`);

  await expect(loading).toHaveClass(new RegExp(buttonClasses.loading));
  await expect(spinner).toHaveCSS('width', '29px');
  await expect(spinner).toHaveCSS('height', '29px');
  await expect(loading).not.toHaveAttribute('style', /--md-comp-button-/);
});
