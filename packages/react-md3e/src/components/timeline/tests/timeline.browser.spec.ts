import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {
  timelineItemClasses,
  timelineDotClasses,
  timelineContentClasses,
  timelineConnectorClasses,
  timelineOppositeContentClasses,
  timelineSeparatorClasses,
} from '@flaut-travel/react-md3e/timeline';

async function rect(locator: Locator) {
  const bounds = await locator.boundingBox();

  expect(bounds).not.toBeNull();

  return bounds!;
}

async function documentRect(locator: Locator) {
  return locator.evaluate((element) => {
    const bounds = element.getBoundingClientRect();

    return { x: bounds.x + window.scrollX, y: bounds.y + window.scrollY, width: bounds.width, height: bounds.height };
  });
}

async function expectSide(item: Locator, side: 'left' | 'right') {
  const dot = await rect(item.locator(`:scope > * > .${timelineDotClasses.root}`).first());
  const content = await rect(item.locator(`:scope > .${timelineContentClasses.root}`));

  if (side === 'right') {
    expect(content.x).toBeGreaterThanOrEqual(dot.x + dot.width - 1);
  } else {
    expect(content.x + content.width).toBeLessThanOrEqual(dot.x + 1);
  }
}

test('[TL-001] four positions item overrides RTL and nested timelines preserve event sides', async ({ page }) => {
  await page.goto('/timeline');

  const expected = {
    'right': ['right', 'right', 'right'],
    'left': ['left', 'left', 'left'],
    'alternate': ['right', 'left', 'right'],
    'alternate-reverse': ['left', 'right', 'left'],
  } as const;

  for (const position of ['right', 'left', 'alternate', 'alternate-reverse'] as const) {
    const list = page.getByTestId(`timeline-${position}`);
    const items = list.locator(`:scope > .${timelineItemClasses.root}`);

    await expect(items).toHaveCount(3);

    for (const [index, side] of expected[position].entries()) {
      await expectSide(items.nth(index), side);
    }

    await expect(items.nth(0)).toContainText('Booking confirmed');
    await expect(items.nth(1)).toContainText('Departure');
    await expect(items.nth(2)).toContainText('Arrival');
  }

  const overrides = page.getByTestId('override-timeline').getByRole('listitem');
  const rtl = page.getByTestId('rtl-timeline').getByRole('listitem');

  await expectSide(overrides.nth(0), 'right');
  await expectSide(overrides.nth(1), 'left');
  await expectSide(rtl.nth(0), 'left');
  await expectSide(rtl.nth(1), 'right');
  await expectSide(page.getByTestId('nested-timeline').getByRole('listitem'), 'right');
});

test('[TL-002] mixed opposite columns keep aligned dots and centered growing connectors', async ({
  page,
}, testInfo) => {
  await page.goto('/timeline');

  for (const position of ['right', 'left', 'alternate', 'alternate-reverse']) {
    const list = page.getByTestId(`timeline-${position}`);
    const outer = await rect(list);
    const items = list.getByRole('listitem');

    for (const item of await items.all()) {
      const bounds = await rect(item);
      const dot = await rect(item.locator(`.${timelineDotClasses.root}`));
      const connector = item.locator(`.${timelineConnectorClasses.root}`);

      expect(bounds.height).toBeGreaterThanOrEqual(70);
      expect(dot.width).toBe(12);
      expect(dot.height).toBe(12);
      expect(Math.abs(dot.x + dot.width / 2 - (outer.x + outer.width / 2))).toBeLessThanOrEqual(1);

      if (await connector.count()) {
        const line = await rect(connector);

        expect(line.width).toBe(2);
        expect(line.height).toBeGreaterThan(0);
        expect(Math.abs(line.x + line.width / 2 - (dot.x + dot.width / 2))).toBeLessThanOrEqual(1);
        expect(line.y).toBeGreaterThanOrEqual(dot.y + dot.height);
        expect(line.y + line.height).toBeLessThanOrEqual(bounds.y + bounds.height + 1);
      }
    }
  }

  await page
    .locator('main > section')
    .first()
    .screenshot({ path: testInfo.outputPath('timeline-default.png') });
});

test('[TL-003] fragments deferred server children and streamed opposite content retain native lists', async ({
  page,
}) => {
  await page.goto('/timeline');

  const deferred = page.getByTestId('deferred-timeline');
  const streamed = page.getByTestId('streamed-timeline');

  await expect(deferred.getByRole('listitem')).toHaveCount(2);
  await expect(deferred.locator(`.${timelineOppositeContentClasses.root}`)).toHaveCount(2);
  await expectSide(deferred.getByRole('listitem').nth(0), 'right');
  await expectSide(deferred.getByRole('listitem').nth(1), 'left');
  await expect(streamed).toHaveAccessibleName('Streamed events');
  await expect(streamed.getByRole('listitem')).toContainText('Streamed arrival');
  await expectSide(streamed.getByRole('listitem'), 'right');
  await expect(streamed.locator(`.${timelineConnectorClasses.root}`)).toHaveCount(0);
});

test('[TL-004] marker variants themes and forced colors stay perceivable without extra focus stops', async ({
  page,
}, testInfo) => {
  await page.goto('/timeline');

  for (const color of ['grey', 'primary', 'secondary', 'error', 'info', 'success', 'warning']) {
    const filled = page.getByTestId(`filled-${color}`);
    const outlined = page.getByTestId(`outlined-${color}`);

    await expect(filled).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(outlined).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(outlined).toHaveCSS('border-top-style', 'solid');
    await expect(outlined).not.toHaveAttribute('tabindex');
  }

  const light = page.getByTestId('timeline-right').locator(`.${timelineContentClasses.root}`).first();
  const dark = page.getByTestId('dark-timeline').locator(`.${timelineContentClasses.root}`).first();

  expect(await light.evaluate((element) => getComputedStyle(element).color)).not.toBe(
    await dark.evaluate((element) => getComputedStyle(element).color),
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.getByTestId('dark-timeline').screenshot({ path: testInfo.outputPath('timeline-dark.png') });
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(page.getByTestId('filled-primary')).toHaveCSS('border-top-width', '2px');

  const filledColor = await page
    .getByTestId('filled-primary')
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  const outlinedColor = await page
    .getByTestId('outlined-primary')
    .evaluate((element) => getComputedStyle(element).backgroundColor);

  expect(filledColor).not.toBe(outlinedColor);

  for (const color of ['grey', 'primary', 'secondary', 'error', 'info', 'success', 'warning']) {
    await expect(page.getByTestId(`filled-${color}`)).toHaveCSS('background-color', filledColor);
    await expect(page.getByTestId(`outlined-${color}`)).toHaveCSS('background-color', outlinedColor);
  }

  await expect(page.getByTestId('timeline-right').locator(`.${timelineConnectorClasses.root}`).first()).not.toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)',
  );
  await page.getByTestId('timeline-right').screenshot({ path: testInfo.outputPath('timeline-forced-colors.png') });
});

test('[TL-005] narrow long text and enlarged typography wrap within their own columns', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/timeline');

  const timeline = page.getByTestId('narrow-timeline');

  for (const direction of ['ltr', 'rtl']) {
    await timeline.evaluate((element, value) => element.setAttribute('dir', value), direction);

    for (const scale of ['16px', '24px']) {
      await timeline.evaluate((element, value) => {
        element.style.setProperty('--md-comp-typography-font-size', value);
        element.style.setProperty('--md-comp-typography-line-height', '1.5');
      }, scale);

      const bounds = await rect(timeline);

      for (const content of await timeline
        .locator(`.${timelineContentClasses.root}, .${timelineOppositeContentClasses.root}`)
        .all()) {
        const text = await rect(content);

        expect(text.x).toBeGreaterThanOrEqual(bounds.x - 1);
        expect(text.x + text.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
        expect(await content.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
      }
    }
  }

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await timeline.screenshot({ path: testInfo.outputPath('timeline-narrow-rtl-large-text.png') });
});

test('[TL-006] real keyboard pointer refs and native slot handlers reach the actual controls once', async ({
  page,
}) => {
  await page.goto('/timeline');

  const interactive = page.getByTestId('interactive-timeline');
  const link = interactive.getByRole('link', { name: 'Read itinerary' });
  const button = interactive.getByRole('button', { name: 'Confirm' });
  const events = page.getByTestId('timeline-events');

  await link.focus();
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(events).toHaveText('1 actions, 1 native, 1 slot');
  await button.click();
  await expect(events).toHaveText('2 actions, 2 native, 2 slot');
  await page.getByRole('button', { name: 'Focus timeline' }).click();
  await expect(interactive).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#timeline-destination$/);
  await expect(events).toHaveText('2 actions, 3 native, 3 slot');
});

test('[TL-007] ancestor tokens ordinary classes and automatic CSS survive server-only rendering', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto(`${baseURL}/timeline`);

  const custom = page.getByTestId('custom-timeline');

  await expect(custom.getByRole('listitem').first()).toHaveCSS('min-height', '90px');
  await expect(custom.locator(`.${timelineDotClasses.root}`).first()).toHaveCSS('width', '24px');
  await expect(custom.locator(`.${timelineDotClasses.root}`).first()).toHaveCSS('background-color', 'rgb(12, 100, 72)');
  await expect(custom.locator(`.${timelineConnectorClasses.root}`)).toHaveCSS('width', '4px');
  await expect(custom.locator(`.${timelineContentClasses.root}`).first()).toHaveCSS('color', 'rgb(128, 0, 64)');
  await expect(page.getByTestId('streamed-timeline')).toContainText('Streamed arrival');
  await expectSide(page.getByTestId('timeline-left').getByRole('listitem').first(), 'left');
  await context.close();
});

test('[TL-008] normal and reduced motion keep passive timeline geometry stable', async ({ page }) => {
  await page.goto('/timeline');

  const timeline = page.getByTestId('timeline-alternate');

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });

    const before = await documentRect(timeline);

    expect(await timeline.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
    await page.getByTestId('interactive-timeline').getByRole('button', { name: 'Confirm' }).click();

    const after = await documentRect(timeline);

    expect(after).toEqual(before);
  }
});

test('[TL-009] filled marker glyphs retain distinct visible ink in both forced-color palettes', async ({
  page,
}, testInfo) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ forcedColors: 'active', colorScheme, reducedMotion: 'reduce' });
    await page.goto('/timeline');
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const label = page.getByTestId('timeline-icon-glyph');
    const marker = page.getByTestId('timeline-icon-dot');
    const firstBounds = await documentRect(label);
    const firstInk = await marker.screenshot({ path: testInfo.outputPath(`forced-${colorScheme}-glyph-a.png`) });

    await page.getByTestId('interactive-timeline').getByRole('button', { name: 'Confirm' }).click();
    await expect(label).toHaveText('o');

    const secondBounds = await documentRect(label);
    const secondInk = await marker.screenshot({ path: testInfo.outputPath(`forced-${colorScheme}-glyph-o.png`) });

    expect(secondBounds).toEqual(firstBounds);
    // Equal-width glyphs must produce distinct actual ink instead of identical UA text backplates.
    expect(secondInk.equals(firstInk)).toBe(false);
    await marker.screenshot({ path: testInfo.outputPath(`forced-${colorScheme}-dot.png`) });
  }
});

test('[TL-010] circular markers preserve icon dimensions centering and inherited geometry tokens', async ({
  page,
}, testInfo) => {
  await page.goto('/timeline');
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  const reference = await rect(page.getByTestId('timeline-text-reference'));
  const examples = [
    { name: 'text', width: reference.width, height: 19.5, diameter: Math.max(reference.width, 19.5) + 12 },
    { name: 'square', width: 24, height: 24, diameter: 36 },
    { name: 'wide', width: 48, height: 12, diameter: 60 },
    { name: 'tall', width: 12, height: 48, diameter: 60 },
    { name: 'large-text', height: 48, diameter: 60 },
    { name: 'custom-minimum', width: 24, height: 24, diameter: 80 },
    { name: 'custom-insets', width: 12, height: 48, diameter: 70 },
    { name: 'zero-insets', width: 24, height: 24, diameter: 24 },
    { name: 'siblings', width: 12, height: 24, diameter: 36 },
  ];

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });

    for (const direction of ['ltr', 'rtl']) {
      await page.locator('.timeline-icons').evaluate((element, value) => element.setAttribute('dir', value), direction);

      for (const variant of ['filled', 'outlined']) {
        const list = page.getByTestId(`${variant}-icon-timeline`);
        const listBounds = await rect(list);
        const empty = await rect(page.getByTestId(`${variant}-icon-empty`));

        expect(empty.width).toBe(12);
        expect(empty.height).toBe(12);

        for (const example of examples) {
          const marker = page.getByTestId(`${variant}-icon-${example.name}`);
          const bounds = await rect(marker);
          const children = marker.locator(':scope > *');
          const childBounds = await Promise.all((await children.all()).map((child) => rect(child)));

          expect(Math.abs(bounds.width - bounds.height)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(bounds.width - example.diameter)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(bounds.x + bounds.width / 2 - (listBounds.x + listBounds.width / 2))).toBeLessThanOrEqual(
            0.5,
          );

          for (const child of childBounds) {
            if (example.width !== undefined) {
              expect(Math.abs(child.width - example.width)).toBeLessThanOrEqual(0.5);
            }

            expect(Math.abs(child.height - example.height)).toBeLessThanOrEqual(0.5);
            expect(child.x).toBeGreaterThanOrEqual(bounds.x - 0.5);
            expect(child.y).toBeGreaterThanOrEqual(bounds.y - 0.5);
            expect(child.x + child.width).toBeLessThanOrEqual(bounds.x + bounds.width + 0.5);
            expect(child.y + child.height).toBeLessThanOrEqual(bounds.y + bounds.height + 0.5);
          }

          const left = Math.min(...childBounds.map((child) => child.x));
          const right = Math.max(...childBounds.map((child) => child.x + child.width));
          const top = Math.min(...childBounds.map((child) => child.y));
          const bottom = Math.max(...childBounds.map((child) => child.y + child.height));

          expect(Math.abs((left + right) / 2 - (bounds.x + bounds.width / 2))).toBeLessThanOrEqual(0.5);
          expect(Math.abs((top + bottom) / 2 - (bounds.y + bounds.height / 2))).toBeLessThanOrEqual(0.5);
        }

        for (const connector of await list.locator(`.${timelineConnectorClasses.root}`).all()) {
          const bounds = await rect(connector);

          expect(bounds.height).toBeGreaterThan(0);
          expect(Math.abs(bounds.x + bounds.width / 2 - (listBounds.x + listBounds.width / 2))).toBeLessThanOrEqual(
            0.5,
          );
        }
      }
    }
  }

  await page.getByTestId('filled-icon-timeline').screenshot({ path: testInfo.outputPath('circular-icon-markers.png') });
});

test('[TL-011] axis columns reserve the complete marker and stretch connectors around it', async ({ page }) => {
  await page.goto('/timeline');

  for (const direction of ['ltr', 'rtl']) {
    await page.locator('.timeline-icons').evaluate((element, value) => element.setAttribute('dir', value), direction);

    for (const variant of ['filled', 'outlined']) {
      const list = page.getByTestId(`${variant}-icon-timeline`);

      for (const item of await list.getByRole('listitem').all()) {
        const marker = await rect(item.locator(`.${timelineDotClasses.root}`));
        const column = await rect(item.locator(`.${timelineSeparatorClasses.root}`));
        const main = await rect(item.locator(`.${timelineContentClasses.root}`));
        const opposite = await rect(item.locator(`.${timelineOppositeContentClasses.root}`));

        expect(column.width).toBeGreaterThanOrEqual(marker.width - 0.5);
        expect(marker.x).toBeGreaterThanOrEqual(column.x - 0.5);
        expect(marker.x + marker.width).toBeLessThanOrEqual(column.x + column.width + 0.5);

        const left = direction === 'ltr' ? opposite : main;
        const right = direction === 'ltr' ? main : opposite;

        expect(left.x + left.width).toBeLessThanOrEqual(marker.x + 0.5);
        expect(right.x).toBeGreaterThanOrEqual(marker.x + marker.width - 0.5);
      }

      for (const name of ['before-connector', 'both-connectors']) {
        const item = page.getByTestId(`${variant}-icon-${name}`).locator('..');
        const marker = await rect(item.locator(`.${timelineDotClasses.root}`));
        const connectors = item.locator(`.${timelineConnectorClasses.root}`);
        const prefix = await rect(connectors.first());
        const gap = name === 'both-connectors' ? 19 : 11;

        expect(prefix.height).toBeGreaterThan(0);
        expect(Math.abs(marker.y - prefix.y - prefix.height - gap)).toBeLessThanOrEqual(0.5);

        if (name === 'both-connectors') {
          const suffix = await rect(connectors.last());

          expect(Math.abs(suffix.y - marker.y - marker.height - gap)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(prefix.height - suffix.height)).toBeLessThanOrEqual(0.5);
        }
      }
    }
  }

  const connectorOnly = page.getByTestId('connector-only-timeline').locator(`.${timelineConnectorClasses.root}`);
  const row = page.getByTestId('connector-only-timeline').getByRole('listitem');
  const lineBounds = await rect(connectorOnly);
  const rowBounds = await rect(row);

  expect(lineBounds.height).toBe(rowBounds.height);
  expect(lineBounds.width).toBe(2);
});
