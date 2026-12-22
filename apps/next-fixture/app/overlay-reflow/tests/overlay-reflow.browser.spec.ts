import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

async function wheelAcrossPaper(page: Page, paper: Locator, direction: 1 | -1) {
  const box = (await paper.boundingBox())!;

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);

  for (let step = 0; step < 5; step += 1) {
    await page.mouse.wheel(0, direction * box.height);
  }
}

async function expectReachable(action: Locator) {
  await expect(action).toBeInViewport({ ratio: 1 });
  await expect
    .poll(() =>
      action.evaluate((node) => {
        const rect = node.getBoundingClientRect();

        return node.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
      }),
    )
    .toBe(true);
}

async function pressAtCenter(page: Page, action: Locator) {
  await expectReachable(action);

  const box = (await action.boundingBox())!;

  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

test('[OVR-062] enlarged and translated dialog titles remain reachable above the actions', async ({
  page,
  browserName,
}) => {
  for (const translated of [false, true]) {
    await page.setViewportSize({ width: 320, height: translated ? 740 : 220 });
    await page.goto('/overlay-reflow');

    if (translated) {
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '32px';
      });
    }

    const opener = page.getByRole('button', { name: translated ? 'Travel' : 'Save', exact: true });

    await opener.press('Enter');

    const panel = page.getByRole('alertdialog');
    const heading = panel.getByRole('heading');
    const cancel = panel.getByRole('button', { name: 'Cancel' });

    await expect(panel).toHaveAccessibleName(translated ? /Reiseplanung/ : /Save this travel collection/);
    await expect(heading).toHaveCSS('font-size', '48px');
    await expect(heading).toHaveCSS('line-height', '64px');
    await expect(panel).toHaveCSS('opacity', '1');
    await panel.evaluate(async (node) => {
      await document.fonts.ready;
      await Promise.all(node.getAnimations().map((a) => a.finished));
    });

    const titleHeight = (await heading.boundingBox())!.height;
    const paperHeight = (await panel.boundingBox())!.height;

    expect(titleHeight).toBeGreaterThan(paperHeight);
    expect(await panel.evaluate((node) => node.scrollHeight - node.clientHeight)).toBeGreaterThan(0);

    const field = panel.getByLabel('Journey');

    await expect(field).toBeFocused();
    await page.keyboard.type('Paris');
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(cancel).toBeFocused();
    await page.keyboard.press('Home');
    await expect(panel).toHaveJSProperty('scrollTop', 0);
    await expect(heading).toBeInViewport();
    await page.keyboard.press('End');
    await expectReachable(cancel);
    await wheelAcrossPaper(page, panel, -1);
    await expect(panel).toHaveJSProperty('scrollTop', 0);
    await wheelAcrossPaper(page, panel, 1);
    await expect(field).toHaveValue('Paris');
    await pressAtCenter(page, cancel);
    await expect(opener).toBeFocused();
  }
});

test('[OVR-062] a short bottom sheet scrolls between the header and footer without moving the viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 300 });
  await page.goto('/overlay-reflow');

  const opener = page.getByRole('button', { name: 'Passengers' });

  await opener.press('Enter');

  const panel = page.getByRole('dialog', { name: 'Preferences' });
  const title = panel.getByRole('heading');
  const close = panel.getByRole('button', { name: 'Close sheet' });
  const confirm = panel.getByRole('button', { name: 'Confirm' });

  await expect(close).toBeFocused();
  await expect(title).toHaveCSS('font-size', '44px');
  await expect(panel).toHaveCSS('font-size', '32px');
  await panel.evaluate(async (node) => {
    await document.fonts.ready;
    await Promise.all(node.getAnimations().map((a) => a.finished));
  });
  await expect(title).toBeInViewport({ ratio: 1 });
  await page.keyboard.press('End');
  await expectReachable(confirm);
  await page.keyboard.press('Home');
  await expectReachable(close);
  await expect(title).toBeInViewport({ ratio: 1 });
  await wheelAcrossPaper(page, panel, 1);
  await pressAtCenter(page, confirm);
  await expect(panel.getByRole('status')).toHaveText('Confirmed');
  await wheelAcrossPaper(page, panel, -1);
  await expect(panel).toHaveJSProperty('scrollTop', 0);
  await expect(title).toBeInViewport({ ratio: 1 });
  expect(await panel.evaluate((node) => node.parentElement!.scrollTop)).toBe(0);
  await pressAtCenter(page, close);
  await expect(opener).toBeFocused();
});
