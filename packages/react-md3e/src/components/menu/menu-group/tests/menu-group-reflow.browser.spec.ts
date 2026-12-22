import { expect, test } from '@playwright/test';
import { menuGroupClasses } from '../menu-group.classes';

const caption = 'Dokumentenfreigabeberechtigungseinstellungen';

test('[MGR-001] long menu captions wrap without introducing horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 240 });

  for (const dir of ['ltr', 'rtl'] as const) {
    await page.emulateMedia({ reducedMotion: dir === 'rtl' ? 'reduce' : 'no-preference' });
    await page.goto('/menus/reflow');
    await page.evaluate((direction) => {
      document.documentElement.dir = direction;
      document.documentElement.style.fontSize = direction === 'rtl' ? '200%' : '100%';
    }, dir);
    await page.getByRole('button', { name: 'Actions' }).click();

    const menu = page.getByRole('menu');
    const group = menu.getByRole('group', { name: caption });
    const command = group.getByRole('menuitem', { name: caption });

    await expect(command).toBeVisible();
    await expect(menu).not.toHaveAttribute('data-starting-style', '');
    await menu.evaluate(async (element) => {
      await Promise.all(element.getAnimations().map((animation) => animation.finished));
    });

    const bounds = await group.locator(`.${menuGroupClasses.label}`).evaluate((label) => {
      const range = document.createRange();

      range.selectNodeContents(label.firstElementChild!);

      const lines = [...range.getClientRects()];
      const box = label.getBoundingClientRect();

      return {
        lines: lines.length,
        contained: lines.every(
          (line) => line.left >= box.left - 0.5 && line.right <= box.right + 0.5 && line.bottom <= box.bottom + 0.5,
        ),
        bottom: box.bottom,
      };
    });

    expect(bounds.lines).toBeGreaterThan(1);
    expect(bounds.contained).toBe(true);
    expect((await command.boundingBox())!.y).toBeGreaterThanOrEqual(bounds.bottom);

    const first = (await group.boundingBox())!;
    const second = (await menu.getByRole('group', { name: 'Other' }).boundingBox())!;

    expect(second.y - first.y - first.height).toBeCloseTo(2, 1);
    expect(await menu.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
    expect(await menu.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeGreaterThan(0);
    await page.keyboard.press('End');
    await expect(menu.getByRole('menuitem', { name: 'Close' })).toBeFocused();
    await expect.poll(() => menu.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
  }
});
