import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';

async function expectFocusedInside(scroller: Locator, day: Locator) {
  await expect(day).toBeFocused();

  const rectangles = await scroller.evaluate((element) => {
    const focused = element.ownerDocument.activeElement;
    const parent = element.getBoundingClientRect();
    const item = focused?.getBoundingClientRect();

    return {
      start: parent.left + element.clientLeft,
      end: parent.left + element.clientLeft + element.clientWidth,
      item,
    };
  });

  expect(rectangles.item).toBeTruthy();
  expect(rectangles.item!.left).toBeGreaterThanOrEqual(rectangles.start - 0.5);
  expect(rectangles.item!.right).toBeLessThanOrEqual(rectangles.end + 0.5);
}

test('CTS-001 constrained native and forwarding Calendar roots preserve 48px day targets', async ({ page }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/calendar-slots');

    for (const mode of ['default', 'native', 'forwarding']) {
      await page.getByLabel('Target replacement', { exact: true }).selectOption(mode);

      for (const direction of ['ltr', 'rtl']) {
        await page.getByLabel('Target direction', { exact: true }).selectOption(direction);

        for (const width of ['240', '360']) {
          await page.getByLabel('Target parent width', { exact: true }).selectOption(width);

          for (const weekNumbers of [false, true]) {
            await page.getByLabel('Target week numbers', { exact: true }).setChecked(weekNumbers);

            const calendar = page.getByTestId('calendar-target-root');

            await expect(calendar).toHaveAttribute('data-week-numbers', String(weekNumbers));

            const geometry = await calendar.evaluate((element) => ({
              root: element.getBoundingClientRect().width,
              days: [...element.querySelectorAll('[data-calendar-current] button[data-date]')].map((day) => {
                const rectangle = day.getBoundingClientRect();

                return { width: rectangle.width, height: rectangle.height };
              }),
              pageWidth: element.ownerDocument.documentElement.clientWidth,
              pageScrollWidth: element.ownerDocument.documentElement.scrollWidth,
            }));

            await test.info().attach(`targets-${reducedMotion}-${mode}-${direction}-${width}-${weekNumbers}`, {
              body: JSON.stringify(geometry, null, 2),
              contentType: 'application/json',
            });
            expect(geometry.root).toBeGreaterThanOrEqual((weekNumbers ? 408 : 360) - 0.5);
            expect(geometry.days.length).toBeGreaterThanOrEqual(28);

            for (const day of geometry.days) {
              expect(day.width).toBeGreaterThanOrEqual(47.5);
              expect(day.height).toBeGreaterThanOrEqual(47.5);
            }

            expect(geometry.pageScrollWidth).toBeLessThanOrEqual(geometry.pageWidth);
          }
        }
      }
    }
  }
});

test('CTS-001 roving calendar focus reveals constrained columns without moving the document', async ({ page }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/calendar-slots');

    for (const mode of ['default', 'native', 'forwarding']) {
      await page.getByLabel('Target replacement', { exact: true }).selectOption(mode);

      for (const direction of ['ltr', 'rtl']) {
        await page.getByLabel('Target direction', { exact: true }).selectOption(direction);

        const scroller = page.getByTestId('calendar-target-scroll');
        const calendar = page.getByTestId('calendar-target-root');

        await scroller.scrollIntoViewIfNeeded();
        await calendar.locator('[data-calendar-current] button[data-date="2024-02-07"]').focus();

        const documentY = await page.evaluate(() => window.scrollY);

        await page.keyboard.press('End');
        await expectFocusedInside(scroller, calendar.locator('[data-calendar-current] button[data-date="2024-02-10"]'));
        await page.keyboard.press('Home');
        await expectFocusedInside(scroller, calendar.locator('[data-calendar-current] button[data-date="2024-02-04"]'));
        await page.keyboard.press('PageDown');

        const pageTarget = calendar.locator('[data-calendar-current] button[data-date="2024-03-04"]');

        await expect(pageTarget).toBeFocused();
        await calendar.locator('[data-calendar-current]').evaluate(async (element) => {
          // Wait for real paging; reduced motion has no animation and needs no internal-state oracle.
          element.getBoundingClientRect();
          await Promise.all(element.getAnimations().map((animation) => animation.finished));
        });
        await expectFocusedInside(scroller, pageTarget);
        expect(await page.evaluate(() => window.scrollY)).toBe(documentY);
        await page.keyboard.press('Enter');
        await expect(page.getByTestId('calendar-target-selection')).toHaveText('2024-03-04');
        expect(await calendar.locator('[data-calendar-current] button[data-date][tabindex="0"]').count()).toBe(1);
      }
    }
  }
});

test('CTS-001 week-number range panels wrap without shrinking or overlapping', async ({ page }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/calendar-slots');

    for (const mode of ['default', 'native', 'forwarding']) {
      await page.getByLabel('Target replacement', { exact: true }).selectOption(mode);

      for (const direction of ['ltr', 'rtl']) {
        await page.getByLabel('Target direction', { exact: true }).selectOption(direction);

        for (const width of ['240', '840']) {
          await page.getByLabel('Range target parent width', { exact: true }).selectOption(width);

          for (const weekNumbers of [false, true]) {
            await page.getByLabel('Target week numbers', { exact: true }).setChecked(weekNumbers);

            const panels = page.getByTestId('calendar-target-range').locator(':scope > [data-md3-calendar]');

            await expect(panels).toHaveCount(2);
            await expect(panels.first()).toHaveAttribute('data-week-numbers', String(weekNumbers));

            const geometry = await panels.evaluateAll((elements) =>
              elements.map((element) => ({
                box: element.getBoundingClientRect().toJSON(),
                days: [...element.querySelectorAll('[data-calendar-current] button[data-date]')].map((day) =>
                  day.getBoundingClientRect().toJSON(),
                ),
              })),
            );

            await test.info().attach(`range-${reducedMotion}-${mode}-${direction}-${width}-${weekNumbers}`, {
              body: JSON.stringify(geometry, null, 2),
              contentType: 'application/json',
            });

            for (const panel of geometry) {
              expect(panel.box.width).toBeGreaterThanOrEqual((weekNumbers ? 408 : 360) - 0.5);

              for (const day of panel.days) {
                expect(day.width).toBeGreaterThanOrEqual(47.5);
                expect(day.height).toBeGreaterThanOrEqual(47.5);
              }
            }

            const [first, second] = geometry;

            if (width === '240') {
              expect(second!.box.top).toBeGreaterThanOrEqual(first!.box.bottom - 0.5);
            } else {
              expect(Math.abs(second!.box.top - first!.box.top)).toBeLessThanOrEqual(0.5);

              if (direction === 'ltr') {
                expect(second!.box.left).toBeGreaterThanOrEqual(first!.box.right - 0.5);
              } else {
                expect(second!.box.right).toBeLessThanOrEqual(first!.box.left + 0.5);
              }
            }
          }
        }
      }
    }
  }
});

test.describe('touch input', () => {
  test.use({ hasTouch: true });
  test('[BUG-054] #54 week numbers preserve date hit ownership at every edge', async ({ page }) => {
    await page.goto('/calendar-slots');
    await page.getByLabel('Target parent width', { exact: true }).selectOption('360');

    for (const weeks of [false, true]) {
      await page.getByLabel('Target week numbers', { exact: true }).setChecked(weeks);

      for (const root of ['calendar-target-root', 'calendar-target-range']) {
        const day = page.getByTestId(root).locator('[data-calendar-current] button[data-date="2024-02-07"]').first();

        await day.scrollIntoViewIfNeeded();
        await day.evaluate((node) => {
          let hits = 0;

          node.addEventListener('click', () => {
            hits += 1;
            node.setAttribute('data-hits', String(hits));
          });
        });

        for (const [x, y] of [
          [1, 24],
          [47, 24],
          [24, 1],
          [24, 47],
        ] as const) {
          await day.click({ position: { x, y } });
          await day.tap({ position: { x, y } });
        }

        await expect(day).toHaveAttribute('data-hits', '8');
      }
    }
  });
});
