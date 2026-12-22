import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';

async function expectContentInside(button: Locator) {
  const geometry = await button.evaluate((element) => {
    const surface = element.getBoundingClientRect();
    const label = element.querySelector('.md3e-Button-label')!;
    const range = document.createRange();

    range.selectNodeContents(label);

    const lines = [...range.getClientRects()];
    const icons = [...element.querySelectorAll('svg')].map((icon) => icon.getBoundingClientRect());
    const overlapsIcon = icons.some((icon) => lines.some((line) => line.left < icon.right && line.right > icon.left));
    const overflow = [...lines, ...icons].map((rect) =>
      Math.max(
        surface.left - rect.left,
        rect.right - surface.right,
        surface.top - rect.top,
        rect.bottom - surface.bottom,
      ),
    );

    return {
      lines: lines.length,
      overflow: Math.max(...overflow),
      overlapsIcon,
      height: surface.height,
      width: surface.width,
    };
  });

  expect(geometry.lines).toBeGreaterThan(0);
  expect(geometry.overlapsIcon).toBe(false);
  expect(geometry.overflow, (await button.textContent()) ?? '').toBeLessThanOrEqual(0.5);

  return geometry;
}

test('[BTN-003] constrained labels and icons reflow inside their actions at enlarged text sizes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/button-reflow');

  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const german = button('Nach verfügbaren Flügen suchen');
  const concise = button('Verfügbare Flüge suchen');
  const pair = page.getByRole('group', { name: 'Schedule delivery' });
  const primary = pair.getByRole('button', { name: 'Schedule delivery' });
  const trailing = button('Delivery options');

  for (const control of [german.first(), concise, primary, button('Schedule delivery').last()]) {
    expect(await expectContentInside(control)).toMatchObject({ lines: 1, height: 40 });
  }

  for (const action of ['Undo changes', 'Redo changes', 'Share document']) {
    await expectContentInside(button(action).first());
    await expectContentInside(button(action).last());
  }

  const toolbar = page.getByRole('toolbar', { name: 'Edit' });
  const share = toolbar.getByRole('button', { name: 'Share document' });

  await toolbar.getByRole('button', { name: 'Undo changes' }).click();
  await page.keyboard.press('End');
  await expect(share).toBeFocused();
  await expect(share.locator('.md3e-Button-label')).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollX)).toBe(0);

  for (const direction of ['ltr', 'rtl']) {
    await page.evaluate((dir) => {
      document.documentElement.dir = dir;
      document.documentElement.style.fontSize = '32px';
    }, direction);

    const enlarged = await expectContentInside(german.first());

    expect(enlarged.lines).toBeGreaterThan(1);
    await expect(german.last()).toBeDisabled();
    await expect(german.last()).toHaveCSS('height', `${enlarged.height}px`);
    await expectContentInside(concise);
    await expectContentInside(button('Schedule delivery').last());

    const leading = await expectContentInside(primary);

    expect(leading.width).toBe(190);
    await expect(trailing).toHaveCSS('width', '48px');
    await expect(trailing).toHaveCSS('height', `${leading.height}px`);
    await expect(pair).toHaveCSS('gap', '2px');
    expect(await page.locator('html').evaluate((root) => root.scrollWidth)).toBe(320);
  }

  await primary.click();
  await trailing.press('Enter');
  await expect(page.getByRole('menuitem', { name: 'Tomorrow' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trailing).toBeFocused();
  await expect(page.locator('output')).toHaveText('1');

  await button('Settings').click();

  const close = button('Зберегти зміни й закрити налаштування');

  await expect(close).toBeVisible();
  await expectContentInside(close);
  await close.click();
  await expect(close).toBeHidden();
  await page.setViewportSize({ width: 700, height: 780 });
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '16px';
  });

  const selected = button('First destination with extra information');

  await expect(selected).toHaveAttribute('aria-pressed', 'true');
  expect((await expectContentInside(selected)).width).toBe(212);
});
