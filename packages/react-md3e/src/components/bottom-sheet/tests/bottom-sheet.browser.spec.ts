import { devices, expect, test } from '@playwright/test';
import { readCss } from '../../../../tests/browser/css-assets';
import { bottomSheetClasses } from '../bottom-sheet.classes';
import { bottomSheetTokens } from '../bottom-sheet.tokens';

test('BottomSheet traps focus, restores its trigger and retains form state after close', async ({ page }) => {
  await page.goto('/essentials');

  const trigger = page.getByRole('button', { name: 'Open passengers', exact: true });

  await trigger.click();

  const sheet = page.getByRole('dialog', { name: 'Passengers', exact: true });
  const note = sheet.getByLabel('Passenger note', { exact: true });

  await expect(sheet).toHaveAttribute('aria-modal', 'true');
  await expect(note).toBeFocused();
  await note.fill('Retained edit');
  await sheet.getByRole('button', { name: 'Done passengers', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect.poll(() => sheet.evaluate((node) => node.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(sheet).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.getByTestId('sheet-reason')).toHaveText('escapeKeyDown');
  await trigger.click();
  await expect(note).toHaveValue('Retained edit');
  await sheet.getByRole('button', { name: 'Close sheet', exact: true }).click();
  await expect(sheet).not.toBeVisible();
  await expect(page.getByTestId('sheet-reason')).toHaveText('closeButtonClick');
});

test.describe('BottomSheet virtual keyboard', () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    userAgent: devices['iPhone 15 Pro Max'].userAgent,
    viewport: { width: 390, height: 844 },
  });

  test('[BSK-001] tapping a focused BottomSheet input requests the iOS keyboard again after native dismissal', async ({
    page,
  }) => {
    await page.goto('/essentials');
    await page.getByRole('button', { name: 'Open passengers', exact: true }).tap();

    const sheet = page.getByRole('dialog', { name: 'Passengers', exact: true });
    const note = sheet.getByRole('textbox', { name: 'Passenger note' });

    await note.tap();
    await note.fill('Window');
    await expect(note).toBeFocused();

    // Playwright has no OS keyboard. A full viewport with the input still focused
    // models native dismissal. On iOS 27 a blur/focus pair alone cannot reopen it.
    const activation = await note.evaluateHandle((input) => {
      const focus = input.focus.bind(input);
      const result = { refocused: false };

      input.addEventListener(
        'touchend',
        (event) => {
          Object.assign(input, {
            focus(options?: FocusOptions) {
              if (event.eventPhase !== Event.NONE && document.activeElement === input && options?.preventScroll) {
                result.refocused = true;
              }

              focus(options);
            },
          });
        },
        { once: true },
      );

      return result;
    });

    await note.tap();
    expect(await activation.evaluate(({ refocused }) => refocused)).toBe(true);
    await activation.dispose();
    await expect(note).toBeFocused();
    await expect(note).toHaveValue('Window');
    await page.keyboard.press('End');
    await page.keyboard.insertText(' seat');
    await expect(note).toHaveValue('Window seat');
  });
});

test('BottomSheet composes nested panels and returns focus to the parent without dismissing it', async ({ page }) => {
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Open passengers', exact: true }).click();
  await page
    .getByRole('dialog', { name: 'Passengers', exact: true })
    .getByRole('button', { name: 'Nested settings', exact: true })
    .click();

  const nested = page.getByRole('dialog', { name: 'Nested settings', exact: true });

  await expect(nested).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nested).not.toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Passengers', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Nested settings', exact: true })).toBeFocused();
});

test('BottomSheet vetoes Escape/backdrop close, supports custom portals and compact viewports', async ({ page }) => {
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Protected passengers', exact: true }).click();

  const protectedSheet = page.getByRole('dialog', { name: 'Protected passengers', exact: true });

  await page.keyboard.press('Escape');
  await expect(protectedSheet).toBeVisible();
  await page
    .locator('[data-md3-sheet-backdrop]')
    .last()
    .click({ position: { x: 5, y: 5 }, force: true });
  await expect(protectedSheet).toBeVisible();
  await protectedSheet.getByRole('button', { name: 'Allow dismissal', exact: true }).click();
  await page
    .locator('[data-md3-sheet-backdrop]')
    .last()
    .click({ position: { x: 5, y: 5 }, force: true });
  await expect(protectedSheet).not.toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Custom sheet', exact: true }).click();

  const sheet = page.getByTestId('sheet-custom-container').getByRole('dialog', { name: 'Custom sheet', exact: true });

  await expect(sheet).toBeVisible();
  await expect.poll(() => sheet.evaluate((node) => node.getBoundingClientRect().width)).toBe(390);
  await expect(sheet.locator('[data-md3-sheet-handle] > span')).toHaveCSS('width', '32px');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(sheet).toHaveCSS('transition-duration', '0s');
});

test('a drag on the BottomSheet handle dismisses with the swipe reason', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Open passengers', exact: true }).click();

  const sheet = page.getByRole('dialog', { name: 'Passengers', exact: true });
  const handle = sheet.locator('[data-md3-sheet-handle]');

  await expect(sheet).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');

  const box = (await handle.boundingBox())!;

  await page.mouse.move(box.x + box.width / 2, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, Math.min(840, box.y + 400), { steps: 12 });
  await page.mouse.up();
  await expect(sheet).not.toBeVisible();
  await expect(page.getByTestId('sheet-reason')).toHaveText('swipe');
});

test('[BSW-001] modal BottomSheet stays centered at the bottom and caps its default width at 640px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'Open passengers', exact: true }).click();

  const paper = page.getByRole('dialog', { name: 'Passengers', exact: true });
  const handle = paper.locator(`.${bottomSheetClasses.dragHandle}`);
  const indicator = paper.locator(`.${bottomSheetClasses.dragHandleIndicator}`);

  await expect(paper).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  await expect(paper).toHaveCSS('width', '390px');
  await expect(paper).toHaveCSS('max-height', '772px');
  await expect(paper).toHaveCSS('border-start-start-radius', '28px');
  await expect(handle).toHaveCSS('height', '48px');
  await expect(indicator).toHaveCSS('width', '32px');
  await expect(indicator).toHaveCSS('height', '4px');

  const compact = (await paper.boundingBox())!;

  expect(Math.abs(compact.x)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(compact.y + compact.height - 844)).toBeLessThanOrEqual(0.5);

  for (const [width, expectedWidth] of [
    [640, 640],
    [641, 529],
    [751, 639],
    [752, 640],
    [753, 640],
    [800, 640],
    [1200, 640],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await expect(paper).toHaveCSS('width', `${expectedWidth}px`);
    await expect(paper).toHaveCSS('max-height', width === 640 ? '828px' : '844px');

    const box = (await paper.boundingBox())!;

    expect(Math.abs(box.x - (width - expectedWidth) / 2)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(box.y + box.height - 900)).toBeLessThanOrEqual(0.5);
  }

  await paper.evaluate((node, token) => node.style.setProperty(token, '800px'), bottomSheetTokens.width);
  await expect(paper).toHaveCSS('width', '800px');
});

test('BS-CSS-04/07 native hooks and ancestor tokens preserve physical portal scope', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/essentials');

  const trigger = page.getByRole('button', { name: 'Open passengers', exact: true });

  await expect(trigger).toHaveClass(new RegExp(bottomSheetClasses.trigger));
  await trigger.evaluate(
    (node, token) => node.style.setProperty(token, 'rgb(1, 2, 3)'),
    bottomSheetTokens.containerColor,
  );
  await trigger.click();

  const paper = page.getByRole('dialog', { name: 'Passengers', exact: true });
  const portal = page.locator(`.${bottomSheetClasses.root}.${bottomSheetClasses.portal}`).filter({ has: paper });
  const backdrop = portal.locator(`.${bottomSheetClasses.backdrop}`);

  await expect(paper).not.toHaveCSS('background-color', 'rgb(1, 2, 3)');
  await expect(portal).toHaveClass(new RegExp(bottomSheetClasses.modal));
  await expect(portal).not.toHaveClass(new RegExp(bottomSheetClasses.docked));

  for (const key of [
    'viewport',
    'paper',
    'dragHandle',
    'dragHandleIndicator',
    'header',
    'headerContent',
    'closeButton',
    'closeIcon',
    'content',
    'actions',
  ] as const) {
    await expect(portal.locator(`.${bottomSheetClasses[key]}`)).toHaveCount(1);
  }

  await portal.evaluate((node, tokens) => {
    const values = {
      [tokens.zIndex]: '1450',
      [tokens.backdropColor]: 'rgb(11, 22, 33)',
      [tokens.width]: '300px',
      [tokens.maxHeight]: '420px',
      [tokens.borderRadius]: '19px',
      [tokens.containerColor]: 'rgb(21, 31, 41)',
      [tokens.color]: 'rgb(231, 241, 251)',
      [tokens.fontFamily]: 'serif',
      [tokens.fontSize]: '18px',
      [tokens.lineHeight]: '26px',
      [tokens.fontWeight]: '500',
      [tokens.letterSpacing]: '1px',
      [tokens.dragHandleHeight]: '50px',
      [tokens.dragHandleIndicatorWidth]: '44px',
      [tokens.dragHandleIndicatorHeight]: '6px',
      [tokens.dragHandleIndicatorBorderRadius]: '3px',
      [tokens.dragHandleIndicatorColor]: 'rgb(190, 200, 210)',
      [tokens.dragHandleIndicatorOpacity]: '0.7',
      [tokens.headerGap]: '14px',
      [tokens.headerPadding]: '12px 18px 0',
      [tokens.contentPadding]: '18px',
      [tokens.actionsGap]: '10px',
      [tokens.actionsPadding]: '12px 18px 18px',
    };

    for (const [name, value] of Object.entries(values)) {
      node.style.setProperty(name, value);
    }
  }, bottomSheetTokens);
  await expect(portal).toHaveCSS('z-index', '1450');
  await expect(backdrop).toHaveCSS('background-color', 'rgb(11, 22, 33)');
  await expect(paper).toHaveCSS('width', '300px');
  await expect(paper).toHaveCSS('max-height', '420px');
  await expect(paper).toHaveCSS('border-start-start-radius', '19px');
  await expect(paper).toHaveCSS('background-color', 'rgb(21, 31, 41)');
  await expect(paper).toHaveCSS('color', 'rgb(231, 241, 251)');
  await expect(paper).toHaveCSS('font-family', 'serif');
  await expect(paper).toHaveCSS('font-size', '18px');
  await expect(paper).toHaveCSS('line-height', '26px');
  await expect(paper).toHaveCSS('font-weight', '500');
  await expect(paper).toHaveCSS('letter-spacing', '1px');
  await expect(paper.locator(`.${bottomSheetClasses.dragHandle}`)).toHaveCSS('height', '50px');

  const indicator = paper.locator(`.${bottomSheetClasses.dragHandleIndicator}`);

  await expect(indicator).toHaveCSS('width', '44px');
  await expect(indicator).toHaveCSS('height', '6px');
  await expect(indicator).toHaveCSS('border-radius', '3px');
  await expect(indicator).toHaveCSS('background-color', 'rgb(190, 200, 210)');
  await expect(indicator).toHaveCSS('opacity', '0.7');
  await expect(paper.locator(`.${bottomSheetClasses.header}`)).toHaveCSS('gap', '14px');
  await expect(paper.locator(`.${bottomSheetClasses.header}`)).toHaveCSS('padding', '12px 18px 0px');
  await expect(paper.locator(`.${bottomSheetClasses.content}`)).toHaveCSS('padding', '18px');
  await expect(paper.locator(`.${bottomSheetClasses.actions}`)).toHaveCSS('gap', '10px');
  await expect(paper.locator(`.${bottomSheetClasses.actions}`)).toHaveCSS('padding', '12px 18px 18px');
  await indicator.evaluate(
    (node, token) => node.style.setProperty(token, '28px'),
    bottomSheetTokens.dragHandleIndicatorWidth,
  );
  await paper.evaluate(
    (node, token) => node.style.setProperty(token, 'rgb(51, 61, 71)'),
    bottomSheetTokens.containerColor,
  );
  await expect(indicator).toHaveCSS('width', '28px');
  await expect(paper).toHaveCSS('background-color', 'rgb(51, 61, 71)');
  await expect(backdrop).toHaveCSS('background-color', 'rgb(11, 22, 33)');
  await page.screenshot({ path: testInfo.outputPath('bottom-sheet-token-scope.png'), fullPage: true });
});

test('BS-CSS-04 a single ordinary class wins before or after the complete emitted library CSS', async ({ page }) => {
  const libraryCss = readCss(new URL('../../../../dist/bottom-sheet.css', import.meta.url));

  for (const order of ['before', 'after']) {
    await page.goto('/essentials');
    await page.getByRole('button', { name: 'Open passengers', exact: true }).click();

    const paper = page.getByRole('dialog', { name: 'Passengers', exact: true });
    const applicationCss =
      '.bottom-sheet-single-override { background: rgb(21, 31, 41); color: rgb(231, 241, 251); inline-size: 290px; border-radius: 9px; }';

    await page.addStyleTag({
      content: order === 'before' ? `${applicationCss}\n${libraryCss}` : `${libraryCss}\n${applicationCss}`,
    });
    await paper.evaluate((node) => node.classList.add('bottom-sheet-single-override'));
    await expect(paper).toHaveCSS('background-color', 'rgb(21, 31, 41)');
    await expect(paper).toHaveCSS('color', 'rgb(231, 241, 251)');
    await expect(paper).toHaveCSS('width', '290px');
    await expect(paper).toHaveCSS('border-radius', '9px');
  }
});
