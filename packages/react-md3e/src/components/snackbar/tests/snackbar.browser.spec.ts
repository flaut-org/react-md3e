import { expect, test } from '@playwright/test';
import { snackbarClasses } from '../snackbar.classes';
import { snackbarTokens } from '../snackbar.tokens';
import { buttonTokens } from '../../button/button.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';

test('[SB-101] Snackbar supporting text uses BodyMedium without native heading enlargement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Show notification', exact: true }).click();

  const notice = page.locator(`.${snackbarClasses.content}`).filter({ hasText: 'Travel preferences saved' });
  const message = notice.locator(`.${snackbarClasses.message}`);
  const viewport = page.locator(`.${snackbarClasses.root}`).filter({ has: notice });

  await expect(message).toHaveCSS('font-size', '14px');
  await expect(message).toHaveCSS('line-height', '20px');
  await expect(message).toHaveCSS('font-weight', '400');
  await expect(message).toHaveCSS('margin-block-start', '0px');
  await expect(message).toHaveCSS('margin-block-end', '0px');
  await expect(notice).toHaveCSS('height', '48px');

  const contentColor = await notice.evaluate((element) => getComputedStyle(element).color);

  await expect(message).toHaveCSS('color', contentColor);
  await expect(message).toHaveCSS(
    'font-family',
    await notice.evaluate((element) => getComputedStyle(element).fontFamily),
  );

  await viewport.evaluate((element, tokens) => {
    element.style.setProperty(tokens.fontSize, '28px');
    element.style.setProperty(tokens.lineHeight, '40px');
    element.style.setProperty(tokens.fontWeight, '500');
    element.style.setProperty(tokens.letterSpacing, '0.5px');
  }, snackbarTokens);
  await expect(message).toHaveCSS('font-size', '28px');
  await expect(message).toHaveCSS('line-height', '40px');
  await expect(message).toHaveCSS('font-weight', '500');
  await expect(message).toHaveCSS('letter-spacing', '0.5px');
  await expect(message).toHaveCSS('margin-block-start', '0px');
  await expect(message).toHaveCSS('margin-block-end', '0px');

  const enlarged = await message.boundingBox();

  expect(enlarged).not.toBeNull();
  expect(enlarged?.height).toBeGreaterThanOrEqual(68);
  await notice.getByRole('button', { name: 'Close notification', exact: true }).click();
  await expect(notice).not.toBeVisible();
});

test('[SB-102] Enlarged Snackbar text and actions stay reachable in short viewports', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 256 });
  await page.goto('/essentials');
  await page.addStyleTag({ content: 'html { font-size: 200%; }' });

  const trigger = page.getByRole('button', { name: 'Show notification', exact: true });
  const notice = page.locator(`.${snackbarClasses.content}`).filter({ hasText: 'Travel preferences saved' });
  const message = notice.locator(`.${snackbarClasses.message}`);
  const undo = notice.getByRole('button', { name: 'Undo' });
  const close = notice.getByRole('button', { name: 'Close notification' });

  await trigger.click();
  await expect(message).toHaveCSS('font-size', '28px');
  await expect(message).toHaveCSS('line-height', '40px');
  await expect(notice).toBeInViewport({ ratio: 1 });
  await expect(message).toBeInViewport({ ratio: 1 });
  await expect(undo).toBeInViewport({ ratio: 1 });
  await undo.click();
  await expect(notice).not.toBeVisible();
  await trigger.click();
  await expect(notice).toBeVisible();
  await page.setViewportSize({ width: 320, height: 144 });
  await expect(notice).toBeInViewport({ ratio: 1 });
  expect(await message.evaluate((element) => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(16);

  const scroll = await page.evaluate(() => window.scrollY);

  await page.mouse.move(160, 72);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => notice.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  await expect(undo).toBeInViewport({ ratio: 1 });
  await expect(close).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
  await close.click();
  await expect(notice).not.toBeVisible();
  await expect(page.getByTestId('notice-reason')).toHaveText('closeButtonClick');
});

test('Snackbar announces without taking focus, supports actions and close reasons', async ({ page }) => {
  await page.goto('/essentials');

  const trigger = page.getByRole('button', { name: 'Show notification', exact: true });

  await trigger.click();

  const notice = page.locator('[data-md3-snackbar]').filter({ hasText: 'Travel preferences saved' });

  await expect(notice).toBeVisible();
  await expect(notice).toHaveClass(new RegExp(snackbarClasses.content));
  await expect(notice.locator(`.${snackbarClasses.message}`)).toHaveText('Travel preferences saved');
  await expect(notice.locator(`.${snackbarClasses.action}`)).toBeVisible();
  await expect(notice.locator(`.${snackbarClasses.closeButton}`)).toHaveAttribute('type', 'button');
  await expect(notice.locator(`.${snackbarClasses.closeIcon}`)).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator(`.${snackbarClasses.portal}`).filter({ has: notice })).toContainText(
    'Travel preferences saved',
  );
  await expect(page.locator(`.${snackbarClasses.root}`).filter({ has: notice })).toHaveClass(
    new RegExp(snackbarClasses.anchorBottom),
  );
  await expect(page.locator(`.${snackbarClasses.root}`).filter({ has: notice })).toHaveClass(
    new RegExp(snackbarClasses.anchorCenter),
  );
  await expect(trigger).toBeFocused();
  await expect(
    page.getByRole('region', { name: 'Notifications', exact: true }).filter({ has: notice }),
  ).toHaveAttribute('aria-live', 'polite');
  await notice.getByRole('button', { name: 'Close notification', exact: true }).click();
  await expect(notice).not.toBeVisible();
  await expect(page.getByTestId('notice-reason')).toHaveText('closeButtonClick');
  await trigger.click();
  await notice.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(notice).not.toBeVisible();
});

test('Snackbar inherits root/ancestor tokens and yields to ordinary classes on either side of library CSS', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Show notification', exact: true }).click();

  const notice = page.locator(`.${snackbarClasses.content}`).filter({ hasText: 'Travel preferences saved' });
  const viewport = page.locator(`.${snackbarClasses.root}`).filter({ has: notice });
  const message = notice.locator(`.${snackbarClasses.message}`);
  const actions = notice.locator(`.${snackbarClasses.action}`);
  const close = notice.locator(`.${snackbarClasses.closeButton}`);
  const undo = notice.getByRole('button', { name: 'Undo', exact: true });

  await expect(notice).toBeVisible();
  await page.addStyleTag({
    content: `
      body {
        ${snackbarTokens.containerColor}: rgb(30, 40, 50);
        ${snackbarTokens.color}: rgb(230, 240, 250);
        ${snackbarTokens.actionColor}: rgb(160, 180, 200);
        ${buttonTokens.labelColor}: rgb(10, 110, 90);
        ${iconButtonTokens.iconColor}: rgb(120, 40, 80);
      }
      .${snackbarClasses.root} {
        ${snackbarTokens.viewportGutter}: 24px;
        ${snackbarTokens.viewportOffset}: 28px;
        ${snackbarTokens.minHeight}: 72px;
        ${snackbarTokens.borderRadius}: 13px;
        ${snackbarTokens.padding}: 4px 12px;
        ${snackbarTokens.fontSize}: 18px;
        ${snackbarTokens.lineHeight}: 28px;
        ${snackbarTokens.messagePaddingBlock}: 10px;
        ${snackbarTokens.actionGap}: 14px;
      }
    `,
  });
  await expect(viewport).toHaveCSS('inset-inline-start', '24px');
  await expect(viewport).toHaveCSS('inset-block-end', '28px');
  await expect(notice).toHaveCSS('min-height', '72px');
  await expect(notice).toHaveCSS('border-radius', '13px');
  await expect(notice).toHaveCSS('padding-inline-start', '12px');
  await expect(notice).toHaveCSS('font-size', '18px');
  await expect(notice).toHaveCSS('line-height', '28px');
  await expect(message).toHaveCSS('font-size', '18px');
  await expect(message).toHaveCSS('line-height', '28px');
  await expect(notice).toHaveCSS('color', 'rgb(230, 240, 250)');
  await expect(notice).toHaveCSS('background-color', 'rgb(30, 40, 50)');
  await expect(message).toHaveCSS('padding-block-start', '10px');
  await expect(actions).toHaveCSS('gap', '14px');
  await expect(undo).toHaveCSS('color', 'rgb(10, 110, 90)');
  await expect(close).toHaveCSS('color', 'rgb(120, 40, 80)');

  for (const order of ['before', 'after'] as const) {
    await notice.evaluate((element) => element.classList.add('snackbar-ordinary-override'));
    await page.evaluate((position) => {
      const sheet = document.createElement('style');

      sheet.textContent = '.snackbar-ordinary-override { border-radius: 19px; background-color: rgb(70, 80, 90); }';
      sheet.dataset.snackbarOverride = '';

      if (position === 'before') {
        document.head.prepend(sheet);
      } else {
        document.head.append(sheet);
      }
    }, order);
    await expect(notice).toHaveCSS('border-radius', '19px');
    await expect(notice).toHaveCSS('background-color', 'rgb(70, 80, 90)');
    await page
      .locator('style[data-snackbar-override]')
      .evaluateAll((sheets) => sheets.forEach((sheet) => sheet.remove()));
  }
});

test('Snackbar pauses its remaining timeout on hover and focus, then reports timeout', async ({ page }) => {
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Show timed notification', exact: true }).click();

  const notice = page.locator('[data-md3-snackbar]').filter({ hasText: 'Timed notification' });

  await expect(notice).toBeVisible();
  await notice.hover();
  await page.waitForTimeout(1400);
  await expect(notice).toBeVisible();
  await notice.getByRole('button', { name: 'Close notification', exact: true }).focus();
  await page.getByRole('heading', { level: 1 }).hover();
  await page.waitForTimeout(1400);
  await expect(notice).toBeVisible();
  await page.getByRole('button', { name: 'Show notification', exact: true }).focus();
  await expect(notice).not.toBeVisible({ timeout: 3000 });
  await expect(page.getByTestId('notice-reason')).toHaveText('timeout');
});

test('Snackbar Escape and close actions respect controlled dismissal vetoes', async ({ page }) => {
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Show protected notification', exact: true }).click();

  const notice = page.locator('[data-md3-snackbar]').filter({ hasText: 'Protected notification' });
  const close = notice.getByRole('button', { name: 'Close notification', exact: true });

  await close.click();
  await expect(notice).toBeVisible();
  await close.press('Escape');
  await expect(notice).toBeVisible();
  await page.getByRole('button', { name: 'Hide protected notification', exact: true }).click();
  await expect(notice).not.toBeVisible();
  await page.getByRole('button', { name: 'Show notification', exact: true }).click();

  const ordinary = page.locator('[data-md3-snackbar]').filter({ hasText: 'Travel preferences saved' });

  await ordinary.getByRole('button', { name: 'Close notification', exact: true }).press('Escape');
  await expect(ordinary).not.toBeVisible();
  await expect(page.getByTestId('notice-reason')).toHaveText('escapeKeyDown');
});
