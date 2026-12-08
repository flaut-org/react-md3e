import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { recordMotion, captureFrames } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

test('[ACC-012] streaming sends the shell before deferred panels with automatic family CSS', async ({ baseURL }) => {
  const response = await fetch(new URL('/accordions', baseURL));
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let html = '';
  let fallbackBeforePanel = false;

  for (;;) {
    const { value, done } = await reader.read();

    if (done) {
      break;
    }

    html += decoder.decode(value, { stream: true });

    if (html.includes('data-testid="streaming-fallback"') && !html.includes('data-testid="streamed"')) {
      fallbackBeforePanel = true;
    }
  }

  expect(fallbackBeforePanel).toBe(true);
  expect(html).toContain('data-testid="streamed"');

  const files = [...new Set([...html.matchAll(/href="([^"?]+\.css(?:\?[^"]*)?)"/g)].map((match) => match[1]!))];
  const css = (await Promise.all(files.map(async (file) => (await fetch(new URL(file, baseURL))).text()))).join('\n');

  expect(css).toContain('--md-comp-accordion-summary-min-height');
  expect(css).toContain('--md-comp-accordion-details-padding');
  expect(css).toContain('--md-comp-accordion-actions-padding');
  expect(css).not.toMatch(/md3e-Shape-|md3-slider-active|md3-calendar-enter/);
});

test('[ACC-013] narrow action rows preserve each control label inside its hitbox', async ({ page }) => {
  await page.goto('/accordions');

  const actions = page.getByTestId('custom').locator('.md3e-AccordionActions-root');

  await actions.evaluate((node) => {
    const element = node;

    element.style.inlineSize = '160px';
  });

  const geometry = await actions.getByRole('button').evaluateAll((buttons) =>
    buttons.map((button) => {
      const bounds = button.getBoundingClientRect();
      const label = button.querySelector('.md3e-Button-label')!.getBoundingClientRect();

      return { left: bounds.left, right: bounds.right, labelLeft: label.left, labelRight: label.right };
    }),
  );

  for (const bounds of geometry) {
    expect(bounds.labelLeft).toBeGreaterThanOrEqual(bounds.left - 0.5);
    expect(bounds.labelRight).toBeLessThanOrEqual(bounds.right + 0.5);
  }

  await expect(actions).toHaveCSS('overflow-x', 'auto');
});

test('[ACC-001] MUI controlled expansion receives one event-first synthetic callback and can reject updates', async ({
  page,
}) => {
  await page.goto('/accordions');

  const first = page.getByRole('button', { name: 'Controlled first', exact: true });
  const second = page.getByRole('button', { name: 'Controlled second', exact: true });

  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByTestId('change-event')).toHaveText('click:true:true');
  await expect(page.getByTestId('change-count')).toHaveText('1');
  await second.click();
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(second).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByTestId('change-count')).toHaveText('2');
  await page.getByRole('button', { name: 'Rejected update', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Rejected update', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(page.getByTestId('change-event')).toHaveText('rejected:click:true');
});

test('[ACC-002] keyboard activation keeps focus and disabled or prevented summaries do not toggle', async ({
  page,
}) => {
  await page.goto('/accordions');

  const summary = page.getByRole('button', { name: 'Server panel', exact: true });

  await summary.focus();
  await summary.press('Enter');
  await expect(summary).toBeFocused();
  await expect(summary).toHaveAttribute('aria-expanded', 'true');
  await summary.press('Space');
  await expect(summary).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('button', { name: 'Disabled panel', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Prevented summary', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Prevented summary', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

test('[ACC-003] kept content retains values without closed focus targets and opt-in unmount resets state', async ({
  page,
}) => {
  await page.goto('/accordions');

  const retained = page.getByRole('button', { name: 'Retained note', exact: true });
  const input = page.getByLabel('Retained note input', { exact: true });

  await retained.click();
  await input.fill('remember');
  await retained.click();
  await expect(input).not.toBeVisible();
  await expect(input).toBeAttached();
  await retained.press('Tab');
  await expect(input).not.toBeFocused();
  await retained.click();
  await expect(input).toHaveValue('remember');

  const unmounted = page.getByRole('button', { name: 'Unmounted note', exact: true });
  const unmountedInput = page.getByRole('textbox', { name: 'Unmounted note input' });

  await expect(unmountedInput).toHaveCount(0);
  await unmounted.click();
  await unmountedInput.fill('discard');
  await unmounted.click();
  await expect(unmountedInput).toHaveCount(0);
  await unmounted.click();
  await expect(unmountedInput).toHaveValue('initial');

  const lazy = page.getByRole('button', { name: 'Lazy note', exact: true });

  await expect(page.getByLabel('Lazy note input')).toHaveCount(0);
  await lazy.click();
  await page.getByLabel('Lazy note input').fill('lazy retained');
  await lazy.click();
  await lazy.click();
  await expect(page.getByLabel('Lazy note input')).toHaveValue('lazy retained');
});

test('[ACC-004] server and streamed summary identities survive hydration with semantic headings and regions', async ({
  page,
  request,
}) => {
  const response = await request.get('/accordions');
  const html = await response.text();

  expect(html).toContain('aria-controls="server-region"');
  expect(html).toContain('aria-labelledby="server-summary"');
  expect(html).toContain('Server-rendered body, retained for SEO.');
  await page.goto('/accordions');
  await expect(page.getByTestId('streamed').getByRole('button')).toHaveAttribute('id', 'streamed-summary');
  await expect(page.getByRole('region', { name: 'Streamed panel', exact: true })).toHaveAttribute(
    'id',
    'streamed-region',
  );
  await expect(page.getByTestId('custom').getByRole('heading', { level: 2 })).toHaveText('Custom slots');
  await page.getByRole('button', { name: 'Server panel', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Server panel', exact: true })).toHaveAttribute('id', 'server-region');
  await page.getByRole('button', { name: 'Independent sibling', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Server panel', exact: true })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
});

test('[ACC-010] native slots compose refs and component tokens inherit with ordinary class overrides', async ({
  page,
}) => {
  await page.goto('/accordions');

  const root = page.getByTestId('custom');

  await expect(root).toHaveCSS('border-radius', '0px');
  await expect(root.getByRole('button', { name: 'Custom slots' })).toHaveCSS('min-block-size', '60px');
  await expect(root.locator('.md3e-AccordionDetails-root')).toHaveCSS('padding', '12px 30px');
  await expect(root.locator('.md3e-AccordionDetails-root')).toHaveCSS('color', 'rgb(35, 90, 55)');
  await expect(root.locator('.md3e-AccordionActions-root')).toHaveCSS('gap', '0px');
  await root.getByRole('button', { name: 'Custom slots' }).click();
  await expect(page.getByTestId('change-event')).toHaveText('refs:true');
  await expect(root.getByRole('button', { name: 'Custom slots' })).toHaveAttribute('data-expanded', 'false');
});

test('[ACC-007] normal expansion and collapse preserve paired panel and sibling spatial relationships', async ({
  page,
}, testInfo) => {
  await page.goto('/accordions');

  const root = page.getByTestId('server-first');
  const summary = root.getByRole('button', { name: 'Server panel', exact: true });

  for (const action of ['open', 'close']) {
    const recorder = await recordMotion(page, {
      root: '[data-testid="server-first"]',
      heading: '[data-testid="server-first"] .md3e-Accordion-heading',
      panel: '[data-testid="server-first"] .md3e-Accordion-transition',
      sibling: '[data-testid="server-second"]',
    });

    await summary.click();
    await captureFrames(page, testInfo, action, 3, 1);
    await expect.poll(() => root.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);

    const recording = await recorder.stop(testInfo, `${action}-motion`);

    expectSpatialConstraints(
      recording,
      [
        { id: 'ACC-007-heading-panel', kind: 'gap', target: 'heading', other: 'panel', axis: 'y', min: 0, max: 0 },
        { id: 'ACC-007-sibling', kind: 'gap', target: 'root', other: 'sibling', axis: 'y', min: 0, max: 40 },
        { id: 'ACC-007-inline', kind: 'relative', target: 'panel', other: 'root', metric: 'x', min: 0, max: 0 },
      ],
      { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 3 },
    );

    const heights = recording.frames
      .map((frame) => frame.elements.panel?.height)
      .filter((height): height is number => height !== undefined && height > 0);

    expect(new Set(heights.map((height) => Math.round(height))).size).toBeGreaterThan(3);
  }
});

test('[ACC-011] reduced-motion expansion removes finite transitions while preserving disclosure input', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/accordions');

  const summary = page.getByRole('button', { name: 'Retained note', exact: true });

  await summary.click();
  await expect(summary).toHaveCSS('transition-duration', '0s');
  await expect(page.getByTestId('retained').locator('.md3e-Accordion-transition')).toHaveCSS(
    'transition-duration',
    '0s',
  );
  await summary.press('Space');
  await expect(summary).toHaveAttribute('aria-expanded', 'false');
});

test('[ACC-009] compact RTL and large text wrap without horizontal overflow and nested controls remain usable', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/accordions');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '24px';
  });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  const long = page.getByTestId('long').getByRole('button').first();
  const rtlIcon = await page.getByTestId('rtl').locator('.md3e-AccordionSummary-expandIconWrapper').boundingBox();
  const rtlLabel = await page.getByTestId('rtl').locator('.md3e-AccordionSummary-content').boundingBox();

  expect((await long.boundingBox())?.height).toBeGreaterThan(64);
  expect(rtlIcon!.x + rtlIcon!.width).toBeLessThanOrEqual(rtlLabel!.x);
  await page.getByRole('button', { name: 'Nested controls', exact: true }).click();
  await page.getByRole('button', { name: 'Nested panel', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Nested panel', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Open accordion dialog', exact: true }).click();
  await page.getByLabel('Dialog note', { exact: true }).fill('dialog works');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Open accordion popover', exact: true }).click();
  await page.getByLabel('Popover note', { exact: true }).fill('popover works');
  await page.keyboard.press('Escape');
  await page.screenshot({ path: testInfo.outputPath('compact-rtl.png'), fullPage: true });
});

test('[ACC-008] default light and dark panels provide accessible names without hydration or axe errors', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/accordions');
  await expect(page.getByTestId('dark').getByRole('region')).toBeVisible();
  await expect(page.getByTestId('server-first').getByRole('button')).toHaveCSS('min-block-size', '48px');
  await expect(page.getByTestId('dark').getByRole('button')).toHaveCSS('min-block-size', '64px');

  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
  expect(errors).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath('light-dark.png'), fullPage: true });
});
