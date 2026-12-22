import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';

async function expectNativeState(parts: Locator, hidden: boolean) {
  const invalid = await parts.evaluateAll(
    (elements, shouldHide) =>
      elements
        .filter((element) => {
          const rendered = element.getClientRects().length > 0;

          return (
            element.hasAttribute('hidden') !== shouldHide ||
            rendered === shouldHide ||
            (getComputedStyle(element).display === 'none') !== shouldHide
          );
        })
        .map((el) => el.getAttribute('data-case')),
    hidden,
  );

  expect(invalid).toEqual([]);
}

test('[HDS-002] ordinary hidden removes native slots from layout and interaction without unmounting', async ({
  page,
}) => {
  await page.goto('/native-hidden');

  const toggle = page.getByRole('button', { name: 'Toggle visibility' });
  const parts = page.locator('main [data-case], [data-case="Snackbar"]');
  const controls = page.getByRole('region', { name: 'Controls' });
  const icon = page.locator('[data-case="IconButton"]');
  const checkbox = page.locator('[data-case="Checkbox"]');

  await expect(page.locator('[data-case="Snackbar"]')).toBeAttached();
  await expect(parts).toHaveCount(58);
  await expectNativeState(parts, true);
  await expect(controls.getByRole('button')).toHaveCount(0);
  await expect(controls.getByRole('checkbox')).toHaveCount(0);
  await toggle.focus();
  await icon.evaluate((node: HTMLElement) => node.focus());
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'After controls' })).toBeFocused();

  await toggle.press('Enter');
  await expectNativeState(parts, false);
  await checkbox.click();
  await expect(checkbox).toBeChecked();

  const center = await icon.evaluate((element) => {
    const rect = element.getBoundingClientRect();

    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  });

  const hitsIcon = () => icon.evaluate((node, { x, y }) => node.contains(document.elementFromPoint(x, y)), center);

  expect(await hitsIcon()).toBe(true);
  await toggle.press('Enter');
  await expectNativeState(parts, true);
  expect(await hitsIcon()).toBe(false);

  await toggle.press('Enter');
  await expect(checkbox).toBeChecked();
  await icon.click();
});

test('[HDS-002] ordinary hidden still applies inside open dialogs, menus and popovers', async ({ page }) => {
  await page.goto('/native-hidden');

  const dialog = page.getByRole('dialog');
  const toggle = page.getByRole('button', { name: 'Toggle visibility' });

  for (const hidden of [true, false]) {
    for (const [name, scope, count] of [
      ['Open dialog', dialog, 2],
      ['Open menu', page.getByRole('menu'), 2],
      ['Open popover', dialog, 1],
    ] as const) {
      await page.getByRole('button', { name }).click();
      await expect(scope).toBeVisible();

      const parts = scope.locator('[data-case]');

      await expect(parts).toHaveCount(count);
      await expectNativeState(parts, hidden);
      await page.keyboard.press('Escape');
      await expect(scope).not.toBeVisible();
    }

    await toggle.press('Enter');
  }
});

test('[HDS-002] application display overrides and until-found remain distinct from boolean hidden', async ({
  page,
}) => {
  await page.goto('/native-hidden');

  const chip = page.locator('[data-case="Chip"]');

  await expect(page.locator('[data-case="Snackbar"]')).toBeAttached();
  await expect(chip).toHaveCSS('display', 'none');
  await page.addStyleTag({ content: '[data-case="Chip"] { display: grid; }' });
  await expect(chip).toHaveCSS('display', 'grid');

  const card = page.locator('[data-case="CardActions"]');

  await card.evaluate((el) => el.setAttribute('hidden', 'until-found'));
  await expect(card).toHaveCSS('display', 'flex');
});
