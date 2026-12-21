import { checkboxClasses, checkboxTokens } from '@flaut-travel/react-md3e/checkbox';
import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

async function sampleMark(box: Locator, time: number) {
  await box.evaluate((node, position) => {
    for (const animation of node.getAnimations({ subtree: true })) {
      animation.currentTime = position;
    }
  }, time);

  const image = await box.screenshot({ scale: 'css', animations: 'allow' });

  await test.info().attach(`mark-${time}ms.png`, { body: image, contentType: 'image/png' });

  return box.evaluate(async (_, png) => {
    const bitmap = new Image();

    bitmap.src = `data:image/png;base64,${png}`;
    await bitmap.decode();

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;

    context.drawImage(bitmap, 0, 0);

    const { width, height } = bitmap;
    const pixels = context.getImageData(0, 0, width, height).data;
    const ink = [];

    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i]! > 160 && pixels[i + 1]! < 90 && pixels[i + 2]! < 90) {
        ink.push((i / 4) % width);
      }
    }

    return { left: Math.min(...ink), right: Math.max(...ink), fillRed: context.getImageData(4, 4, 1, 1).data[0]! };
  }, image.toString('base64'));
}

async function pauseOnCheck(control: Locator) {
  await control.evaluate((node) => {
    const observer = new MutationObserver(() => {
      for (const animation of node.getAnimations({ subtree: true })) {
        animation.pause();
        animation.currentTime = 0;
      }

      observer.disconnect();
    });

    observer.observe(node, { attributeFilter: ['aria-checked'] });
  });
}

test('[CHK-001] a checkbox draws the left stroke before the tip as the box fills', async ({ page }) => {
  await page.goto('/selection-controls');

  const control = page.getByRole('checkbox', { name: 'Without ripple' });
  const box = control.locator(`.${checkboxClasses.indicator}`);

  await control.evaluate((node, tokens) => {
    node.setAttribute('dir', 'rtl');
    node.style.setProperty(tokens.indicatorSize, '36px');
    node.style.setProperty(tokens.markColor, 'red');
    node.style.setProperty(tokens.selectedIndicatorColor, 'blue');
  }, checkboxTokens);
  await pauseOnCheck(control);
  await control.click();
  await expect(control).toBeChecked();

  const first = await sampleMark(box, 55);
  const middle = await sampleMark(box, 86);
  const complete = await sampleMark(box, 160);
  const settled = await sampleMark(box, 500);

  expect(first.left).toBe(settled.left);
  expect(first.right).toBeLessThan(18);
  expect(middle.right).toBeGreaterThan(18);
  expect(middle.right).toBeLessThan(complete.right);
  expect(complete.right).toBeGreaterThan(24);
  expect(complete.right).toBe(settled.right);
  expect(first.fillRed).toBeGreaterThan(middle.fillRed);
  expect(middle.fillRed).toBeGreaterThan(settled.fillRed);
  await control.press('Space');
  await expect(control).not.toBeChecked();
  await pauseOnCheck(control);
  await control.press('Space');
  expect((await sampleMark(box, 60)).right).toBeLessThan(middle.right);
  await control.press('Space');
  await expect(control).not.toBeChecked();
  await expect(box.locator('svg')).toHaveCSS('opacity', '0');
  expect(await box.locator('svg').evaluate((node) => node.getAnimations().length)).toBe(0);
});

test('[CHK-001] keyboard activation keeps the box centered and respects static states', async ({ page }, testInfo) => {
  await page.goto('/selection-controls');

  const control = page.getByRole('checkbox', { name: 'Without ripple' });
  const box = control.locator(`.${checkboxClasses.indicator}`);
  const mixed = page.getByRole('checkbox', { name: 'Select all' });

  await expect(mixed).toHaveAttribute('aria-checked', 'mixed');
  await expect(mixed.locator('svg')).toHaveCSS('clip-path', 'none');
  await expect(page.getByRole('checkbox', { name: 'Server checkbox' }).locator('svg')).toHaveCSS('opacity', '1');
  await control.evaluate((node) => node.setAttribute('id', 'draw-test'));
  await control.focus();

  const recorder = await recordMotion(
    page,
    { root: '#draw-test', box: `#draw-test .${checkboxClasses.indicator}`, glyph: '#draw-test svg' },
    360,
    'keydown',
  );

  await page.keyboard.press('Space');
  await expect(control).toBeChecked();
  await box.evaluate(async (node) => {
    await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished));
  });

  const recording = await recorder.stop(testInfo, 'checkbox');

  expectSpatialConstraints(recording, [
    { id: 'left', kind: 'relative', target: 'box', other: 'root', metric: 'x', min: 15, max: 15 },
    { id: 'top', kind: 'relative', target: 'box', other: 'root', metric: 'y', min: 15, max: 15 },
    { id: 'mark', kind: 'containment', target: 'glyph', boundary: 'box' },
  ]);

  for (const mode of [
    { reducedMotion: 'reduce' },
    { reducedMotion: 'no-preference', forcedColors: 'active' },
  ] as const) {
    await page.emulateMedia(mode);
    await control.press('Space');
    await control.press('Space');
    await expect(control).toBeChecked();
    await expect(box.locator('svg')).toHaveCSS('opacity', '1');
    await expect(box.locator('svg')).toHaveCSS('clip-path', 'none');
    expect(await box.locator('svg').evaluate((node) => node.getAnimations().length)).toBe(0);
  }
});
