import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({ sourceColor: '#386a20', typography: { plainFontFamily: 'Arial, sans-serif' } });
const rgb = (hex: string) =>
  `rgb(${hex
    .slice(1)
    .match(/../g)!
    .map((part) => parseInt(part, 16))
    .join(', ')})`;

test('[LINK-001] native links navigate by keyboard and pointer with exactly one activation', async ({
  browser,
  page,
}) => {
  await page.goto('/links');

  const link = page.getByTestId('link-native');

  await expect(link).toHaveJSProperty('tagName', 'A');
  await expect(link).toHaveAttribute('data-ref-tag', 'A');
  await link.click();
  await expect(page).toHaveURL(/#link-destination$/);
  await expect(page.getByTestId('link-counts')).toHaveText('1 navigation, 0 actions, 0 submissions');
  await page.getByTestId('link-button').focus();
  await page.keyboard.press('Shift+Tab');
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('link-counts')).toHaveText('2 navigation, 0 actions, 0 submissions');

  const context = await browser.newContext({ hasTouch: true, baseURL: String(test.info().project.use.baseURL) });

  try {
    const touch = await context.newPage();

    await touch.goto('/links');
    await touch.getByTestId('link-native').tap();
    await expect(touch).toHaveURL(/#link-destination$/);
    await expect(touch.getByTestId('link-counts')).toHaveText('1 navigation, 0 actions, 0 submissions');
  } finally {
    await context.close();
  }
});

test('[LINK-002] underline modes distinguish pointer hover and visible keyboard focus without layout movement', async ({
  page,
}, testInfo) => {
  await page.goto('/links');

  const always = page.getByTestId('link-always');
  const hover = page.getByTestId('link-hover');
  const none = page.getByTestId('link-none');
  const before = await hover.boundingBox();

  await expect(always).toHaveCSS('text-decoration-line', 'underline');
  await expect(hover).toHaveCSS('text-decoration-line', 'none');
  await expect(none).toHaveCSS('text-decoration-line', 'none');
  await hover.hover();
  await expect(hover).toHaveCSS('text-decoration-line', 'underline');
  await expect(hover).not.toBeFocused();
  await expect(hover).toHaveCSS('outline-style', 'none');
  await expect(hover).toHaveCSS('transform', 'none');
  await expect(hover).toHaveCSS('animation-name', 'none');
  await expect(hover).toHaveCSS('transition-duration', '0s');
  await page.screenshot({ path: testInfo.outputPath('pointer-hover.png'), fullPage: true });
  await none.hover();
  await expect(none).toHaveCSS('text-decoration-line', 'none');
  await page.mouse.move(0, 0);
  await always.focus();
  await page.keyboard.press('Tab');
  await expect(hover).toBeFocused();
  await expect(hover).toHaveCSS('text-decoration-line', 'underline');
  await expect(hover).toHaveCSS('outline-width', '3px');
  expect(await hover.boundingBox()).toEqual(before);
  await page.keyboard.press('Tab');
  await expect(none).toBeFocused();
  await expect(none).toHaveCSS('text-decoration-line', 'none');
  await expect(none).toHaveCSS('outline-style', 'solid');
});

test('[LINK-003] nested Material themes and typography inheritance resolve from the nearest CSS scope', async ({
  page,
}) => {
  await page.goto('/links');

  const primary = page.getByTestId('link-primary');
  const inherited = page.getByTestId('link-inherit');

  await expect(primary).toHaveCSS('color', rgb(theme.schemes.light.primary));
  await expect(inherited).toHaveCSS('color', rgb(theme.schemes.light.tertiary));
  await expect(page.getByTestId('link-dark')).toHaveCSS('color', rgb(theme.schemes.dark.primary));
  await expect(page.getByTestId('link-role')).toHaveCSS(
    'font-weight',
    String(theme.typography.labelLargeEmphasized.fontWeight),
  );
  await expect(page.getByTestId('link-role')).toHaveCSS('color', rgb(theme.schemes.light.tertiary));

  const metrics = await primary.evaluate((node) => {
    const own = getComputedStyle(node);
    const parent = getComputedStyle(node.parentElement!);

    return ['fontFamily', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing'].map((name) => [
      own[name as keyof CSSStyleDeclaration],
      parent[name as keyof CSSStyleDeclaration],
    ]);
  });

  for (const [own, parent] of metrics) {
    expect(own).toEqual(parent);
  }
});

test('[LINK-004] inline links wrap with enlarged RTL prose and preserve complete truncated text', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/links');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '24px';
  });

  const link = page.getByTestId('link-rtl');
  const narrow = page.getByTestId('link-narrow');

  await expect(link).toHaveCSS('direction', 'rtl');
  await expect(link).toHaveCSS('display', 'inline');
  await expect(link).toHaveCSS('padding', '0px');
  await expect(link).toHaveCSS('margin', '0px');
  expect(await narrow.evaluate((node) => node.scrollWidth <= node.clientWidth + 0.5)).toBe(true);
  expect(await link.evaluate((node) => node.getClientRects().length)).toBeGreaterThan(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.getByTestId('link-truncated')).toHaveCSS('text-overflow', 'ellipsis');
  await expect(page.getByTestId('link-truncated')).toHaveAccessibleName(
    'A long destination title remaining available in the accessible name',
  );
  await page.screenshot({ path: testInfo.outputPath('enlarged-rtl.png'), fullPage: true });
});

test('[LINK-006] keyboard focus remains visible in light dark forced-color and reduced-motion states', async ({
  page,
}, testInfo) => {
  await page.goto('/links');

  const light = page.getByTestId('link-hover');
  const dark = page.getByTestId('link-dark');

  await page.getByTestId('link-always').focus();
  await page.keyboard.press('Tab');
  await expect(light).toHaveCSS('outline-color', rgb(theme.schemes.light.secondary));
  await page.screenshot({ path: testInfo.outputPath('light-keyboard.png'), fullPage: true });
  await page.getByTestId('link-role').focus();
  await page.keyboard.press('Tab');
  await expect(dark).toBeFocused();
  await expect(dark).toHaveCSS('outline-color', rgb(theme.schemes.dark.secondary));
  await page.screenshot({ path: testInfo.outputPath('dark-keyboard.png'), fullPage: true });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await expect(dark).toHaveCSS('outline-width', '3px');
  await expect(dark).toHaveCSS('outline-style', 'solid');
  await expect(dark).toHaveCSS('forced-color-adjust', 'auto');

  const systemColor = await page.evaluate(() => {
    const sample = document.createElement('span');

    sample.style.color = 'LinkText';
    document.body.append(sample);

    const value = getComputedStyle(sample).color;

    sample.remove();

    return value;
  });

  await expect(dark).toHaveCSS('color', systemColor);
  await expect(dark).toHaveCSS('animation-name', 'none');
  await page.screenshot({ path: testInfo.outputPath('forced-colors.png'), fullPage: true });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('[LINK-008] server anchors arrive styled without JavaScript and streamed subpath links retain typography', async ({
  browser,
  page,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: String(test.info().project.use.baseURL),
  });

  try {
    const server = await context.newPage();

    await server.goto('/links');
    await expect(server.getByTestId('link-primary')).toHaveCSS('color', rgb(theme.schemes.light.primary));
    await expect(server.getByTestId('link-always')).toHaveCSS('text-decoration-line', 'underline');
    await server.getByTestId('link-always').click();
    await expect(server).toHaveURL(/#link-destination$/);
  } finally {
    await context.close();
  }

  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  await page.goto('/links');
  await expect(page.getByTestId('link-streamed')).toHaveCSS(
    'font-weight',
    String(theme.typography.titleMedium.fontWeight),
  );
  await expect(page.getByTestId('link-streamed')).toHaveJSProperty('tagName', 'A');
  expect(errors).toEqual([]);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  const storybook = process.env.MD3E_LINK_STORYBOOK_URL ?? 'http://127.0.0.1:6106';

  await page.goto(
    `${storybook}/iframe.html?id=components-link--underlines&viewMode=story&globals=brand:forest;colorScheme:dark;a11y.manual:!true`,
  );
  await expect(page.getByRole('link', { name: 'always underline' })).toHaveCSS('text-decoration-line', 'underline');
  await expect(page.getByRole('link', { name: 'always underline' })).toHaveCSS(
    'color',
    rgb(theme.schemes.dark.primary),
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('[LINK-009] native button roots and custom adapters preserve refs disabled behavior and form semantics', async ({
  page,
}) => {
  await page.goto('/links');

  const button = page.getByTestId('link-button');
  const adapter = page.getByTestId('link-custom');
  const variantButton = page.getByTestId('link-variant-button');

  await expect(variantButton).toHaveCSS('font-size', `${theme.typography.headlineSmall.fontSize}px`);
  await expect(variantButton).toHaveCSS('line-height', `${theme.typography.headlineSmall.lineHeight}px`);
  await expect(variantButton).toHaveCSS('font-weight', String(theme.typography.headlineSmall.fontWeight));
  await expect(variantButton).toHaveCSS('font-family', theme.typography.headlineSmall.fontFamily);

  const inheritance = await button.evaluate((node) => {
    const own = getComputedStyle(node);
    const parent = getComputedStyle(node.parentElement!);

    return ['fontSize', 'fontWeight', 'fontFamily', 'lineHeight'].map((name) => [
      own[name as keyof CSSStyleDeclaration],
      parent[name as keyof CSSStyleDeclaration],
    ]);
  });

  for (const [own, parent] of inheritance) {
    expect(own).toEqual(parent);
  }

  await expect(button).toHaveAttribute('type', 'button');
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('link-counts')).toHaveText('0 navigation, 1 actions, 0 submissions');
  await expect(page.getByRole('button', { name: 'Unavailable action' })).toBeDisabled();
  await page.keyboard.press('Tab');
  await expect(adapter).toBeFocused();
  await expect(adapter).toHaveAttribute('data-ref-tag', 'A');
  await expect(adapter).toHaveAttribute('href', '#link-destination');
  await expect(adapter).toHaveAttribute('target', '_self');
  await expect(adapter).toHaveAttribute('rel', 'author');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#link-destination$/);
  await expect(page.getByTestId('link-counts')).toHaveText('0 navigation, 1 actions, 0 submissions');
});
