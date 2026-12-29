import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-084] #84 invalid fields retain error ink as focus and validation change', async ({ page, story }) => {
  for (const colorScheme of ['light', 'dark']) {
    await story('qa-control-contracts--validation', { colorScheme });

    const fields = page.locator('.md3e-TextField-root');

    await expect(fields).toHaveCount(12);

    for (const field of await fields.all()) {
      const input = field.locator('input.md3e-TextField-htmlInput');

      await input.focus();
      await expect(input).toHaveAttribute('aria-invalid', 'true');

      const label = field.locator('label');
      const error = await input.evaluate((n) => getComputedStyle(n).caretColor);

      await expect(label).toHaveCSS('color', error);
      await expect
        .poll(() =>
          field.evaluate((n) => {
            const outline = n.querySelector('fieldset');

            return outline
              ? getComputedStyle(outline).borderTopColor
              : getComputedStyle(n.querySelector('.md3e-TextField-input')!, '::after').borderBottomColor;
          }),
        )
        .toBe(error);
    }

    const toggle = page.getByRole('button', { name: 'Toggle error' });
    const first = fields.first();
    const input = first.locator('input');

    await input.focus();

    const error = await input.evaluate((n) => getComputedStyle(n).caretColor);

    await toggle.click();
    await expect(input).toBeFocused();
    await expect(first.locator('label')).not.toHaveCSS('color', error);
    await toggle.click();
    await expect(first.locator('label')).toHaveCSS('color', error);
  }
});
