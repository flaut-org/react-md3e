import { waitForControlMotion } from '../../../../tests/browser/ui-quality/assertions';
import { recordMotion, captureFrames } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-153] #153 fieldset-disabled tabs suppress ink and state layers except in the first legend', async ({
  page,
  story,
}, testInfo) => {
  for (const colorScheme of ['light', 'dark']) {
    await story('qa-control-contracts--navigation', { colorScheme });

    const inherited = page.locator('fieldset > .md3e-Tabs-root').getByRole('tab', { name: 'B' });
    const explicit = page.getByRole('tab', { name: 'D' }).first();

    await expect(inherited).toBeDisabled();

    const bounds = (await inherited.boundingBox())!;

    await page.mouse.move(bounds.x + 20, bounds.y + 20);
    await page.mouse.down();
    await page.screenshot({ path: testInfo.outputPath(`${colorScheme}.png`) });
    await expect(inherited).toHaveCSS('color', await explicit.evaluate((n) => getComputedStyle(n).color));
    expect(await inherited.evaluate((n) => getComputedStyle(n, '::before').opacity)).toBe('0');
    await expect(inherited.locator('[data-md3-ripple-ink]')).toHaveCount(0);
    await page.mouse.up();
    await expect(inherited).toHaveAttribute('aria-selected', 'false');

    const legend = page.locator('legend').getByRole('tab', { name: 'B' });

    await legend.click();
    await expect(legend).toHaveAttribute('aria-selected', 'true');
  }
});

test('[BUG-151] #151 fixed secondary ink stays clipped to the row during extreme selections', async ({
  page,
  story,
}, testInfo) => {
  await story('qa-control-contracts--navigation');

  const row = '[role=tablist]';
  const list = page.locator(row).first();
  const ink = list.locator('.md3e-TabList-indicator');

  await expect(ink).toBeVisible();

  const recorder = await recordMotion(page, { row, ink: '.md3e-TabList-indicator' }, 360, 'pointerdown');

  for (const name of ['C', 'A']) {
    await list.getByRole('tab', { name }).click();
    await captureFrames(page, testInfo, name, 2);
    await waitForControlMotion(ink);
  }

  await list.getByRole('tab', { name: 'C' }).click();
  await page.evaluate(() => new Promise(requestAnimationFrame));
  await list.getByRole('tab', { name: 'A' }).click();
  await waitForControlMotion(ink);

  const recording = await recorder.stop(testInfo);
  const start = recording.frames[0]!.elements.row!;

  expectSpatialConstraints(recording, [
    { id: 'row', kind: 'range', target: 'row', metric: 'width', min: start.width, max: start.width },
    { id: 'baseline', kind: 'relative', target: 'ink', other: 'row', metric: 'bottom', min: 0, max: 0 },
  ]);
  await expect(list).toHaveCSS('overflow-x', 'clip');
  await list.getByRole('tab', { name: 'C' }).click();
  await page.setViewportSize({ width: 640, height: 700 });
  await waitForControlMotion(ink);
  await expect
    .poll(async () => {
      const box = (await list.boundingBox())!;
      const bar = (await ink.boundingBox())!;

      return Math.abs(box.x + box.width - bar.x - bar.width);
    })
    .toBeLessThanOrEqual(0.5);

  if (testInfo.project.use.reducedMotion !== 'reduce') {
    expect(
      recording.frames.some(
        (f) => f.elements.ink!.x > start.x + 1 && f.elements.ink!.x < start.x + start.width / 2 - 1,
      ),
    ).toBe(true);
  }
});

test('[BUG-154] #154 nested retained panels preserve unique reciprocal IDs', async ({ page, story }) => {
  await story('qa-control-contracts--panel-associations');

  for (const name of ['Second inner', 'Second outer', 'First outer', 'First inner']) {
    await page.getByRole('tab', { name }).click();

    const tabs = page.locator('[role=tab]');

    await expect(tabs).toHaveCount(4);

    const links = await tabs.evaluateAll((nodes) =>
      nodes.map((n) => {
        const id = n.getAttribute('aria-controls');
        const panel = id && document.getElementById(id);

        return { id, linked: !!panel && panel.getAttribute('aria-labelledby') === n.id };
      }),
    );

    expect(links.every((link) => link.linked)).toBe(true);
    expect(new Set(links.map((link) => link.id)).size).toBe(4);
    expect(links.map((link) => link.id)).toEqual(['outer-panel', 'second-panel', 'inner-panel', expect.any(String)]);
  }
});
