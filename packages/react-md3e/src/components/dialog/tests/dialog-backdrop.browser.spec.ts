import { expect, test } from '@playwright/test';
import type { ElementHandle, Page } from '@playwright/test';
import { dialogClasses } from '../dialog.classes';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

const storybook = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6106';

type NativeElement = ElementHandle<HTMLElement | SVGElement>;

async function settled(paper: NativeElement) {
  await paper.evaluate(async (node) => {
    // Retargeting can cancel a captured CSS transition and replace it on the next frame.
    // Cancellation is not completion: resample until the replacement also settles.
    let running = true;

    while (running) {
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });

      const animations = node.getAnimations().filter((animation) => animation.playState === 'running');

      running = animations.length > 0;
      await Promise.allSettled(animations.map((animation) => animation.finished));
    }
  });
}

async function inspectExit(page: Page, paper: NativeElement, target: NativeElement) {
  return page.evaluate(
    ({ popup, opener, classes }) => {
      const backdrop = popup.closest(`.${classes.root}`)!.querySelector(`:scope > .${classes.backdrop}`)!;
      const box = opener.getBoundingClientRect();
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;

      return {
        connected: popup.isConnected,
        closed: popup.hasAttribute('data-closed'),
        ending: popup.hasAttribute('data-ending-style'),
        running: popup.getAnimations().some((animation) => animation.playState === 'running'),
        pointerEvents: getComputedStyle(backdrop).pointerEvents,
        targetHit: opener.contains(document.elementFromPoint(x, y)),
        x,
        y,
      };
    },
    { popup: paper, opener: target, classes: dialogClasses },
  );
}

for (const scheme of ['expressive', 'standard']) {
  for (const dismissal of ['Escape', 'Cancel']) {
    test.describe(`${scheme} ${dismissal}`, () => {
      test('[DLG-103] the exiting backdrop permits a raw-click reopen', async ({ page }, testInfo) => {
        await page.goto(
          `${storybook}/iframe.html?id=components-dialog--playground&viewMode=story&globals=motionScheme:${scheme}`,
        );

        const trigger = page.getByRole('button', { name: 'Open dialog', exact: true });
        const target = await trigger.elementHandle();

        await trigger.click();

        const dialog = page.getByRole('alertdialog', { name: 'Save this collection?' });
        const paper = await dialog.elementHandle();

        await settled(paper);

        const recorder = await recordMotion(
          page,
          {
            paper: `.${dialogClasses.paper}`,
            backdrop: `.${dialogClasses.backdrop}`,
          },
          360,
          dismissal === 'Escape' ? 'keydown' : 'pointerdown',
        );

        if (dismissal === 'Escape') {
          await page.keyboard.press('Escape');
        } else {
          await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
        }

        await page.waitForFunction((node) => node.hasAttribute('data-closed'), paper);

        if (dismissal === 'Escape') {
          await page.waitForFunction((node) => {
            const opacity = Number(getComputedStyle(node).opacity);

            return opacity > 0 && opacity < 1;
          }, paper);
        } else {
          // Reproduce the invisible-scrim window, not just the beginning of the fade.
          await page.waitForFunction(
            (classes) => getComputedStyle(document.querySelector(`.${classes.backdrop}`)!).opacity === '0',
            dialogClasses,
          );
        }

        const exit = await inspectExit(page, paper, target);

        // Raw hardware input does not retry or wait until the exiting popup unmounts.
        await page.mouse.click(exit.x, exit.y);
        expect(exit).toMatchObject({
          connected: true,
          closed: true,
          ending: true,
          running: true,
          pointerEvents: 'none',
          targetHit: true,
        });
        await expect(dialog).toHaveAttribute('data-open', '');
        expect(await paper.evaluate((node) => node.isConnected && node.hasAttribute('data-open'))).toBe(true);
        await settled(paper);
        await expect(dialog).toHaveCSS('opacity', '1');
        await expect(page.locator(`.${dialogClasses.backdrop}`)).toHaveCSS('pointer-events', 'auto');

        const recording = await recorder.stop(testInfo, 'exit-reopen');

        expect(recording.frames.some((frame) => (frame.elements.paper?.animations ?? 0) > 0)).toBe(true);
        expect(
          recording.frames.some((frame) => {
            const opacity = frame.elements.paper?.opacity;

            return opacity !== undefined && opacity > 0 && opacity < 1;
          }),
        ).toBe(true);
        expectSpatialConstraints(recording, [
          { id: 'paper-in-viewport', kind: 'containment', target: 'paper', boundary: 'viewport' },
          ...(['left', 'right', 'top', 'bottom'] as const).map((edge) => ({
            id: `scrim-${edge}`,
            kind: 'attachment' as const,
            target: 'backdrop',
            boundary: 'viewport',
            edge,
          })),
        ]);
        await page.screenshot({ path: testInfo.outputPath('reopened-dialog.png'), animations: 'allow' });
      });
    });
  }
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(reducedMotion, () => {
    test('[DLG-104] closed keepMounted backdrop releases input and retains the field', async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto(`${storybook}/iframe.html?id=components-dialog--keep-mounted&viewMode=story`);

      const trigger = page.getByRole('button', { name: 'Open dialog', exact: true });
      const target = await trigger.elementHandle();
      const backdrop = page.locator(`.${dialogClasses.backdrop}`);

      await expect(backdrop).toHaveAttribute('data-closed', '');
      await expect(backdrop).toHaveCSS('pointer-events', 'none');
      await trigger.click();

      const dialog = page.getByRole('alertdialog', { name: 'Save this collection?' });
      const paper = await dialog.elementHandle();
      const field = await dialog.getByLabel('Collection name').elementHandle();

      await dialog.getByLabel('Collection name').fill('Retained journey');
      await settled(paper);
      await page.keyboard.press('Escape');
      await expect(backdrop).toHaveAttribute('hidden', '');

      const closed = await inspectExit(page, paper, target);

      await page.mouse.click(closed.x, closed.y);
      expect(closed).toMatchObject({ connected: true, closed: true, pointerEvents: 'none', targetHit: true });
      await expect(dialog).toHaveAttribute('data-open', '');
      expect(await field.evaluate((node) => node.isConnected && (node as HTMLInputElement).value)).toBe(
        'Retained journey',
      );
    });
  });
}

test('[DLG-105] closing a nested child releases its parent opener but not the application', async ({ page }) => {
  await page.goto(`${storybook}/iframe.html?id=components-dialog--nested-dialogs&viewMode=story`);

  const outerTrigger = page.getByRole('button', { name: 'Open dialog', exact: true });
  const applicationTarget = await outerTrigger.elementHandle();

  await outerTrigger.click();

  const parent = page.getByRole('alertdialog', { name: 'Save this collection?' });
  const parentPaper = await parent.elementHandle();
  const childTrigger = parent.getByRole('button', { name: 'Review discard confirmation' });
  const target = await childTrigger.elementHandle();

  await childTrigger.click();

  const child = page.getByRole('alertdialog', { name: 'Discard changes?' });
  const paper = await child.elementHandle();

  await settled(paper);
  await page.keyboard.press('Escape');
  await page.waitForFunction((node) => node.hasAttribute('data-closed'), paper);

  const exit = await inspectExit(page, paper, target);
  const applicationHit = await applicationTarget.evaluate((node) => {
    const box = node.getBoundingClientRect();

    return node.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  });

  await page.mouse.click(exit.x, exit.y);
  expect(exit).toMatchObject({ connected: true, closed: true, running: true, pointerEvents: 'none', targetHit: true });
  expect(applicationHit).toBe(false);
  await expect(child).toHaveAttribute('data-open', '');
  expect(await paper.evaluate((node) => node.isConnected && node.hasAttribute('data-open'))).toBe(true);
  expect(await parentPaper.evaluate((node) => node.isConnected && node.hasAttribute('data-open'))).toBe(true);
  await expect(page.locator(`.${dialogClasses.backdrop}`).first()).toHaveCSS('pointer-events', 'auto');
});

test('[DLG-106] vetoed Escape and outside requests retain the open scrim and editing focus', async ({ page }) => {
  await page.goto(`${storybook}/iframe.html?id=components-dialog--vetoed-dismissal&viewMode=story`);

  const trigger = page.getByRole('button', { name: 'Open dialog', exact: true });
  const target = await trigger.elementHandle();

  await trigger.click();

  const dialog = page.getByRole('dialog', { name: 'Save this collection?' });
  const paper = await dialog.elementHandle();
  const backdrop = page.locator(`.${dialogClasses.backdrop}`);
  const field = dialog.getByLabel('Collection name');

  await settled(paper);
  await field.fill('Journey');
  await page.keyboard.press('Escape');
  await page.mouse.click(5, 5);
  await expect(field).toBeFocused();
  await page.keyboard.type('Z');
  await expect(field).toHaveValue('JourneyZ');
  await expect(backdrop).toHaveAttribute('data-open', '');
  await expect(backdrop).not.toHaveAttribute('data-closed', '');
  await expect(backdrop).toHaveCSS('pointer-events', 'auto');

  const state = await inspectExit(page, paper, target);

  expect(state).toMatchObject({ connected: true, closed: false, pointerEvents: 'auto', targetHit: false });
});
