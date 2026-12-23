import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { textFieldClasses } from '@flaut-travel/react-md3e/text-field';

test('[DOCS-001] the header and progress value fit narrow and desktop layouts', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);

  const progress = page.getByRole('progressbar', { name: 'Corner radius relative to maximum' });
  const label = page.getByText('75% of 32px', { exact: true });

  for (const width of [1440, 1180, 1061, 941, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(label).toBeVisible();

    const row = await progress.locator('..').boundingBox();
    const value = await label.boundingBox();

    expect(value!.x + value!.width).toBeLessThanOrEqual(row!.x + row!.width + 0.5);
  }

  await page.goto('components/');

  const filters = page.getByRole('group', { name: 'Filter by category' });
  const rows = await filters
    .getByRole('button')
    .evaluateAll((buttons) => [...new Set(buttons.map((button) => button.getBoundingClientRect().top))]);

  expect(rows.length).toBeGreaterThan(1);

  for (const [i, top] of rows.entries()) {
    if (i > 0) {
      expect(top - rows[i - 1]!).toBeGreaterThanOrEqual(48);
    }
  }
});

test('[DOCS-002] saved scheme and individual example themes update visible colors independently', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('components/button/');

  const preview = page.locator('#variants').getByRole('button', { name: 'Filled', exact: true });
  const toggle = page.getByRole('button', { name: 'Toggle preview theme' }).first();
  const header = page.getByRole('banner');

  await expect(preview).toHaveCSS('background-color', 'rgb(101, 87, 137)');
  await toggle.click();
  await expect(preview).toHaveCSS('background-color', 'rgb(205, 192, 236)');
  await expect(header).toHaveCSS('background-color', 'rgb(253, 247, 254)');
  await toggle.click();
  await page.getByRole('button', { name: 'Color scheme', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Dark' }).click();
  await expect(header).toHaveCSS('background-color', 'rgb(15, 13, 18)');
  await page.reload();
  await expect(header).toHaveCSS('background-color', 'rgb(15, 13, 18)');
  await expect(preview).toHaveCSS('background-color', 'rgb(205, 192, 236)');
});

test('[DOCS-003] keyboard search respects modal focus and reaches the selected API', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('components/button/');

  for (const name of ['Open navigation', 'On this page']) {
    const trigger = page.getByRole('button', { name, exact: true });

    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Control+k');
    await expect(page.locator('[aria-modal="true"]')).toHaveCount(1);
    await expect(page.getByRole('combobox', { name: 'Search documentation' })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }

  await page.keyboard.press('Control+k');

  const search = page.getByRole('combobox', { name: 'Search documentation' });

  await expect(search).toBeFocused();
  await search.fill('Button.variant');
  await expect(page.getByRole('option').first()).toContainText('Button.variant');
  await search.press('Enter');
  await expect(page).toHaveURL(/\/components\/button\/api\/#button-variant$/);
  await expect(page.locator('#button-variant')).toBeInViewport();
});

test('[DOCS-004] end-of-page links keep their section selected', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto('components/button/#disabled');

  const navigation = page.getByRole('navigation', { name: 'On this page' });

  for (const name of ['Disabled', 'Toggle buttons', 'Loading']) {
    const link = navigation.getByRole('link', { name, exact: true });

    if (name !== 'Disabled') {
      await link.click();
    }

    await expect(link).toHaveAttribute('aria-current', 'location');
  }

  const icons = page.getByRole('navigation', { name: 'Pagination' }).locator('.material-symbols-rounded');

  await expect(icons.first()).toHaveCSS('font-family', /"?Material Symbols Rounded"?/);
});

test('[DOCS-005] documentation landmarks, labels, and dark search results are accessible', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('guides/theming/');
  await page.evaluate(() => document.fonts.ready);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: /Search docs/ }).click();
  await page.getByRole('combobox', { name: 'Search documentation' }).fill('button');
  await expect(page.getByRole('option').first()).toContainText('Button');
  await page.getByRole('dialog').evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((a) => a.finished));
  });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("[DOCS-006] outlined and filled examples use the field's own focus indicator", async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('components/text-field/');

  const outlined = page.getByRole('textbox', { name: 'Your name' });
  const filled = page.getByRole('textbox', { name: 'City' });
  const notch = page.locator(`.${textFieldClasses.notchedOutline}`);
  const container = page.locator(`.${textFieldClasses.filled} .${textFieldClasses.input}`);

  await outlined.click();
  await expect(outlined).toBeFocused();
  await expect(outlined).toHaveCSS('outline-style', 'none');
  await expect(notch).toHaveCSS('border-top-width', '2px');
  await page.keyboard.press('Tab');
  await expect(filled).toBeFocused();
  await expect(filled).toHaveCSS('outline-style', 'none');
  await expect(notch).toHaveCSS('border-top-width', '1px');
  expect(await container.evaluate((el) => getComputedStyle(el, '::after').borderBottomWidth)).toBe('2px');
  await filled.fill('Kyiv');
  await page.keyboard.press('Shift+Tab');
  await expect(outlined).toBeFocused();
  await expect(filled).toHaveValue('Kyiv');
  expect(await container.evaluate((el) => getComputedStyle(el, '::after').borderBottomWidth)).toBe('1px');

  await page.goto('theming/');

  const trip = page.getByRole('textbox', { name: 'Trip name' });

  await trip.click();
  await expect(trip).toBeFocused();
  await expect(trip).toHaveCSS('outline-style', 'none');

  const search = page.getByRole('button', { name: /Search docs/ });

  await search.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(search).toBeFocused();
  await expect(search).toHaveCSS('outline-style', 'solid');
});

test('the component catalog, playground and copy action use the published API', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('components/');
  await page.getByRole('searchbox').fill('Button');
  await page.getByRole('link', { name: 'Button', exact: true }).click();

  const demo = page.locator('#playground');

  await demo.getByLabel('Variant').selectOption('tonal');
  await demo.getByRole('radio', { name: 'square' }).check();
  await demo.getByRole('checkbox', { name: 'Selected' }).click();
  await expect(demo.getByRole('button', { name: 'Sent' })).toHaveAttribute('aria-pressed', 'true');
  await demo.getByRole('button', { name: 'Copy' }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('variant="tonal" size="medium" shape="square" selected');
  await demo.getByLabel('Variant').selectOption('text');
  await expect(demo.getByRole('checkbox', { name: 'Selected' })).toHaveAttribute('aria-disabled', 'true');
});

test('the theme builder exports the chosen seed and resets to the original palette', async ({ page }) => {
  await page.goto('theming/');

  const seed = page.getByRole('textbox', { name: 'Seed color hex' });

  await seed.fill('#00775B');
  await expect(page.locator('pre')).toContainText('#00775b');
  await page.getByRole('button', { name: 'Preview dark mode' }).click();
  await page.getByRole('button', { name: 'View itinerary' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'CSS', exact: true }).click(),
  ]);

  expect(download.suggestedFilename()).toBe('theme.css');
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(seed).toHaveValue('#6750A4');
});

test.describe('static HTML', () => {
  test.use({ javaScriptEnabled: false });

  test('the exported reference remains readable without JavaScript', async ({ page }) => {
    await page.goto('components/button/api/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Button');
    await expect(page.locator('#button-variant')).toContainText('tonal');
  });
});

test('[DOCS-007] icon names reserve one glyph before the symbol font loads', async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route(/\.woff2$/, async (route) => {
    await pending;
    await route.continue();
  });

  const requested = page.waitForRequest(/\/symbols\..*\.woff2$/);

  await page.goto('./', { waitUntil: 'domcontentloaded' });
  await requested;

  const icons = page.locator('.material-symbols-rounded:visible');
  const sizes = () =>
    icons.evaluateAll((nodes) =>
      nodes.map((node) => {
        const { width, height } = node.getBoundingClientRect();

        return [width, height, parseFloat(getComputedStyle(node).fontSize)];
      }),
    );
  const before = await sizes();
  const heroPositions = async () => {
    const positions = [];

    for (const width of [320, 1061, 1728]) {
      await page.setViewportSize({ width, height: 900 });
      positions.push(
        await page
          .locator('main h1, main h1 + p, main a')
          .evaluateAll((nodes) => nodes.slice(0, 3).map((node) => node.getBoundingClientRect().top)),
      );
    }

    return positions;
  };
  const positions = await heroPositions();

  release();
  await page.evaluate(() => document.fonts.ready);
  expect(await heroPositions()).toEqual(positions);
  await page.setViewportSize({ width: 1280, height: 720 });
  expect(before.length).toBeGreaterThan(0);
  expect(before).toEqual(await sizes());

  for (const [width, height, size] of before) {
    expect(width).toBe(size);
    expect(height).toBe(size);
  }
});

test('[DOCS-008] Search examples filter flights, load stations and submit inline', async ({ page }) => {
  await page.goto('components/search/');

  const flights = page.getByRole('searchbox', { name: 'Search flights' });
  const dialog = page.getByRole('dialog');

  await expect(
    page.locator('#filter-flights, #station-search').getByRole('button', { name: 'Expand preview' }),
  ).toHaveCount(0);
  await flights.click();
  await expect(dialog).toHaveCSS('left', '0px');
  await expect(dialog).toHaveCSS('top', '0px');
  await dialog.getByRole('button', { name: 'Nonstop', exact: true }).click();
  await expect(dialog.getByText('Lisbon · 1 stop')).toHaveCount(0);
  await dialog.getByText('Madrid · Nonstop').click();
  await expect(dialog).toHaveCount(0);
  await expect(flights).toHaveValue('Madrid');
  await page.getByRole('searchbox', { name: 'Search stations' }).click();
  await dialog.getByRole('searchbox').fill('London');
  await expect(dialog.getByRole('progressbar')).toBeVisible();
  await expect(dialog.getByRole('listitem')).toHaveCount(2);
  await dialog.getByRole('searchbox').fill('Paris');
  await expect(dialog.getByText('No matching stations')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);

  const trips = page.getByRole('searchbox', { name: 'Search trips' });

  await trips.fill('Rome');
  await trips.press('Enter');
  await expect(page.getByText('Last search: Rome')).toBeVisible();
  await expect(dialog).toHaveCount(0);
});

test('[SRCH-098] the full-screen portal does not shift the flight search bar', async ({ page }) => {
  await page.setViewportSize({ width: 1728, height: 858 });
  await page.goto('components/search/');
  await page.evaluate(() => document.fonts.ready);

  const bar = page.locator('#filter-flights [data-md3-search-anchor]');
  const input = bar.getByRole('searchbox');
  const dialog = page.getByRole('dialog');

  await bar.evaluate((node) => node.scrollIntoView({ block: 'center' }));

  const origin = await bar.boundingBox();

  await input.click();
  await expect(dialog.getByRole('searchbox')).toBeFocused();
  await expect(dialog).toHaveCSS('width', '1728px');
  expect(await bar.boundingBox()).toEqual(origin);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(input).toBeFocused();
  expect(await bar.boundingBox()).toEqual(origin);
});

test('[DOCS-009] Fab and ExtendedFab examples respond to controls and scrolling', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('components/fab/');
  await page.evaluate(() => document.fonts.ready);

  const sizes = page.locator('#fab-sizes');
  const colors = page.locator('#fab-colors');
  const bookmark = colors.getByRole('button', { name: 'Bookmark (primary)' });

  await sizes.getByRole('button', { name: 'Add a page (large)' }).click();
  await expect(sizes.getByRole('status').filter({ hasText: 'Pages added' })).toHaveText('Pages added: 1');
  await colors.getByRole('checkbox', { name: 'Container' }).click();
  await expect(colors.getByText('primary', { exact: true }).first()).toBeVisible();

  const shadow = await bookmark.evaluate((node) => getComputedStyle(node).boxShadow);

  await colors.getByRole('checkbox', { name: 'Lowered' }).click();
  await expect(bookmark).not.toHaveCSS('box-shadow', shadow);
  await colors.getByRole('checkbox', { name: 'Disabled' }).click();
  await expect(bookmark).toBeDisabled();

  const extended = page.locator('#extended-sizes');
  const labels = extended.getByRole('switch', { name: 'Show labels' });

  await labels.evaluate((node) => node.scrollIntoView({ block: 'center' }));

  const origin = await labels.boundingBox();

  await labels.click();

  for (const [size, width] of [
    ['small', 56],
    ['medium', 80],
    ['large', 96],
  ] as const) {
    await expect(extended.getByRole('button', { name: `Draft (${size})` })).toHaveCSS('width', `${width}px`);
  }

  expect(await labels.boundingBox()).toEqual(origin);

  const scroll = page.locator('#scroll-to-top');
  const destinations = scroll.getByRole('list', { name: 'Destinations' });
  const back = scroll.getByRole('button', { name: 'Back to top' });

  await destinations.hover();
  await page.mouse.wheel(0, 150);
  await expect(back).toHaveCSS('width', '56px');
  await back.click();
  await expect.poll(() => destinations.evaluate((node) => node.scrollTop)).toBe(0);
  await expect(back).not.toHaveCSS('width', '56px');
  await scroll.getByRole('button', { name: 'Copy code' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('export function ScrollToTop()');
});

test('[DOCS-010] FabMenu examples support keyboard dismissal, creation and undo in RTL', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto('components/fab/');

  const trip = page.getByRole('button', { name: 'Add to trip' });

  await trip.press('Enter');
  await expect(page.getByRole('menuitem', { name: 'Hotel' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trip).toBeFocused();

  const example = page.locator('#create-menu');
  const create = example.getByRole('button', { name: 'Create', exact: true });
  const menu = page.getByRole('menu', { name: 'Create' });
  const undo = menu.getByRole('menuitem', { name: 'Undo' });
  const result = example.locator('output');

  await example.getByRole('switch', { name: 'Right to left' }).click();
  await create.click();
  await expect(menu).toHaveCSS('direction', 'rtl');
  await expect(undo).toBeDisabled();
  await expect(menu).toHaveCSS('height', '176px');
  expect((await menu.boundingBox())!.y).toBeGreaterThan(
    (await result.boundingBox())!.y + (await result.boundingBox())!.height,
  );
  await menu.getByRole('menuitem', { name: 'New folder' }).click();
  await expect(result).toHaveText('Last created: Folder · Total: 1');
  await create.click();
  await undo.click();
  await expect(result).toHaveText('No files or folders yet');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
