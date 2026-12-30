import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

async function openFitPicker(page: Page, id: string, modal = true) {
  const trigger = page.getByTestId(`open-fit-${id}`);

  await expect(trigger).toHaveAttribute('data-fit-trigger', modal ? 'modal' : 'docked');
  await trigger.click();

  return trigger;
}

async function settledPaper(paper: Locator) {
  await expect(paper).toBeVisible();
  await paper.evaluate(async (element) => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
    await Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished.catch(() => {})));
  });
}

async function expectCompleteCalendars(paper: Locator, footprint: number, viewportWidth: number) {
  const geometry = await paper.evaluate((element) => {
    const paperBox = element.getBoundingClientRect();
    const calendars = [...element.querySelectorAll('[data-md3-calendar]')].map((calendar) => {
      const box = calendar.getBoundingClientRect();

      return { left: box.left, right: box.right, width: box.width };
    });
    const days = [...element.querySelectorAll('[data-calendar-current] button[data-date]')]
      .filter(
        (day) =>
          !day.closest('[hidden], [inert], [aria-hidden="true"]') && getComputedStyle(day).visibility !== 'hidden',
      )
      .map((day) => {
        const box = day.getBoundingClientRect();

        return { width: box.width, height: box.height };
      });

    return { paper: { left: paperBox.left, right: paperBox.right }, calendars, days };
  });

  expect(geometry.paper.left).toBeGreaterThanOrEqual(-0.5);
  expect(geometry.paper.right).toBeLessThanOrEqual(viewportWidth + 0.5);
  expect(geometry.calendars.length).toBeGreaterThan(0);
  expect(geometry.days.length).toBeGreaterThan(0);

  for (const calendar of geometry.calendars) {
    expect(calendar.width).toBeGreaterThanOrEqual(footprint - 0.5);
    expect(calendar.left).toBeGreaterThanOrEqual(geometry.paper.left - 0.5);
    expect(calendar.right).toBeLessThanOrEqual(geometry.paper.right + 0.5);
  }

  for (const day of geometry.days) {
    expect(day.width).toBeGreaterThanOrEqual(47.5);
    expect(day.height).toBeGreaterThanOrEqual(47.5);
  }
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(reducedMotion, () => {
    test.use({ reducedMotion });

    test('[PCF-001] modal picker fit respects complete day targets and Dialog gutters', async ({ page }) => {
      const scenarios = [
        { width: 390, height: 900, id: 'single-week', mode: 'input', fullscreen: true },
        { width: 420, height: 900, id: 'single-week', mode: 'calendar', fullscreen: true },
        { width: 480, height: 900, id: 'single-week', mode: 'calendar', fullscreen: false },
        { width: 390, height: 900, id: 'single-ordinary', mode: 'calendar', fullscreen: true },
        { width: 420, height: 900, id: 'single-ordinary', mode: 'calendar', fullscreen: false },
        { width: 320, height: 900, id: 'single-ordinary', mode: 'input', fullscreen: true },
        { width: 420, height: 900, id: 'constrained-week', mode: 'input', fullscreen: false },
        { width: 390, height: 900, id: 'fullscreen-week', mode: 'input', fullscreen: true },
        { width: 420, height: 900, id: 'fullscreen-week', mode: 'calendar', fullscreen: true },
        { width: 840, height: 650, id: 'constrained-week', mode: 'input', fullscreen: false },
        { width: 840, height: 720, id: 'constrained-week', mode: 'calendar', fullscreen: false },
      ];

      for (const scenario of scenarios) {
        await page.setViewportSize({ width: scenario.width, height: scenario.height });
        await page.goto('/date-pickers');
        await openFitPicker(page, scenario.id);

        const paper = page.getByTestId(`fit-${scenario.id}-paper`);

        await expect(paper).toHaveAttribute('data-picker-modal', 'true');
        await expect(paper).toHaveAttribute('data-picker-mode', scenario.mode);
        await expect(paper).toHaveAttribute('data-picker-fullscreen', String(scenario.fullscreen));
        await settledPaper(paper);

        if (scenario.mode === 'calendar') {
          await expectCompleteCalendars(paper, scenario.id === 'single-ordinary' ? 360 : 408, scenario.width);
        } else {
          await expect(paper.locator('[data-md3-calendar]')).toHaveCount(0);
          await expect(paper.getByRole('textbox')).toHaveValue('02/29/2024');
          await expect(paper.locator('[data-picker-headline-row] button')).toBeDisabled();
        }

        await paper.screenshot({
          path: test.info().outputPath(`${scenario.id}-${scenario.width}-${scenario.height}.png`),
        });
        await page.keyboard.press('Escape');
        await expect(paper).not.toBeVisible();
      }
    });

    test('[PCF-001] week-number range pickers count complete docked panels and stack modal panels', async ({
      page,
    }) => {
      const scenarios = [
        { width: 840, mode: 'calendar', modal: false, panels: 2 },
        { width: 820, mode: 'calendar', modal: true, panels: 3 },
        { width: 420, mode: 'calendar', modal: true, panels: 3 },
        { width: 390, mode: 'input', modal: true, panels: 0 },
      ];

      for (const scenario of scenarios) {
        await page.setViewportSize({ width: scenario.width, height: 900 });
        await page.goto('/date-pickers');
        await openFitPicker(page, 'range-week', scenario.modal);

        const paper = page.getByTestId('fit-range-week-paper');

        await expect(paper).toHaveAttribute('data-picker-mode', scenario.mode);
        await expect(paper).toHaveAttribute('data-picker-modal', String(scenario.modal));
        await expect(paper.locator('[data-md3-calendar]')).toHaveCount(scenario.panels);
        await settledPaper(paper);

        if (scenario.mode === 'calendar') {
          await expectCompleteCalendars(paper, 408, scenario.width);

          if (!scenario.modal) {
            const geometry = await paper
              .locator('[data-md3-calendar]')
              .evaluateAll((calendars) => calendars.map((calendar) => calendar.getBoundingClientRect().toJSON()));
            const bounds = await paper.boundingBox();

            expect(Math.abs(geometry[1]!.top - geometry[0]!.top)).toBeLessThanOrEqual(0.5);
            expect(geometry[1]!.left).toBeGreaterThanOrEqual(geometry[0]!.right - 0.5);
            expect(bounds).not.toBeNull();
            expect(bounds!.width).toBeGreaterThanOrEqual(816 - 0.5);
            expect(bounds!.y).toBeGreaterThanOrEqual(8 - 0.5);
            expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(900 - 8 + 0.5);
          }
        } else {
          await expect(paper.getByRole('textbox')).toHaveCount(2);
          await expect(paper.locator('[data-picker-headline-row] button')).toBeDisabled();
        }

        await paper.screenshot({ path: test.info().outputPath(`range-week-${scenario.width}.png`) });
        await page.keyboard.press('Escape');
        await expect(paper).not.toBeVisible();
      }
    });

    test('[PCF-001] resizing between input fallback and a complete calendar preserves the draft', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 900 });
      await page.goto('/date-pickers');

      const trigger = await openFitPicker(page, 'single-week');

      const paper = page.getByTestId('fit-single-week-paper');
      const input = paper.getByRole('textbox');

      await expect(paper).toHaveAttribute('data-picker-mode', 'input');
      await input.fill('03/01/2024');
      await expect(input).toHaveValue('03/01/2024');
      await expect(page.getByTestId('picker-fit-changes')).not.toHaveText('0');

      const changesBeforeResize = await page.getByTestId('picker-fit-changes').textContent();

      await page.setViewportSize({ width: 420, height: 900 });
      await expect(paper).toHaveAttribute('data-picker-mode', 'calendar');
      await settledPaper(paper);
      await expectCompleteCalendars(paper, 408, 420);

      const selectedDate = paper.locator('[data-calendar-current] button[data-date="2024-03-01"]');

      await expect(selectedDate).toHaveAttribute('data-selected', 'true');
      await expect(selectedDate.locator('..')).toHaveAttribute('role', 'gridcell');
      await expect(selectedDate.locator('..')).toHaveAttribute('aria-selected', 'true');
      await expect(page.getByTestId('picker-fit-changes')).toHaveText(changesBeforeResize ?? '');
      await page.setViewportSize({ width: 390, height: 900 });
      await expect(paper).toHaveAttribute('data-picker-mode', 'input');
      await expect(input).toHaveValue('03/01/2024');
      await expect(page.getByTestId('picker-fit-changes')).toHaveText(changesBeforeResize ?? '');
      await paper.getByRole('button', { name: 'Cancel', exact: true }).click();
      await expect(paper).not.toBeVisible();
      await expect(trigger).toBeFocused();
      await expect(page.getByRole('textbox', { name: 'Week fit modal', exact: true })).toHaveValue('02/29/2024');
    });

    test('[PCF-002] fullscreen week-number pickers fill the viewport through default and forwarding paper slots', async ({
      page,
    }) => {
      for (const width of [420, 840]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto('/date-pickers');

        for (const id of [
          'fullscreen-week',
          'fullscreen-forwarding-week',
          'fullscreen-range-week',
          'fullscreen-range-forwarding-week',
        ]) {
          await openFitPicker(page, id);

          const paper = page.getByTestId(`fit-${id}-paper`);

          await expect(paper).toHaveAttribute('role', 'dialog');
          await expect(paper).toHaveAttribute('data-picker-fullscreen', 'true');
          await settledPaper(paper);

          const bounds = await paper.boundingBox();

          expect(bounds).not.toBeNull();
          expect(Math.abs(bounds!.x)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(bounds!.y)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(bounds!.width - width)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(bounds!.height - 900)).toBeLessThanOrEqual(0.5);
          await expectCompleteCalendars(paper, 408, width);
          await paper.screenshot({ path: test.info().outputPath(`fullscreen-${id}-${width}.png`) });
          await page.keyboard.press('Escape');
          await expect(paper).not.toBeVisible();
        }
      }
    });
  });
}

test.describe('touch input', () => {
  test.use({ hasTouch: true });
  test('[BUG-166] #166 compact touch pickers switch modes without shrinking days', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/date-pickers');

    for (const trigger of [
      page.getByTestId('open-fit-single-ordinary'),
      page.getByRole('region', { name: 'Range examples' }).locator('button[aria-haspopup]').nth(1),
    ]) {
      await trigger.tap();

      const paper = page.locator('[data-picker-mode]:visible');

      for (const [width, height] of [
        [320, 640],
        [320, 700],
        [360, 700],
        [375, 700],
        [390, 700],
        [320, 700],
      ] as const) {
        await page.setViewportSize({ width, height });
        await expect(paper).toHaveAttribute('data-picker-mode', width < 360 ? 'input' : 'calendar');
        await settledPaper(paper);

        if (width >= 360) {
          await expectCompleteCalendars(paper, 360, width);

          const day = paper.locator('[data-calendar-current] button[data-date]:not(:disabled)').nth(10);

          await day.tap();
        } else {
          await expect(paper.getByRole('textbox').first()).toBeVisible();
        }
      }

      await page.keyboard.press('Escape');
      await expect(paper).toBeHidden();
    }
  });
});
