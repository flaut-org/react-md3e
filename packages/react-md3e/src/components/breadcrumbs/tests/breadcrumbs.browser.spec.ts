import { expect, test } from '@playwright/test';
import type { Page, TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { breadcrumbsClasses, breadcrumbsTokens } from '@flaut-travel/react-md3e/breadcrumbs';
import { buttonClasses, buttonTokens } from '@flaut-travel/react-md3e/button';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { captureFrames, recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

const theme = createTheme({ sourceColor: '#386a20', typography: { plainFontFamily: 'Arial, sans-serif' } });
const rgb = (hex: string) =>
  `rgb(${hex
    .slice(1)
    .match(/../g)!
    .map((part) => parseInt(part, 16))
    .join(', ')})`;

test('[BC-001] landmarks ordered destinations and hidden separators preserve fragment composition', async ({
  page,
}) => {
  await page.goto('/breadcrumbs');

  const basic = page.getByRole('navigation', { name: 'basic hierarchy' });
  const list = basic.getByRole('list');

  await expect(basic).toHaveJSProperty('tagName', 'NAV');
  await expect(list).toHaveJSProperty('tagName', 'OL');
  await expect(list.getByRole('listitem')).toHaveCount(3);
  await expect(basic.locator(`.${breadcrumbsClasses.separator}`)).toHaveCount(2);
  await expect(list.getByRole('listitem').last()).toContainText('Kyiv');
  await expect(page.getByTestId('basic-current')).toHaveAttribute('aria-current', 'page');
  await expect(page.getByTestId('fragment-breadcrumbs').getByRole('listitem')).toHaveCount(3);
  await expect(page.getByTestId('fragment-breadcrumbs').getByRole('link').first()).toHaveText('Router ancestor');
  await expect(page.getByTestId('empty-breadcrumbs')).toHaveCount(0);
  await expect(page.getByTestId('single-breadcrumbs').getByRole('listitem')).toHaveCount(1);
  await expect(page.getByTestId('single-breadcrumbs').locator(`.${breadcrumbsClasses.separator}`)).toHaveCount(0);

  for (const separator of await basic.locator(`.${breadcrumbsClasses.separator}`).all()) {
    await expect(separator).toHaveAttribute('aria-hidden', 'true');
    await expect(separator).toHaveAttribute('inert', '');
  }

  expect(await list.ariaSnapshot()).not.toContain('separator');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('[BC-002] current-page semantics stay on consumer links or static labels', async ({ page }) => {
  await page.goto('/breadcrumbs');

  const label = page.getByTestId('basic-current');
  const currentLink = page.getByTestId('scroll-breadcrumbs').getByRole('link').last();

  await expect(label).toHaveJSProperty('tagName', 'SPAN');
  await expect(label).toHaveAttribute('aria-current', 'page');
  await expect(label).not.toHaveAttribute('tabindex');
  await expect(currentLink).toHaveAttribute('aria-current', 'page');
  await expect(currentLink).toHaveAttribute('href', '#breadcrumb-destination');
  await expect(page.getByTestId('basic-breadcrumbs').locator('[aria-current]')).toHaveCount(1);
  await expect(page.getByTestId('basic-breadcrumbs').getByRole('listitem').last()).not.toHaveAttribute('aria-current');
});

test('[BC-013] undefined native label props keep the default navigation name', async ({ page }) => {
  await page.goto('/breadcrumbs');

  const trail = page.getByTestId('undefined-label-breadcrumbs');

  await expect(trail).toHaveAccessibleName('Breadcrumb');
  await expect(trail).toHaveAttribute('aria-label', 'Breadcrumb');
  await expect(trail.getByRole('listitem')).toHaveCount(1);
});

test('[BC-003] native keyboard pointer and emulated touch navigate once without form submission', async ({
  browser,
  page,
}) => {
  await page.goto('/breadcrumbs');

  const link = page.getByTestId('breadcrumb-interactive-link');
  const trail = page.getByTestId('interactive-breadcrumbs');

  await link.click();
  await expect(page).toHaveURL(/#breadcrumb-destination$/);
  await expect(page.getByTestId('breadcrumb-counts')).toHaveText('1 navigations, 0 submissions');
  await link.focus();
  await page.keyboard.press('Tab');
  await expect(trail.getByRole('link').nth(1)).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('breadcrumb-counts')).toHaveText('2 navigations, 0 submissions');
  await expect(trail.getByRole('listitem')).toHaveCount(3);
  await expect(trail.getByRole('link').nth(1)).toHaveText('Deferred router ancestor');

  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    baseURL: String(test.info().project.use.baseURL),
  });

  try {
    const touch = await context.newPage();

    await touch.goto('/breadcrumbs');
    await touch.getByTestId('breadcrumb-interactive-link').tap();
    await expect(touch).toHaveURL(/#breadcrumb-destination$/);
    await expect(touch.getByTestId('breadcrumb-counts')).toHaveText('1 navigations, 0 submissions');
  } finally {
    await context.close();
  }
});

test('[BC-004] Button visual and expanded touch targets fit the breadcrumb list', async ({ page }, testInfo) => {
  await page.goto('/breadcrumbs');

  const first = page.getByTestId('basic-home');
  const second = page.getByTestId('basic-places');

  for (const link of [first, second]) {
    const bounds = await link.boundingBox();

    expect(bounds).not.toBeNull();
    expect(bounds!.width).toBeGreaterThanOrEqual(48);
    expect(bounds!.height).toBe(40);

    for (const edge of ['top', 'bottom'] as const) {
      expect(
        await link.evaluate((node, targetEdge) => {
          const box = node.getBoundingClientRect();
          const y = targetEdge === 'top' ? box.top - 3.5 : box.bottom + 3.5;

          return node.contains(document.elementFromPoint(box.x + box.width / 2, y));
        }, edge),
      ).toBe(true);
    }

    expect(
      await link.evaluate((node) => {
        const box = node.getBoundingClientRect();

        return node.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
      }),
    ).toBe(true);
  }

  await first.hover();
  await expect(first).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(first).toHaveCSS('text-decoration-line', 'none');
  await page.screenshot({ path: testInfo.outputPath('hover.png') });
  await first.focus();
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect(second).toHaveCSS('outline-width', '3px');
  await expect(second).toHaveCSS('outline-offset', '3px');

  const clearance = await second.evaluate((node) => {
    const bounds = node.getBoundingClientRect();
    const list = node.closest('ol')!.getBoundingClientRect();

    return { top: bounds.top - list.top, bottom: list.bottom - bounds.bottom };
  });

  expect(clearance.top).toBeGreaterThanOrEqual(6 - 0.5);
  expect(clearance.bottom).toBeGreaterThanOrEqual(6 - 0.5);
  await page.screenshot({ path: testInfo.outputPath('keyboard-focus.png') });
});

test('[BC-005] narrow enlarged and unbroken labels wrap without document overflow or orphan separators', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto('/breadcrumbs');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '32px';
  });

  const trail = page.getByTestId('wrap-breadcrumbs');

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await trail.evaluate((node) => node.scrollWidth <= node.clientWidth + 0.5)).toBe(true);

  const groups = await trail.locator(`.${breadcrumbsClasses.item}`).evaluateAll((nodes) =>
    nodes.map((node) => {
      const box = node.getBoundingClientRect();
      const separator = node.querySelector('.md3e-Breadcrumbs-separator')?.getBoundingClientRect();
      const destination = node.lastElementChild!.getBoundingClientRect();

      return {
        x: box.x,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
        separator: separator
          ? { left: separator.left, right: separator.right, top: separator.top, bottom: separator.bottom }
          : null,
        destination: {
          left: destination.left,
          right: destination.right,
          top: destination.top,
          bottom: destination.bottom,
        },
      };
    }),
  );

  expect(groups.at(-1)!.top).toBeGreaterThan(groups[0]!.top);

  for (const group of groups) {
    expect(group.x).toBeGreaterThanOrEqual(-0.5);
    expect(group.right).toBeLessThanOrEqual(320.5);
    expect(group.destination.right).toBeLessThanOrEqual(group.right + 0.5);

    if (group.separator) {
      expect(group.separator.right).toBeLessThanOrEqual(group.destination.left + 0.5);
      expect(group.separator.top).toBeGreaterThanOrEqual(group.top - 0.5);
      expect(group.separator.bottom).toBeLessThanOrEqual(group.bottom + 0.5);
    }
  }

  await trail.screenshot({ path: testInfo.outputPath('narrow-large-text.png') });
});

test('[BC-006] a single row retains names and reveals keyboard focused links inside its scroll container', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/breadcrumbs');

  const trail = page.getByTestId('scroll-breadcrumbs');
  const list = trail.getByRole('list');
  const links = trail.getByRole('link');

  await expect(links).toHaveCount(4);
  expect(await list.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await links.first().focus();

  for (let index = 1; index < 4; index += 1) {
    await page.keyboard.press('Tab');
    await expect(links.nth(index)).toBeFocused();
  }

  const visible = await links.last().evaluate((node) => {
    const box = node.getBoundingClientRect();
    const parent = node.closest('ol')!.getBoundingClientRect();

    return {
      left: box.left - parent.left,
      right: parent.right - box.right,
      text: node.textContent,
      ellipsis: getComputedStyle(node).textOverflow,
    };
  });

  expect(visible.text).toBe('Current destination');
  expect(visible.ellipsis).not.toBe('ellipsis');
  expect(visible.left).toBeGreaterThanOrEqual(6 - 0.5);
  expect(visible.right).toBeGreaterThanOrEqual(6 - 0.5);
  await expect(links.last()).toHaveAttribute('aria-current', 'page');
  await trail.screenshot({ path: testInfo.outputPath('single-row-focused.png') });
});

test('[BC-007] Material themes child styles and forced colors retain readable hierarchy and focus', async ({
  page,
}, testInfo) => {
  await page.goto('/breadcrumbs');
  await expect(page.getByTestId('basic-home')).toHaveCSS('color', rgb(theme.schemes.light.primary));
  await expect(page.getByTestId('basic-current')).toHaveCSS('color', rgb(theme.schemes.light.onSurface));
  await expect(page.getByTestId('basic-breadcrumbs')).toHaveCSS('font-size', '14px');
  await expect(page.getByTestId('dark-home')).toHaveCSS('color', rgb(theme.schemes.dark.primary));
  await expect(page.getByTestId('dark-current')).toHaveCSS('color', rgb(theme.schemes.dark.onSurface));
  await expect(page.getByTestId('breadcrumb-colored')).toHaveCSS('color', rgb(theme.schemes.light.tertiary));
  await expect(page.getByTestId('breadcrumb-colored')).toHaveCSS('font-size', '14px');
  await page.screenshot({ path: testInfo.outputPath('light-dark-themes.png'), fullPage: true });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.getByTestId('basic-home').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('basic-places')).toHaveCSS('outline-style', 'solid');
  await expect(page.getByTestId('basic-places')).toHaveCSS('forced-color-adjust', 'auto');
  await page.screenshot({ path: testInfo.outputPath('forced-colors.png') });
});

async function checkStaticGeometry(page: Page, testInfo: TestInfo, reducedMotion: 'no-preference' | 'reduce') {
  await page.emulateMedia({ reducedMotion });
  await page.goto('/breadcrumbs');

  const first = page.getByTestId('basic-home');
  const baseline = await first.boundingBox();
  const recording = await recordMotion(page, {
    root: '[data-testid="basic-breadcrumbs"]',
    first: '[data-testid="basic-home"]',
    second: '[data-testid="basic-places"]',
  });

  await first.hover();
  await first.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await page.evaluate(async () => {
    for (let index = 0; index < 8; index += 1) {
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });
    }
  });

  const data = await recording.stop(testInfo);

  expectSpatialConstraints(
    data,
    [
      { id: 'target-x', kind: 'range', target: 'first', metric: 'x', min: baseline!.x, max: baseline!.x },
      { id: 'target-y', kind: 'range', target: 'first', metric: 'y', min: baseline!.y, max: baseline!.y },
      { id: 'button-visual-height', kind: 'range', target: 'first', metric: 'height', min: 40, max: 40 },
      { id: 'target-contained', kind: 'containment', target: 'first', boundary: 'root' },
      { id: 'aligned-links', kind: 'relative', target: 'first', other: 'second', metric: 'y', min: 0, max: 0 },
    ],
    { tolerancePx: 0.5, minSamples: 6, maxFrameGapMs: 100 },
  );

  // Button's existing opacity/shape effects are permitted; its actual layout must stay stable.

  await captureFrames(page, testInfo, 'static-focused-state', 2, 1);
}

test('[BC-008] normal motion hover and focus preserve native intermediate geometry', async ({ page }, testInfo) => {
  await checkStaticGeometry(page, testInfo, 'no-preference');
});

test('[BC-008] reduced motion hover and focus preserve native intermediate geometry', async ({ page }, testInfo) => {
  await checkStaticGeometry(page, testInfo, 'reduce');
});

test('[BC-009] RTL hierarchy directional chevrons custom separators and Card composition preserve layout', async ({
  page,
}, testInfo) => {
  await page.goto('/breadcrumbs');

  const rtl = page.getByTestId('rtl-breadcrumbs');
  const first = await rtl.getByRole('link').first().boundingBox();
  const second = await rtl.getByRole('link').last().boundingBox();

  expect(first!.x).toBeGreaterThan(second!.x);
  await expect(rtl).toHaveCSS('direction', 'rtl');

  const chevron = await rtl
    .locator(`.${breadcrumbsClasses.defaultSeparator}`)
    .first()
    .evaluate((node) => {
      const pseudo = getComputedStyle(node, '::before');

      return {
        content: pseudo.content,
        direction: pseudo.direction,
        unicodeBidi: pseudo.unicodeBidi,
        transform: pseudo.transform,
      };
    });

  // Native Unicode mirroring follows dir independently of lang and avoids consumer :dir-to-:lang lowering.
  expect(chevron).toEqual({ content: '"›"', direction: 'rtl', unicodeBidi: 'isolate', transform: 'none' });
  await expect(page.getByTestId('slash-breadcrumbs').locator(`.${breadcrumbsClasses.separator}`)).toHaveText([
    '/',
    '/',
  ]);
  await expect(page.getByTestId('card-breadcrumbs').getByRole('link')).toHaveCount(2);
  await rtl.screenshot({ path: testInfo.outputPath('rtl.png') });
});

test('[BC-010] production streaming and deferred server children hydrate without runtime styling', async ({ page }) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => {
    errors.push(error.message);
  });
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  await page.goto('/breadcrumbs');
  await expect(page.getByTestId('streamed-breadcrumbs').getByRole('link')).toHaveCSS('min-height', '40px');
  await expect(page.getByTestId('interactive-breadcrumbs').getByRole('listitem')).toHaveCount(3);

  const styles = await page.locator('style').count();

  await page.getByTestId('breadcrumb-interactive-link').click();
  await expect(page.getByTestId('breadcrumb-counts')).toHaveText('1 navigations, 0 submissions');
  expect(await page.locator('style').count()).toBe(styles);
  expect(errors).toEqual([]);
});

test('[BC-011] ancestor tokens stable native slot classes and ordinary class overrides work together', async ({
  page,
}) => {
  await page.goto('/breadcrumbs');

  const trail = page.getByTestId('custom-breadcrumbs');
  const link = trail.getByRole('link').first();

  await expect(trail).toContainClass(breadcrumbsClasses.root);
  await expect(trail.getByRole('list')).toContainClass(breadcrumbsClasses.list);
  await expect(trail.getByRole('listitem').last()).toContainClass(breadcrumbsClasses.lastItem);
  await expect(link).toHaveCSS('color', 'rgb(92, 44, 142)');
  await expect(trail.locator('[aria-current]')).toHaveCSS('color', 'rgb(122, 52, 42)');
  await expect(trail.locator(`.${breadcrumbsClasses.separator}`).first()).toHaveCSS('color', 'rgb(45, 87, 58)');
  await expect(trail.getByRole('list')).toHaveCSS('column-gap', '20px');
  await expect(trail).toHaveCSS('font-size', '20px');
  await expect(link).toHaveCSS('border-radius', '12px');
  await link.hover();
  await expect(link).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(link).toHaveCSS('text-decoration-line', 'none');
  await trail.evaluate((node, token) => {
    node.style.setProperty(token, '24px');
  }, breadcrumbsTokens.gap);
  await expect(trail.getByRole('listitem').last()).toHaveCSS('column-gap', '24px');
});

test('[BC-012] composed Button focus tokens retain their own control contract', async ({ page }) => {
  await page.goto('/breadcrumbs');

  const first = page.getByTestId('basic-home');

  await first.evaluate((node, tokens) => {
    node.style.setProperty(tokens.focusIndicatorColor, 'rgb(70 40 150)');
    node.style.setProperty(tokens.focusIndicatorWidth, '2px');
    node.style.setProperty(tokens.focusIndicatorOffset, '1px');
  }, buttonTokens);
  await page.getByTestId('basic-places').focus();
  await page.keyboard.press('Shift+Tab');
  await expect(first).toBeFocused();
  await expect(first).toHaveCSS('outline-color', 'rgb(70, 40, 150)');
  await expect(first).toHaveCSS('outline-width', '2px');
  await expect(first).toHaveCSS('outline-offset', '1px');
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('basic-places')).toHaveCSS('outline-width', '3px');
});

test('[BC-014] breadcrumb Button controls never underline on hover focus or press', async ({ page }, testInfo) => {
  await page.goto('/breadcrumbs');

  const first = page.getByTestId('basic-home');
  const second = page.getByTestId('basic-places');

  for (const control of [first, second]) {
    await expect(control).toContainClass(buttonClasses.root);
    await expect(control).toHaveAttribute('data-variant', 'text');
    await expect(control).toHaveCSS('padding-inline-start', '16px');
    await expect(control).toHaveCSS('text-decoration-line', 'none');
  }

  await first.hover();
  await expect
    .poll(async () => first.evaluate((node) => Number(getComputedStyle(node, '::before').opacity)))
    .toBeCloseTo(0.08, 3);
  await expect(first).toHaveCSS('text-decoration-line', 'none');
  await page.getByTestId('basic-breadcrumbs').screenshot({ path: testInfo.outputPath('button-hover.png') });
  await first.focus();
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect(second).toHaveCSS('text-decoration-line', 'none');
  await page.getByTestId('basic-breadcrumbs').screenshot({ path: testInfo.outputPath('button-focus.png') });
  await second.hover();
  await page.mouse.down();
  await expect(second).toHaveCSS('text-decoration-line', 'none');
  await expect(second.locator('[data-md3-ripple-ink]')).toHaveCount(1);
  await second.screenshot({ path: testInfo.outputPath('button-pressed.png') });
  await page.mouse.up();
});

test('[BC-015] no-href breadcrumb Buttons activate once by pointer keyboard and touch without submitting', async ({
  browser,
  page,
}) => {
  await page.goto('/breadcrumbs');

  const action = page.getByTestId('breadcrumb-action');

  await expect(action).toHaveJSProperty('tagName', 'BUTTON');
  await expect(action).toHaveAttribute('type', 'button');
  await action.click();
  await expect(page.getByTestId('breadcrumb-actions')).toHaveText('1 actions, 0 submissions');
  await action.focus();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('breadcrumb-actions')).toHaveText('2 actions, 0 submissions');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('breadcrumb-actions')).toHaveText('3 actions, 0 submissions');

  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    baseURL: String(test.info().project.use.baseURL),
  });

  try {
    const touch = await context.newPage();

    await touch.goto('/breadcrumbs');
    await touch.getByTestId('breadcrumb-action').tap();
    await expect(touch.getByTestId('breadcrumb-actions')).toHaveText('1 actions, 0 submissions');
  } finally {
    await context.close();
  }
});

test('[BC-016] disabled breadcrumb action and href Buttons cannot activate or navigate', async ({ page }) => {
  await page.goto('/breadcrumbs');

  const action = page.getByTestId('breadcrumb-disabled-action');
  const navigation = page.getByTestId('breadcrumb-disabled-link');

  await expect(action).toBeDisabled();
  await expect(navigation).toHaveAttribute('aria-disabled', 'true');
  await expect(navigation).not.toHaveAttribute('href');

  for (const control of [action, navigation]) {
    await control.scrollIntoViewIfNeeded();

    const box = await control.boundingBox();

    await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
  }

  await expect(page).toHaveURL(/\/breadcrumbs$/);
  await expect(page.getByTestId('breadcrumb-counts')).toHaveText('0 navigations, 0 submissions');
  await expect(page.getByTestId('breadcrumb-actions')).toHaveText('0 actions, 0 submissions');
  await page.getByTestId('breadcrumb-action').focus();
  await page.keyboard.press('Tab');
  await expect(action).not.toBeFocused();
  await expect(navigation).not.toBeFocused();
});

test('[BC-017] href breadcrumb Buttons preserve native new-tab navigation', async ({ page }) => {
  await page.goto('/breadcrumbs');

  const link = page.getByTestId('basic-home');
  const popupReady = page.context().waitForEvent('page');

  await expect(link).toHaveJSProperty('tagName', 'A');
  await expect(link).toContainClass(buttonClasses.root);
  await link.click({ button: 'middle' });

  const popup = await popupReady;

  await popup.waitForLoadState();
  await expect(popup).toHaveURL(/#breadcrumb-destination$/);
  await expect(page).toHaveURL(/\/breadcrumbs$/);
  await popup.close();
});
