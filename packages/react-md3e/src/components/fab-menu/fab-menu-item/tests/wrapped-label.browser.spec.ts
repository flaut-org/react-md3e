import { fabMenuItemClasses } from '@flaut-travel/react-md3e/fab-menu';
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });

for (const dir of ['ltr', 'rtl']) {
  test.describe(dir, () => {
    test('[FMI-048] wrapped labels paint every glyph inside rounded FAB menu items', async ({ page }, testInfo) => {
      await page.goto('/fabs/wrapped');
      await page.evaluate((direction) => {
        document.documentElement.dir = direction;
        document.documentElement.style.fontSize = '32px';
      }, dir);
      await page.getByRole('button', { name: 'Actions' }).click();

      const menu = page.getByRole('menu');
      const items = menu.getByRole('menuitem');

      await expect(items).toHaveCount(2);
      await expect(menu).toHaveCSS('direction', dir);
      await page.evaluate(() => document.fonts.ready);

      for (const [index, item] of (await items.all()).entries()) {
        await item.scrollIntoViewIfNeeded();
        await expect(item).toBeInViewport({ ratio: 1 });
        await expect(item).toHaveCSS('overflow', 'clip');

        const bounds = (await item.boundingBox())!;

        expect(bounds.height).toBeGreaterThan(200);

        const label = item.locator(`.${fabMenuItemClasses.label}`);
        const clipped = await label.screenshot();

        await item.evaluate((node) => node.style.setProperty('overflow', 'visible'));

        const reference = await label.screenshot();

        expect(await item.boundingBox()).toEqual(bounds);
        await item.evaluate((node) => node.style.removeProperty('overflow'));
        await testInfo.attach(`item-${index}.png`, { body: clipped, contentType: 'image/png' });
        await testInfo.attach(`reference-${index}.png`, { body: reference, contentType: 'image/png' });
        expect(clipped.equals(reference), 'The rounded mask must not remove any label pixels').toBe(true);
      }
    });
  });
}
