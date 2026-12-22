import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

async function waitForReveal(menu: Locator) {
  await expect(menu).toBeVisible();
  await expect(menu).not.toHaveAttribute('data-starting-style');
  await menu.evaluate(async (element) => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
    await Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished));
  });
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(reducedMotion, () => {
    test.use({ reducedMotion, viewport: { width: 1000, height: 800 } });

    test('[FMS-002] the popup and revealing actions stay attached to the trailing edge', async ({ page }, testInfo) => {
      await page.goto('/fabs');

      for (const id of ['six-fab-menu', 'server-fab-menu', 'rtl-fab-menu']) {
        const group = page.getByTestId(id);
        const trigger = group.getByRole('button');
        const root = `[data-testid="${id}"]`;
        const popup = `[data-md3-fab-menu-popup][aria-label="${await trigger.getAttribute('aria-label')}"]`;
        const metric = id === 'rtl-fab-menu' ? 'x' : 'right';
        const pointer = id === 'six-fab-menu';

        await group.evaluate((element) => {
          Object.assign(element.style, { position: 'fixed', insetInlineEnd: '24px', bottom: '24px', zIndex: '10' });
        });

        const recorder = await recordMotion(
          page,
          { root, toggle: `${root} button`, popup, pill: `${popup} [role="menuitem"]:last-child` },
          360,
          pointer ? 'pointerdown' : 'keydown',
        );

        if (pointer) {
          await trigger.click();
        } else {
          await trigger.press('ArrowDown');
        }

        const menu = page.locator(popup);

        await waitForReveal(menu);
        await page.keyboard.press('Escape');
        await expect(menu).toBeHidden();
        await expect(trigger).toBeFocused();

        const motion = await recorder.stop(testInfo, id);

        expectSpatialConstraints(
          motion,
          [
            { id: 'toggle', kind: 'relative', target: 'toggle', other: 'root', metric, min: 0, max: 0 },
            { id: 'popup', kind: 'relative', target: 'popup', other: 'root', metric, min: 0, max: 0 },
            { id: 'pill', kind: 'relative', target: 'pill', other: 'root', metric, min: 0, max: 0 },
            { id: 'viewport', kind: 'containment', target: 'popup', boundary: 'viewport' },
          ],
          { tolerancePx: 1 },
        );
        await group.evaluate((element) => element.removeAttribute('style'));
      }
    });
  });
}

test('[FMS-002] collision detection follows the widest action when its label changes', async ({ page }) => {
  await page.goto('/fabs');

  const group = page.getByTestId('six-fab-menu');

  await group.evaluate((element) => {
    Object.assign(element.style, { position: 'fixed', left: '24px', bottom: '24px' });
  });
  await group.getByRole('button').press('ArrowDown');

  const menu = page.getByRole('menu');
  const first = menu.getByRole('menuitem').first();

  await expect(first).toBeFocused();
  await waitForReveal(menu);

  const before = (await menu.boundingBox())!;

  expect(before.x).toBeGreaterThanOrEqual(15);
  await first.locator('.md3e-FabMenuItem-label').evaluate((label) => {
    label.replaceChildren('Schedule a conference with everyone');
  });
  await expect
    .poll(async () => {
      const box = (await menu.boundingBox())!;

      return box.width > before.width && box.x >= 15;
    })
    .toBe(true);
});
