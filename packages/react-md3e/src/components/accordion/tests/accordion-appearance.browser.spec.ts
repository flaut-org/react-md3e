import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { accordionTokens } from '@flaut-travel/react-md3e/accordion';
import { captureFrames, recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

async function radii(root: Locator) {
  return root.evaluate((node) => {
    const style = getComputedStyle(node);

    return [
      style.borderStartStartRadius,
      style.borderStartEndRadius,
      style.borderEndStartRadius,
      style.borderEndEndRadius,
    ].map(parseFloat);
  });
}

async function settle(root: Locator) {
  await expect.poll(() => root.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
}

async function seamColors(page: Page, group: Locator) {
  await group.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await settle(group);

  const roots = group.locator(':scope > .md3e-Accordion-root');
  const boxes = await roots.evaluateAll((nodes) =>
    nodes.map((node) => {
      const rect = node.getBoundingClientRect();

      return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
    }),
  );
  const screenshot = await page.screenshot({ animations: 'allow' });

  return page.evaluate(
    async ({ png, boxes: rects }) => {
      const img = new Image();

      img.src = `data:image/png;base64,${png}`;
      await img.decode();

      const canvas = document.createElement('canvas');

      canvas.width = img.width;
      canvas.height = img.height;

      const context = canvas.getContext('2d')!;

      context.drawImage(img, 0, 0);

      const sample = (x: number, y: number) =>
        Array.from(context.getImageData(Math.round(x), Math.round(y), 1, 1).data).slice(0, 3);
      const baseline = sample(rects[0]!.x + rects[0]!.width * 0.65, rects[0]!.y + 24);
      const joins = rects
        .slice(1)
        .flatMap((box) => [-2, -1, 0, 1, 2].map((delta) => sample(box.x + box.width * 0.65, box.y + delta)));

      const outsideEdges = rects.slice(1).flatMap((box) =>
        [-2, -1, 0, 1, 2].flatMap((delta) => [
          { paint: sample(box.x - 2, box.y + delta), background: sample(box.x - 16, box.y + delta) },
          {
            paint: sample(box.x + box.width + 2, box.y + delta),
            background: sample(box.x + box.width + 16, box.y + delta),
          },
        ]),
      );

      return { baseline, joins, outsideEdges };
    },
    { png: screenshot.toString('base64'), boxes },
  );
}

test('[ACC-014] sibling corners belong to group outside edges and independently expanded panels', async ({
  page,
}, testInfo) => {
  await page.goto('/accordions/appearance');

  const group = page.getByTestId('adjacent');
  const first = page.getByTestId('adjacent-1');
  const middle = page.getByTestId('adjacent-2');
  const last = page.getByTestId('adjacent-3');

  await expect.poll(() => radii(first)).toEqual([12, 12, 0, 0]);
  await expect.poll(() => radii(middle)).toEqual([0, 0, 0, 0]);
  await expect.poll(() => radii(last)).toEqual([0, 0, 12, 12]);

  for (const root of [first, middle, last]) {
    await root.getByRole('button').click();
    await settle(group);
    await expect.poll(() => radii(root)).toEqual([12, 12, 12, 12]);
    await group.screenshot({
      path: testInfo.outputPath(`${await root.getAttribute('data-testid')}-open.png`),
      animations: 'allow',
    });
    await root.getByRole('button').click();
    await settle(group);
  }

  await expect.poll(() => radii(page.getByTestId('standalone'))).toEqual([12, 12, 12, 12]);
  await expect.poll(() => radii(page.getByTestId('boundary-first'))).toEqual([12, 12, 12, 12]);
  await expect.poll(() => radii(page.getByTestId('boundary-second'))).toEqual([12, 12, 12, 12]);
  await expect.poll(() => radii(page.getByTestId('rtl-shape-1'))).toEqual([20, 20, 0, 0]);
  await expect.poll(() => radii(page.getByTestId('rtl-shape-3'))).toEqual([0, 0, 20, 20]);
  await expect.poll(() => radii(page.getByTestId('square-1'))).toEqual([0, 0, 0, 0]);
});

test('[ACC-015] closed sibling seams have no separator or overlapping elevation and outline bands', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 960, height: 900 });
  await page.goto('/accordions/appearance');

  for (const name of ['adjacent', 'outlined', 'dark-adjacent']) {
    const group = page.getByTestId(name);
    const naturalTop = await group
      .locator(':scope > .md3e-Accordion-root')
      .first()
      .evaluate((node) => node.getBoundingClientRect().y);

    for (const phase of [0, 0.25, 0.5, 0.75]) {
      const padding = (phase - (naturalTop % 1) + 1) % 1;

      await group.evaluate((node, value) => node.style.setProperty('padding-block-start', `${value}px`), padding);

      const colors = await seamColors(page, group);
      const paint = await group
        .locator(':scope > .md3e-Accordion-root')
        .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node, '::before').content));

      expect(paint.every((content) => content === 'none' || content === 'normal')).toBe(true);

      for (const color of colors.joins) {
        expect(
          Math.max(...color.map((channel, index) => Math.abs(channel - colors.baseline[index]!))),
        ).toBeLessThanOrEqual(1);
      }

      if (name === 'adjacent') {
        // The default light elevation must remain painted outside both sides at every join row.
        for (const edge of colors.outsideEdges) {
          expect(
            Math.max(...edge.paint.map((channel, index) => Math.abs(channel - edge.background[index]!))),
          ).toBeGreaterThan(1);
        }
      }
    }

    await group.screenshot({ path: testInfo.outputPath(`${name}-closed.png`), animations: 'allow' });

    const root = group.locator(':scope > .md3e-Accordion-root').nth(1);

    await root.getByRole('button').click();
    await expect(root.getByRole('button')).toHaveAttribute('aria-expanded', 'true');

    await group.evaluate((node, token) => node.style.setProperty(token, 'none'), accordionTokens.boxShadow);
    await expect(root).toHaveCSS('box-shadow', 'none');
    await root.getByRole('button').click();
    await settle(group);

    const shadows = await group
      .locator(':scope > .md3e-Accordion-root')
      .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node, '::after').boxShadow));

    expect(shadows).toEqual(['none', 'none', 'none']);
  }
});

test('[ACC-016] expanded header hover stays untinted while closed header and keyboard focus still respond', async ({
  page,
}, testInfo) => {
  await page.goto('/accordions/appearance');

  for (const groupName of ['adjacent', 'dark-adjacent']) {
    const group = page.getByTestId(groupName);
    const root = group.locator(':scope > .md3e-Accordion-root').nth(1);
    const button = root.getByRole('button');

    await button.hover();
    await expect.poll(() => button.evaluate((node) => getComputedStyle(node, '::before').opacity)).toBe('0.08');
    await button.click();
    await settle(group);
    await page.mouse.move(0, 0);
    await button.hover();
    await settle(group);
    await expect.poll(() => button.evaluate((node) => getComputedStyle(node, '::before').opacity)).toBe('0');
    await root.screenshot({ path: testInfo.outputPath(`${groupName}-expanded-hover.png`), animations: 'allow' });
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await expect(button).toHaveCSS('outline-width', '3px');
  }
});

test('[ACC-017] accordion motion inherits both library schemes and ancestor overrides without spatial separation', async ({
  page,
}, testInfo) => {
  await page.goto('/accordions/appearance');

  for (const scheme of ['expressive', 'standard', 'system', 'component'] as const) {
    const group = page.getByTestId(`motion-${scheme}`);
    const root = page.getByTestId(`motion-${scheme}-1`);
    const button = root.getByRole('button');
    const panel = root.locator('.md3e-Accordion-transition');
    const icon = root.locator('.md3e-AccordionSummary-expandIconWrapper');
    const theme = createTheme({
      motionScheme: scheme === 'standard' || scheme === 'system' ? 'standard' : 'expressive',
    });
    const spatialPeak = Math.max(1, ...theme.motion.default.spatial.easing.slice(7, -1).split(',').map(parseFloat));
    const maximumGap = scheme === 'expressive' || scheme === 'standard' ? 16 * spatialPeak : 16;
    let duration = `${theme.motion.default.spatial.duration / 1000}s`;
    let { easing } = theme.motion.default.spatial;
    let effectsDuration = `${theme.motion.fast.effects.duration / 1000}s`;
    let effectsEasing = theme.motion.fast.effects.easing;

    if (scheme === 'system' || scheme === 'component') {
      duration = '0.72s';
      easing = 'cubic-bezier(0.2, 0, 0, 1)';
      effectsDuration = '0.23s';
      effectsEasing = 'ease-in-out';
    }

    if (scheme === 'component') {
      duration = '0.18s';
      easing = 'ease-in';
    }

    const normalized = await page.evaluate((value) => {
      const probe = document.createElement('span');

      probe.style.transitionTimingFunction = value;

      return probe.style.transitionTimingFunction;
    }, easing);

    for (const slot of [button, panel, icon]) {
      await expect(slot).toHaveCSS('transition-duration', duration);
      await expect(slot).toHaveCSS('transition-timing-function', normalized);
    }

    await expect(root).toHaveCSS('transition-duration', `${duration}, ${effectsDuration}, ${effectsDuration}`);

    const effects = await button.evaluate((node) => getComputedStyle(node, '::before').transitionDuration);

    expect(effects).toBe(effectsDuration);

    const normalizedEffects = await page.evaluate((value) => {
      const probe = document.createElement('span');

      probe.style.transitionTimingFunction = value;

      return probe.style.transitionTimingFunction;
    }, effectsEasing);

    await expect(root).toHaveCSS(
      'transition-timing-function',
      `${normalized}, ${normalizedEffects}, ${normalizedEffects}`,
    );

    await expect
      .poll(() => button.evaluate((node) => getComputedStyle(node, '::before').transitionTimingFunction))
      .toBe(normalizedEffects);
    await root.scrollIntoViewIfNeeded();

    const prefix = `[data-testid="motion-${scheme}-1"]`;
    const recorder = await recordMotion(page, {
      root: prefix,
      heading: `${prefix} .md3e-Accordion-heading`,
      panel: `${prefix} .md3e-Accordion-transition`,
      icon: `${prefix} .md3e-AccordionSummary-expandIconWrapper`,
      summary: `${prefix} .md3e-AccordionSummary-root`,
      sibling: `[data-testid="motion-${scheme}-2"]`,
    });

    await button.click();
    await captureFrames(page, testInfo, `${scheme}-opening`, 3, 1);
    await settle(group);
    await button.click();
    await settle(group);

    const recording = await recorder.stop(testInfo, `${scheme}-motion`);

    expectSpatialConstraints(
      recording,
      [
        { id: 'ACC-017-attached', kind: 'gap', target: 'heading', other: 'panel', axis: 'y', min: 0, max: 0 },
        {
          id: 'ACC-017-sibling',
          kind: 'gap',
          target: 'root',
          other: 'sibling',
          axis: 'y',
          min: 0,
          max: maximumGap,
        },
        { id: 'ACC-017-inline', kind: 'relative', target: 'root', other: 'panel', metric: 'x', min: 0, max: 0 },
        { id: 'ACC-017-icon', kind: 'containment', target: 'icon', boundary: 'summary' },
      ],
      { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 3 },
    );
    expect(
      new Set(recording.frames.map((frame) => Math.round(frame.elements.panel?.height ?? 0))).size,
    ).toBeGreaterThan(3);
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const scheme of ['expressive', 'standard', 'system', 'component']) {
    const root = page.getByTestId(`motion-${scheme}-1`);

    await root.getByRole('button').click();
    await expect(root).toHaveCSS('transition-duration', '0s');
    await expect(root.getByRole('button')).toHaveCSS('transition-duration', '0s');
    await expect(root.locator('.md3e-Accordion-transition')).toHaveCSS('transition-duration', '0s');
    await expect(root.locator('.md3e-AccordionSummary-expandIconWrapper')).toHaveCSS('transition-duration', '0s');
  }
});
