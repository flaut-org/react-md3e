import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { pauseMotionOnAttributeChange } from '../../../../tests/browser/pause-motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

async function sampleSearchMotion(view: Locator, duration: number) {
  return view.evaluate(async (popup, endTime) => {
    const samples = [];
    const animations = popup.getAnimations({ subtree: true });
    const bar = popup.querySelector('[data-md3-search-bar]')!;
    const results = popup.querySelector('[data-md3-search-results]')!;

    for (let time = 0; time <= endTime; time += 20) {
      for (const animation of animations) {
        animation.currentTime = time;
      }

      const timestamp = await new Promise<number>((resolve) => {
        requestAnimationFrame(resolve);
      });

      samples.push({
        time: timestamp,
        viewport: { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight },
        elements: {
          bar: bar.getBoundingClientRect().toJSON(),
          popup: popup.getBoundingClientRect().toJSON(),
          results: results.getBoundingClientRect().toJSON(),
        },
      });
    }

    animations.forEach((animation) => animation.finish());

    return samples;
  }, duration);
}

test('[SRCH-096] docked Search springs past its open width and settles around the bar center', async ({ page }) => {
  await page.goto('/search');

  const bar = page.getByTestId('controlled-search').locator('[data-md3-search-bar]');
  const view = page.getByRole('dialog', { name: 'Search destinations' });

  await pauseMotionOnAttributeChange(page.locator('body'), 'data-starting-style', {
    value: null,
    selector: '[data-md3-search-view]',
  });
  await bar.getByRole('searchbox').click();
  await expect(view.getByRole('searchbox')).toBeFocused();
  await expect(view).toHaveCSS('overflow', 'visible');

  const frames = await sampleSearchMotion(view, 500);
  const start = frames[0]!.elements.popup;
  const end = frames.at(-1)!.elements.popup;
  const widths = frames.map(({ elements }) => elements.popup.width);

  expect(end.width - start.width).toBeCloseTo(24, 0);
  expect(Math.max(...widths)).toBeGreaterThan(end.width + 1);
  expect(Math.max(...frames.map(({ elements }) => elements.results.height))).toBeGreaterThan(
    frames.at(-1)!.elements.results.height + 1,
  );
  expectSpatialConstraints({ frames, truncated: false }, [
    { id: 'spring', kind: 'range', target: 'popup', metric: 'width', min: start.width, max: end.width + 3 },
    { id: 'viewport', kind: 'containment', target: 'popup', boundary: 'viewport' },
  ]);

  for (const { elements } of frames) {
    expect(elements.popup.x + elements.popup.width / 2).toBeCloseTo(start.x + start.width / 2, 0);
  }
});

test('[SRCH-097] scrolling during dismissal returns the input to its moving anchor', async ({ page }) => {
  await page.goto('/search');

  const bar = page.getByTestId('controlled-search').locator('[data-md3-search-bar]');
  const view = page.getByRole('dialog', { name: 'Search destinations' });

  await bar.getByRole('searchbox').click();
  await expect(view.getByRole('searchbox')).toBeFocused();
  await view.evaluate((node) => Promise.all(node.getAnimations().map((animation) => animation.finished)));
  await pauseMotionOnAttributeChange(view, 'data-ending-style');
  await page.mouse.click(8, 8);
  await expect(view).toHaveAttribute('data-ending-style');
  await expect(bar).toBeHidden();

  const before = (await bar.boundingBox())!;

  await bar.evaluate((node) => {
    document.addEventListener(
      'scroll',
      () => {
        requestAnimationFrame(() => {
          node.setAttribute('data-first-scroll-frame', getComputedStyle(node).visibility);
        });
      },
      { once: true },
    );
  });

  await page.mouse.wheel(0, 100);
  await expect(bar).toHaveAttribute('data-first-scroll-frame', 'visible');
  expect((await bar.boundingBox())!.y).toBeLessThan(before.y);
  await expect(view).toHaveCount(0);
  await expect(bar.getByRole('searchbox')).not.toBeFocused();
});

test('[SRCH-098] full-screen Search stays between the source bar and the viewport throughout both transitions', async ({
  page,
}) => {
  for (const [width, name] of [
    [1728, 'Fullscreen search'],
    [390, 'Search destinations'],
  ] as const) {
    await page.setViewportSize({ width, height: 858 });
    await page.goto('/search');

    const input = page.getByRole('searchbox', { name, exact: true });
    const view = page.getByRole('dialog', { name, exact: true });
    const bar = input.locator('..');

    await input.evaluate((node) => node.scrollIntoView({ block: 'center' }));

    const origin = (await bar.boundingBox())!;

    await pauseMotionOnAttributeChange(page.locator('body'), 'data-starting-style', {
      value: null,
      selector: '[data-md3-search-view]',
    });
    await input.click();
    await expect(view.getByRole('searchbox')).toBeFocused();
    await expect(view).not.toHaveAttribute('data-starting-style');

    const opening = await sampleSearchMotion(view, 760);

    await pauseMotionOnAttributeChange(view, 'data-ending-style');
    await page.keyboard.press('Escape');
    await expect(view).toHaveAttribute('data-ending-style');

    const closing = await sampleSearchMotion(view, 760);

    for (const frames of [opening, closing]) {
      expectSpatialConstraints({ frames, truncated: false }, [
        { id: 'screen', kind: 'containment', target: 'popup', boundary: 'viewport' },
        { id: 'unclipped field', kind: 'containment', target: 'bar', boundary: 'popup' },
        { id: 'bar top', kind: 'range', target: 'bar', metric: 'y', min: 0, max: origin.y },
        { id: 'bar left', kind: 'range', target: 'bar', metric: 'x', min: 0, max: origin.x },
        { id: 'bar width', kind: 'range', target: 'bar', metric: 'width', min: origin.width, max: width },
      ]);
      expect(frames.some(({ elements }) => elements.popup.height > origin.height && elements.popup.height < 858)).toBe(
        true,
      );
    }

    for (const frame of [opening[0]!, closing.at(-1)!]) {
      expect(frame.elements.bar).toMatchObject(origin);
    }

    await expect(view).toHaveCount(0);
    await expect(input).toBeFocused();
    expect(await bar.boundingBox()).toEqual(origin);
  }
});
