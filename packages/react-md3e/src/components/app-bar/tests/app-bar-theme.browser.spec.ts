import { expect, test } from '@playwright/test';
import type { Locator, Page, TestInfo } from '@playwright/test';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import { readBackgroundColor } from './read-background-color.helper';

async function recordThemeColors(scope: Locator) {
  return scope.evaluateHandle((root) => {
    const frames: {
      time: number;
      scheme: string;
      scrolled: boolean;
      background: string;
      reference: string;
      image: string;
    }[] = [];
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;

    canvas.width = 1;
    canvas.height = 1;

    const normalize = (color: string) => {
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);

      return [...context.getImageData(0, 0, 1, 1).data].join(',');
    };
    let active = true;
    let frameId = 0;

    const sample = () => {
      const bar = root.querySelector<HTMLElement>('[data-testid="theme-changing-app-bar"]')!;
      const reference = root.querySelector<HTMLElement>('[data-testid="theme-reference"]')!;
      const style = getComputedStyle(bar);

      frames.push({
        time: performance.now(),
        scheme: getComputedStyle(root).colorScheme,
        scrolled: bar.dataset.scrolled === 'true',
        background: normalize(style.backgroundColor),
        reference: normalize(getComputedStyle(reference).backgroundColor),
        image: style.backgroundImage,
      });

      if (active) {
        frameId = requestAnimationFrame(sample);
      }
    };

    sample();

    return {
      frames,
      stop() {
        active = false;
        cancelAnimationFrame(frameId);
        sample();

        return frames;
      },
    };
  });
}

async function checkThemeChanges(
  page: Page,
  testInfo: TestInfo,
  scheme: 'expressive' | 'standard',
  reducedMotion: 'no-preference' | 'reduce',
) {
  await page.emulateMedia({ reducedMotion });
  await page.goto(
    `http://127.0.0.1:6106/iframe.html?id=components-appbar--theme-switching&viewMode=story&globals=motionScheme:${scheme}`,
  );

  const scope = page.getByTestId('app-bar-theme-scope');
  const bar = page.getByTestId('theme-changing-app-bar');
  const nested = page.getByTestId('nested-dark-app-bar');
  const nestedColor = await nested.evaluate((node) => getComputedStyle(node).backgroundColor);

  await expect(bar).toBeVisible();
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);

  for (const scrolled of [false, true]) {
    if (scrolled) {
      await page.getByRole('button', { name: 'Toggle scroll surface' }).click();
      await expect(bar).toHaveAttribute('data-scrolled', 'true');
      await expect
        .poll(() =>
          bar.evaluate((node) => node.getAnimations().filter((animation) => animation.playState === 'running').length),
        )
        .toBe(0);
    }

    const bounds = (await bar.boundingBox())!;

    for (const nextScheme of ['dark', 'light', 'dark', 'light']) {
      const colors = await recordThemeColors(scope);
      const motion = await recordMotion(page, {
        bar: '[data-testid="theme-changing-app-bar"]',
        title: '[data-testid="theme-changing-app-bar"] [data-md3-app-bar-title]',
      });

      await page.getByRole('button', { name: 'Switch theme' }).click();
      await expect(scope).toHaveAttribute('data-color-scheme', nextScheme);
      await page.waitForFunction(
        ({ state, target }) => state.frames.filter((frame) => frame.scheme === target).length >= 18,
        { state: colors, target: nextScheme },
      );

      const frames = await colors.evaluate((state) => state.stop());
      const geometry = await motion.stop(testInfo, `${scrolled}-${nextScheme}-geometry`);

      await colors.dispose();
      await testInfo.attach(`${scrolled}-${nextScheme}-colors.json`, {
        body: JSON.stringify(frames, null, 2),
        contentType: 'application/json',
      });

      expect(frames.filter((frame) => frame.scheme === nextScheme).length).toBeGreaterThan(5);
      expect(
        frames.filter((frame) => frame.background !== frame.reference),
        'AppBar must use the active scheme in the same native frames as its matching Surface',
      ).toEqual([]);
      expectSpatialConstraints(
        geometry,
        (['x', 'y', 'width', 'height'] as const).map((metric) => ({
          id: `AB-THEME-003-${metric}`,
          kind: 'range' as const,
          target: 'bar',
          metric,
          min: bounds[metric],
          max: bounds[metric],
        })),
        { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 5 },
      );
      await expect(nested).toHaveCSS('background-color', nestedColor);
    }
  }

  await page.screenshot({ path: testInfo.outputPath('theme-switching.png'), animations: 'allow' });
}

async function checkScrollSurface(page: Page, testInfo: TestInfo, scheme: 'expressive' | 'standard') {
  await page.goto(
    `http://127.0.0.1:6106/iframe.html?id=components-appbar--theme-switching&viewMode=story&globals=motionScheme:${scheme}`,
  );
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);

  const scope = page.getByTestId('app-bar-theme-scope');
  const bar = page.getByTestId('theme-changing-app-bar');
  const bounds = (await bar.boundingBox())!;

  for (const scrolled of [true, false]) {
    const colors = await recordThemeColors(scope);
    const motion = await recordMotion(page, { bar: '[data-testid="theme-changing-app-bar"]' });

    await page.getByRole('button', { name: 'Toggle scroll surface' }).click();
    await expect(bar).toHaveAttribute('data-scrolled', String(scrolled));
    await page.waitForFunction(
      ({ state, target }) => state.frames.filter((frame) => frame.scrolled === target).length >= 18,
      { state: colors, target: scrolled },
    );

    const frames = await colors.evaluate((state) => state.stop());
    const geometry = await motion.stop(testInfo, `scroll-${scrolled}`);
    const start = frames[0]!.background;
    const end = frames.at(-1)!.background;

    await colors.dispose();
    await testInfo.attach(`scroll-${scrolled}-colors.json`, {
      body: JSON.stringify(frames, null, 2),
      contentType: 'application/json',
    });

    expect(start).not.toBe(end);
    expect(frames.some((frame) => frame.background !== start && frame.background !== end)).toBe(true);
    expect(geometry.frames.some((frame) => frame.elements.bar!.animations > 0)).toBe(true);
    expectSpatialConstraints(
      geometry,
      (['x', 'y', 'width', 'height'] as const).map((metric) => ({
        id: `AB-THEME-008-${metric}`,
        kind: 'range' as const,
        target: 'bar',
        metric,
        min: bounds[metric],
        max: bounds[metric],
      })),
      { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 5 },
    );
  }

  await bar.evaluate((node) => {
    node.style.setProperty('background-color', 'rgb(200, 30, 40)');
  });
  expect(await bar.evaluate(readBackgroundColor)).toBe('rgb(200, 30, 40)');
}

test('[ABT-001] expressive no-preference theme changes stay synchronized without geometry jumps', async ({
  page,
}, testInfo) => {
  await checkThemeChanges(page, testInfo, 'expressive', 'no-preference');
});

test('[ABT-001] expressive reduce theme changes stay synchronized without geometry jumps', async ({
  page,
}, testInfo) => {
  await checkThemeChanges(page, testInfo, 'expressive', 'reduce');
});

test('[ABT-001] standard no-preference theme changes stay synchronized without geometry jumps', async ({
  page,
}, testInfo) => {
  await checkThemeChanges(page, testInfo, 'standard', 'no-preference');
});

test('[ABT-001] standard reduce theme changes stay synchronized without geometry jumps', async ({ page }, testInfo) => {
  await checkThemeChanges(page, testInfo, 'standard', 'reduce');
});

test('[ABT-002] expressive scroll surface changes interpolate without moving the header', async ({
  page,
}, testInfo) => {
  await checkScrollSurface(page, testInfo, 'expressive');
});

test('[ABT-002] standard scroll surface changes interpolate without moving the header', async ({ page }, testInfo) => {
  await checkScrollSurface(page, testInfo, 'standard');
});
