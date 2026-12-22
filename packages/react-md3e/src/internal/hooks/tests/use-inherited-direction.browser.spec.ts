import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

type Direction = 'ltr' | 'rtl';

async function expectOrder(items: Locator, dir: Direction) {
  await expect(items.first()).toHaveCSS('direction', dir);

  const increasing = await items.evaluateAll(
    ([first, second]) => first!.getBoundingClientRect().left < second!.getBoundingClientRect().left,
  );

  expect(increasing).toBe(dir === 'ltr');
}

async function checkDirections(page: Page, check: (dir: Direction) => Promise<void>) {
  await page.goto('/direction');

  const reverse = page.getByRole('button', { name: 'Reverse direction' });
  const toggle = page.getByRole('button', { name: 'Toggle override' });
  const native = page.getByTestId('native').locator('span');

  await expectOrder(native, 'ltr');
  await check('ltr');
  await reverse.click();
  await expectOrder(native, 'rtl');
  await check('rtl');
  await reverse.click();
  await expectOrder(native, 'ltr');
  await check('ltr');
  await toggle.click();
  await check('rtl');
  await reverse.click();
  await expectOrder(native, 'rtl');
  await check('ltr');
  await toggle.click();
  await check('rtl');
}

test('[DIR-001] Tabs follow live HTML direction without losing selection or remounting', async ({ page }) => {
  const tabs = page.getByRole('tab');
  const beta = tabs.nth(1);

  await checkDirections(page, async (dir) => {
    await expectOrder(tabs, dir);
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
    await expect
      .poll(() =>
        page.getByRole('tablist').evaluate((list) => {
          const selected = list.querySelector('[aria-selected="true"]')!.getBoundingClientRect();
          const indicator = list.querySelector('[data-md3-tab-indicator]')!.getBoundingClientRect();

          return Math.abs(selected.left + selected.width / 2 - indicator.left - indicator.width / 2);
        }),
      )
      .toBeLessThan(1);
    await tabs.first().press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    await expect(beta).toBeFocused();
    await expect(beta).toHaveAttribute('aria-selected', 'true');
    await beta.press('Home');
    await expect(tabs.first()).toBeFocused();
  });

  await tabs.first().press('ArrowLeft');
  await expect(beta).toBeFocused();

  const selected = await beta.elementHandle();

  await page.getByRole('main').evaluate((node) => node.removeAttribute('dir'));
  await expectOrder(tabs, 'ltr');
  await expect(beta).toHaveAttribute('aria-selected', 'true');
  await page.evaluate(() => {
    document.documentElement.dir = 'rtl';
  });
  await expectOrder(tabs, 'rtl');
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.last()).toBeFocused();
  expect(await selected.evaluate((node) => node.isConnected)).toBe(true);
});

test('[DIR-002] ChipSet arrows follow live direction and skip disabled chips without selecting', async ({ page }) => {
  const horizontal = page.getByRole('toolbar', { name: 'horizontal' }).getByRole('button');
  const vertical = page.getByRole('toolbar', { name: 'vertical' }).getByRole('button');

  await checkDirections(page, async (dir) => {
    await expectOrder(horizontal, dir);
    await horizontal.first().press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    await expect(horizontal.nth(2)).toBeFocused();
    await vertical.first().press('ArrowDown');
    await expect(vertical.nth(2)).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('0');
  });
});

test('[DIR-003] SideSheet opens at the current logical end after direction changes', async ({ page }) => {
  const opener = page.getByRole('button', { name: 'Open sheet' });
  const sheet = page.getByRole('dialog', { name: 'Options' });

  await checkDirections(page, async (dir) => {
    await opener.click();
    await expect(sheet).toHaveCSS('direction', dir);
    await expect
      .poll(() =>
        sheet.evaluate((node, rtl) => {
          const bounds = node.getBoundingClientRect();

          return Math.abs(rtl ? bounds.left : window.innerWidth - bounds.right);
        }, dir === 'rtl'),
      )
      .toBeLessThanOrEqual(0.5);
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(opener).toBeFocused();
  });
});
