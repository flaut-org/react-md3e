import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { openStory } from '../../../../tests/browser/ui-quality/storybook';
import { captureFrames, recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

test.use({ baseURL: process.env.AUTOCOMPLETE_ACTIONS_STORYBOOK_URL ?? 'http://127.0.0.1:6106' });

async function actionGeometry(button: Locator) {
  return button.evaluate((element) => {
    const hit = element.getBoundingClientRect();
    const icon = element.querySelector('svg')!.getBoundingClientRect();
    const style = getComputedStyle(element);
    const layer = getComputedStyle(element, '::before');
    const hasInnerLayer = layer.content !== 'none' && layer.content !== 'normal';
    const paint = hasInnerLayer
      ? {
          x: hit.x + parseFloat(layer.left),
          y: hit.y + parseFloat(layer.top),
          width: parseFloat(layer.width),
          height: parseFloat(layer.height),
        }
      : { x: hit.x, y: hit.y, width: hit.width, height: hit.height };

    return {
      hit: { x: hit.x, y: hit.y, width: hit.width, height: hit.height },
      icon: { x: icon.x, y: icon.y, width: icon.width, height: icon.height },
      paint,
      color: style.color,
      rootBackground: style.backgroundColor,
      layerColor: hasInnerLayer ? layer.backgroundColor : style.backgroundColor,
      layerOpacity: hasInnerLayer ? Number(layer.opacity) : 1,
    };
  });
}

async function finishActionMotion(button: Locator) {
  await button.evaluate((element) =>
    element.getAnimations({ subtree: true }).forEach((animation) => animation.finish()),
  );
}

test('[ACA-001] autocomplete actions balance painted insets with disjoint contained hit targets', async ({
  page,
}, testInfo) => {
  for (const colorScheme of ['light', 'dark']) {
    for (const story of ['filled', 'outlined', 'right-to-left-filled', 'right-to-left-outlined']) {
      await openStory(page, `components-autocomplete-actions--${story}`, { colorScheme });

      const field = page.locator('[data-md3-field-container]');
      const clear = page.getByRole('button', { name: 'Clear', exact: true });
      const popup = page.getByRole('button', { name: 'Open', exact: true });
      const fieldBox = (await field.boundingBox())!;
      const clearBefore = (await actionGeometry(clear)).hit;

      await popup.hover();
      await finishActionMotion(popup);

      const clearGeometry = await actionGeometry(clear);
      const popupGeometry = await actionGeometry(popup);
      const rtl = story.startsWith('right-to-left');
      const trailingInset = rtl
        ? popupGeometry.paint.x - fieldBox.x
        : fieldBox.x + fieldBox.width - (popupGeometry.paint.x + popupGeometry.paint.width);
      const topInset = popupGeometry.paint.y - fieldBox.y;
      const bottomInset = fieldBox.y + fieldBox.height - (popupGeometry.paint.y + popupGeometry.paint.height);
      const sortedHits = [clearGeometry.hit, popupGeometry.hit].sort((first, second) => first.x - second.x);

      expect(fieldBox.height).toBe(56);
      expect(popupGeometry.paint.width).toBe(40);
      expect(popupGeometry.paint.height).toBe(40);
      expect(Math.abs(topInset - 8)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(bottomInset - 8)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(trailingInset - topInset)).toBeLessThanOrEqual(0.5);
      expect(sortedHits[0]!.x + sortedHits[0]!.width).toBeLessThanOrEqual(sortedHits[1]!.x);
      expect(clearGeometry.hit).toEqual(clearBefore);

      for (const geometry of [clearGeometry, popupGeometry]) {
        expect(geometry.hit.width).toBe(48);
        expect(geometry.hit.height).toBe(48);
        expect(geometry.hit.x).toBeGreaterThanOrEqual(fieldBox.x);
        expect(geometry.hit.y).toBeGreaterThanOrEqual(fieldBox.y);
        expect(geometry.hit.x + geometry.hit.width).toBeLessThanOrEqual(fieldBox.x + fieldBox.width);
        expect(geometry.hit.y + geometry.hit.height).toBeLessThanOrEqual(fieldBox.y + fieldBox.height);
        expect(geometry.icon.width).toBe(24);
        expect(geometry.icon.height).toBe(24);
      }

      await testInfo.attach(`${story}-${colorScheme}-popup-hover.png`, {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    }
  }
});

test('[ACA-002] autocomplete action hover uses its local standard foreground at eight percent', async ({
  page,
}, testInfo) => {
  for (const colorScheme of ['light', 'dark']) {
    await openStory(page, 'components-autocomplete-actions--rounded-filled', { colorScheme });

    for (const name of ['Clear', 'Open']) {
      const button = page.getByRole('button', { name, exact: true });
      const expectedColor = await button.evaluate((element) => {
        const probe = document.createElement('span');

        probe.style.color = 'var(--md-sys-color-on-surface-variant)';
        element.append(probe);

        const { color } = getComputedStyle(probe);

        probe.remove();

        return color;
      });

      await button.hover();
      await finishActionMotion(button);

      const geometry = await actionGeometry(button);

      expect(geometry.color).toBe(expectedColor);
      expect(geometry.rootBackground).toBe('rgba(0, 0, 0, 0)');
      expect(geometry.layerColor).toBe(expectedColor);
      expect(geometry.layerOpacity).toBe(0.08);
      await testInfo.attach(`rounded-filled-${colorScheme}-${name.toLowerCase()}-hover.png`, {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    }
  }
});

test('[ACA-003] forwarded autocomplete action slots keep native events and form semantics', async ({ page }) => {
  await openStory(page, 'components-autocomplete-actions--forwarded-native-actions');

  const input = page.getByRole('combobox', { name: 'Forwarded destination', exact: true });
  const popup = page.getByTestId('forwarded-popup');
  const clear = page.getByTestId('forwarded-clear');

  await expect(popup).toHaveAttribute('type', 'button');
  await expect(clear).toHaveAttribute('type', 'button');
  await popup.click();
  await expect(input).toBeFocused();
  await expect(page.getByRole('listbox')).toBeVisible();
  await input.press('Escape');
  await clear.click();
  await expect(input).toHaveValue('');
  await expect(page.getByTestId('forwarded-value')).toHaveText('none');
  await expect(page.getByTestId('forwarded-counts')).toHaveText('{"popup":1,"clear":1,"selection":1,"submit":0}');
});

test('[ACA-004] narrow and wrapping autocomplete fields keep action targets contained and separate', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 320, height: 480 });

  for (const story of ['long-value', 'multiple', 'right-to-left-filled']) {
    await openStory(page, `components-autocomplete-actions--${story}`);

    if (story === 'right-to-left-filled') {
      await page.locator('[data-md3-autocomplete]').evaluate((element) => {
        (element as HTMLElement).style.setProperty('--md-sys-typescale-body-large-size', '1.5rem');
      });
    }

    const field = page.locator('[data-md3-field-container]');
    const fieldBox = (await field.boundingBox())!;
    const clear = page.getByRole('button', { name: 'Clear', exact: true });
    const popup = page.getByRole('button', { name: 'Open', exact: true });
    const geometries = [await actionGeometry(clear), await actionGeometry(popup)];
    const hits = geometries.map((entry) => entry.hit).sort((first, second) => first.x - second.x);

    expect(hits[0]!.x + hits[0]!.width).toBeLessThanOrEqual(hits[1]!.x);
    expect(fieldBox.x + fieldBox.width).toBeLessThanOrEqual(320);
    expect(await field.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);

    for (const geometry of geometries) {
      expect(geometry.hit.width).toBe(48);
      expect(geometry.hit.height).toBe(48);
      expect(geometry.hit.x).toBeGreaterThanOrEqual(fieldBox.x);
      expect(geometry.hit.y).toBeGreaterThanOrEqual(fieldBox.y);
      expect(geometry.hit.x + geometry.hit.width).toBeLessThanOrEqual(fieldBox.x + fieldBox.width);
      expect(geometry.hit.y + geometry.hit.height).toBeLessThanOrEqual(fieldBox.y + fieldBox.height);
    }

    await popup.hover();
    await finishActionMotion(popup);
    await testInfo.attach(`narrow-${story}.png`, { body: await page.screenshot(), contentType: 'image/png' });
    await popup.click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.getByRole('combobox').press('Escape');
    await clear.click();
    await expect(page.getByRole('combobox')).toHaveValue('');
  }
});

test('[ACA-005] native hover effects keep action and glyph bounds fixed through normal and reduced motion', async ({
  page,
}, testInfo) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await openStory(page, 'components-autocomplete-actions--filled');

    const button = page.getByRole('button', { name: 'Open', exact: true });
    const recorder = await recordMotion(page, {
      field: '[data-md3-field-container]',
      action: '[data-md3-field-trailing] button:last-child',
      glyph: '[data-md3-field-trailing] button:last-child svg',
    });

    await button.hover();

    const [opacities] = await Promise.all([
      button.evaluate(async (element) => {
        const values: number[] = [];

        for (let frame = 0; frame < 16; frame += 1) {
          values.push(Number(getComputedStyle(element, '::before').opacity));
          await new Promise<void>((resolve) => {
            requestAnimationFrame(() => resolve());
          });
        }

        return values;
      }),
      captureFrames(page, testInfo, `action-hover-${reducedMotion}`, 5, 1),
    ]);
    const recording = await recorder.stop(testInfo, `action-hover-${reducedMotion}`);

    await testInfo.attach(`action-hover-${reducedMotion}-opacity.json`, {
      body: JSON.stringify(opacities),
      contentType: 'application/json',
    });
    expectSpatialConstraints(
      recording,
      [
        { id: 'action-width', target: 'action', kind: 'range', metric: 'width', min: 48, max: 48 },
        { id: 'action-height', target: 'action', kind: 'range', metric: 'height', min: 48, max: 48 },
        { id: 'action-field', target: 'action', kind: 'containment', boundary: 'field' },
        {
          id: 'glyph-inline-center',
          target: 'glyph',
          kind: 'relative',
          other: 'action',
          metric: 'x',
          min: 12,
          max: 12,
        },
        { id: 'glyph-block-center', target: 'glyph', kind: 'relative', other: 'action', metric: 'y', min: 12, max: 12 },
      ],
      { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 5 },
    );
    expect(opacities.every((opacity) => opacity >= 0 && opacity <= 0.08)).toBe(true);
    expect(opacities.every((opacity, index) => index === 0 || opacity >= opacities[index - 1]!)).toBe(true);

    if (reducedMotion === 'reduce') {
      expect(opacities.every((opacity) => opacity === 0.08)).toBe(true);
    } else {
      expect(opacities.filter((opacity) => opacity > 0 && opacity < 0.08).length).toBeGreaterThanOrEqual(2);
      expect(recording.frames.some((frame) => frame.elements.action?.animations)).toBe(true);
    }
  }
});

test('[ACA-006] emulated touch and forced-color actions retain focus and native selection behavior', async ({
  browser,
  page,
}, testInfo) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await openStory(page, 'components-autocomplete-actions--forwarded-native-actions');
  await page.getByTestId('forwarded-popup').click();
  await expect(page.getByRole('combobox')).toBeFocused();
  await page.getByRole('combobox').press('Escape');
  await page.getByTestId('forwarded-clear').click();
  await expect(page.getByTestId('forwarded-value')).toHaveText('none');
  await testInfo.attach('forced-colors-actions.png', { body: await page.screenshot(), contentType: 'image/png' });

  const context = await browser.newContext({
    baseURL: process.env.AUTOCOMPLETE_ACTIONS_STORYBOOK_URL ?? 'http://127.0.0.1:6106',
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 480 },
  });

  try {
    const touchPage = await context.newPage();

    await openStory(touchPage, 'components-autocomplete-actions--forwarded-native-actions');
    await touchPage.getByTestId('forwarded-popup').tap();
    await expect(touchPage.getByRole('listbox')).toBeVisible();
    await touchPage.getByRole('option', { name: 'Paris', exact: true }).tap();
    await expect(touchPage.getByTestId('forwarded-value')).toHaveText('Paris');
    await touchPage.getByTestId('forwarded-clear').tap();
    await expect(touchPage.getByTestId('forwarded-value')).toHaveText('none');
    await expect(touchPage.getByTestId('forwarded-counts')).toHaveText(
      '{"popup":1,"clear":1,"selection":2,"submit":0}',
    );
  } finally {
    await context.close();
  }
});
