import { expect, test } from '@playwright/test';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import { accordionClasses } from '../accordion.classes';

test('[ACC-021] both gutters of a middle accordion interpolate on expansion and collapse', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/iframe.html?id=components-accordion--controlled&viewMode=story');

  const first = page.getByRole('button', { name: 'Baggage', exact: true });
  const middle = page.getByRole('button', { name: 'Seat selection', exact: true });
  const root = `.${accordionClasses.root}`;
  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  await page.waitForLoadState('networkidle');
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect
    .poll(() =>
      page
        .locator(root)
        .first()
        .evaluate((node) => node.getAnimations({ subtree: true }).length),
    )
    .toBe(0);

  for (const expanded of [true, false]) {
    await middle.focus();

    const recorder = await recordMotion(
      page,
      { first: root, middle: `${root} + ${root}`, last: `${root} + ${root} + ${root}` },
      240,
      'keydown',
    );

    await page.keyboard.press('Enter');
    await page.evaluate(async (selector) => {
      const node = document.querySelectorAll(selector)[1]!;

      await new Promise(requestAnimationFrame);
      await Promise.all(node.getAnimations().map((animation) => animation.finished));
      await new Promise(requestAnimationFrame);
    }, root);

    const motion = await recorder.stop(testInfo, expanded ? 'expand-middle' : 'collapse-middle');

    await expect(middle).toHaveAttribute('aria-expanded', String(expanded));
    expectSpatialConstraints(
      motion,
      [
        { id: 'ACC-021-above', kind: 'gap', target: 'first', other: 'middle', axis: 'y', min: 0, max: 17 },
        { id: 'ACC-021-below', kind: 'gap', target: 'middle', other: 'last', axis: 'y', min: 0, max: 17 },
      ],
      { maxFrameGapMs: 50, minSamples: 3 },
    );

    for (const [a, b] of [
      ['first', 'middle'],
      ['middle', 'last'],
    ] as const) {
      const gaps = motion.frames.map(({ elements }) => elements[b]!.y - elements[a]!.y - elements[a]!.height);
      const interior = new Set(gaps.filter((value) => value > 0.5 && value < 15.5).map(Math.round));

      expect(gaps[0]).toBeCloseTo(expanded ? 0 : 16, 1);
      expect(gaps.at(-1)).toBeCloseTo(expanded ? 16 : 0, 1);

      if (reduced) {
        expect(interior.size).toBe(0);
      } else {
        expect(interior.size).toBeGreaterThanOrEqual(3);
        expect(gaps.some((gap) => gap > 0.5 && gap < 8)).toBe(true);
      }
    }
  }
});
