import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { dialogContentClasses } from '../dialog-content.classes';
import { dialogActionsClasses } from '../../dialog-actions/dialog-actions.classes';

const storybook = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6106';
const longStory = `${storybook}/iframe.html?id=components-dialog--long-content&viewMode=story`;

test('[DLG-107] overflowing dialog text is keyboard scrollable with pinned actions and contained focus', async ({
  page,
  browserName,
}) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';

  await page.setViewportSize({ width: 1000, height: 720 });
  await page.goto(longStory);

  const opener = page.getByRole('button', { name: 'Open dialog' });
  const dialog = page.getByRole('alertdialog');
  const title = dialog.getByRole('heading');
  const body = dialog.locator(`.${dialogContentClasses.root}`);
  const last = body.getByText('Journey 20:');
  const actions = dialog.locator(`.${dialogActionsClasses.root}`);
  const cancel = actions.getByRole('button', { name: 'Cancel' });
  const save = actions.getByRole('button', { name: 'Save collection' });

  await expect(opener).toBeVisible();
  await page.keyboard.press(tab);
  await expect(opener).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(cancel).toBeFocused();
  await dialog.evaluate((node) => Promise.all(node.getAnimations().map((animation) => animation.finished)));
  await expect(last).not.toBeInViewport();
  await page.keyboard.press(tab);
  await expect(save).toBeFocused();
  await page.keyboard.press(tab);
  await expect(body).toBeFocused();

  const before = await Promise.all([title.boundingBox(), actions.boundingBox()]);

  await expect(body).toHaveJSProperty('scrollTop', 0);
  await page.keyboard.press('End');
  await expect(last).toBeInViewport({ ratio: 1 });
  expect(await body.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
  await expect(body).toBeFocused();
  await expect(title).toBeInViewport({ ratio: 1 });
  await expect(actions).toBeInViewport({ ratio: 1 });
  expect(await Promise.all([title.boundingBox(), actions.boundingBox()])).toEqual(before);
  await page.keyboard.press(`Shift+${tab}`);
  await expect(save).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(cancel).toBeFocused();
  await page.keyboard.press(`Shift+${tab}`);
  await expect(body).toBeFocused();
  expect((await new AxeBuilder({ page }).include('[role="alertdialog"]').analyze()).violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
});

test('[DLG-107] only overflowing paper bodies get a default Tab stop and explicit tabindex wins', async ({ page }) => {
  await page.goto(`${longStory}&args=keepMounted:true`);

  const opener = page.getByRole('button', { name: 'Open dialog' });
  const dialog = page.getByRole('alertdialog');
  const body = dialog.locator(`.${dialogContentClasses.root}`);

  await opener.press('Enter');
  await expect(body).toHaveAttribute('tabindex', '0');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await opener.press('Enter');
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await expect(body).toHaveAttribute('tabindex', '0');
  await page.setViewportSize({ width: 1200, height: 2200 });
  await expect(body).not.toHaveAttribute('tabindex');
  await page.setViewportSize({ width: 390, height: 600 });
  await expect(body).toHaveAttribute('tabindex', '0');
  await body.evaluate((node) => node.setAttribute('tabindex', '-1'));
  await page.setViewportSize({ width: 1200, height: 2200 });
  await expect.poll(() => body.evaluate((node) => node.scrollHeight === node.clientHeight)).toBe(true);
  await expect(body).toHaveAttribute('tabindex', '-1');
  await page.setViewportSize({ width: 390, height: 600 });
  await expect.poll(() => body.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
  await expect(body).toHaveAttribute('tabindex', '-1');
});

test('[DLG-107] full-screen keyboard scrolling keeps the close button and actions visible', async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${longStory}&args=fullScreen:true;scroll:body`);

  const dialog = page.getByRole('dialog');
  const close = dialog.getByRole('button', { name: 'Close dialog' });
  const body = dialog.locator(`.${dialogContentClasses.root}`);
  const actions = dialog.locator(`.${dialogActionsClasses.root}`);

  await page.getByRole('button', { name: 'Open dialog' }).press('Enter');
  await expect(close).toBeFocused();
  await expect(body).toHaveAttribute('tabindex', '0');
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(body).toBeFocused();
  await page.keyboard.press('End');
  await expect(body.getByText('Journey 20:')).toBeInViewport({ ratio: 1 });
  await expect(close).toBeInViewport({ ratio: 1 });
  await expect(actions).toBeInViewport({ ratio: 1 });
});
