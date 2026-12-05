import { expect, test } from '@playwright/test';
import { readCss } from '../../../../tests/browser/css-assets';
import { sideSheetClasses } from '../side-sheet.classes';
import { sideSheetTokens } from '../side-sheet.tokens';

test('SideSheet preserves theme, forwards refs and lets Autocomplete consume its first Escape', async ({ page }) => {
  await page.goto('/essentials');

  const trigger = page.getByRole('button', { name: 'Open settings', exact: true });

  await expect(trigger).toHaveClass(new RegExp(sideSheetClasses.trigger));
  await trigger.click();

  const sheet = page.getByRole('dialog', { name: 'Travel settings', exact: true });

  await expect(sheet).toHaveCSS('width', '360px');
  await expect(sheet).toHaveClass(new RegExp(sideSheetClasses.paper));
  await expect(sheet).toHaveClass(new RegExp(sideSheetClasses.modal));
  await expect(sheet).toHaveClass(new RegExp(sideSheetClasses.right));
  await sheet.getByRole('button', { name: 'Check sheet ref', exact: true }).click();
  await expect(sheet).toHaveAttribute('data-ref-checked', 'true');

  const input = sheet.getByRole('combobox', { name: 'Settings destination', exact: true });

  await input.click();
  await expect(page.getByRole('listbox', { name: 'Settings destination', exact: true })).toBeVisible();
  await input.press('Escape');
  await expect(page.getByRole('listbox', { name: 'Settings destination', exact: true })).not.toBeVisible();
  await expect(sheet).toBeVisible();
  await input.press('Escape');
  await expect(sheet).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test('logical side placement follows RTL, and portal scopes inherit dark colors', async ({ page }) => {
  await page.goto('/essentials');
  await page.getByRole('button', { name: 'RTL settings', exact: true }).click();

  const rtl = page.getByRole('dialog', { name: 'RTL settings', exact: true });

  await expect(rtl).toHaveAttribute('data-edge', 'left');
  await expect(rtl).toHaveClass(new RegExp(sideSheetClasses.left));
  await expect(rtl).toHaveCSS('direction', 'rtl');
  await expect.poll(() => rtl.evaluate((node) => Math.round(node.getBoundingClientRect().left))).toBe(0);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Dark settings', exact: true }).click();

  const dark = page.getByTestId('dark-sheet-theme').getByRole('dialog', { name: 'Dark settings', exact: true });

  await expect(dark).toBeVisible();
  await expect(dark).toHaveCSS('color-scheme', 'dark');
});

test('standard SideSheet stays in layout without trapping focus or dismissing on outside interaction', async ({
  page,
}) => {
  await page.goto('/essentials');

  const sheet = page.getByRole('complementary', { name: 'Inline settings', exact: true });

  await expect(sheet).toBeVisible();
  await expect(sheet).not.toHaveAttribute('aria-modal', 'true');
  await expect(sheet).toHaveCSS('position', 'relative');
  await expect(sheet).toHaveClass(new RegExp(sideSheetClasses.standard));
  await expect(sheet).toHaveCSS('max-width', '100%');
  await expect(sheet).toHaveCSS('max-height', 'none');
  await expect(sheet).toHaveCSS('border-radius', '16px');
  expect(await sheet.evaluate((node) => node.closest('section')?.querySelector('h2')?.textContent)).toBe(
    'Standard sheet',
  );
  expect(await sheet.evaluate((node) => node.closest('[data-md3-theme]') !== null)).toBe(true);
  await page.getByRole('button', { name: 'Outside standard sheet', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Outside standard sheet', exact: true })).toBeFocused();
  await expect(sheet).toBeVisible();
  await sheet.getByRole('button', { name: 'Close sheet', exact: true }).click();
  await expect(sheet).not.toBeVisible();
});

test('standard sheet keyboard focus enters and leaves in document order', async ({ page }) => {
  await page.goto('/essentials');

  const outside = page.getByRole('button', { name: 'Outside standard sheet', exact: true });
  const field = page.getByLabel('Inline setting', { exact: true });

  await outside.focus();
  await outside.press('Shift+Tab');
  await expect(field).toBeFocused();
  await field.press('Tab');
  await expect(outside).toBeFocused();
});

test('standard sheets stay within their parent width on compact screens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/essentials');

  const sheet = page.getByRole('complementary', { name: 'Inline settings', exact: true });

  await expect(sheet).toBeVisible();
  expect(
    await sheet.evaluate(
      (node) => node.getBoundingClientRect().width <= node.closest('section')!.getBoundingClientRect().width,
    ),
  ).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('SS-CSS-01 modal geometry stays viewport-safe and attached at both resolved edges', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/essentials');

  for (const [trigger, name, edge] of [
    ['Open settings', 'Travel settings', 'right'],
    ['RTL settings', 'RTL settings', 'left'],
  ] as const) {
    await page.getByRole('button', { name: trigger, exact: true }).click();

    const paper = page.getByRole('dialog', { name, exact: true });
    const viewport = page.locator(`.${sideSheetClasses.viewport}`).filter({ has: paper });

    await expect(paper).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    await expect(paper).toHaveCSS('width', '304px');
    await expect(paper).toHaveCSS('height', '844px');
    await expect(paper).toHaveClass(new RegExp(sideSheetClasses[edge]));
    await expect(viewport).toHaveClass(new RegExp(sideSheetClasses[edge]));

    const bounds = (await paper.boundingBox())!;

    expect(Math.abs(bounds.y)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(edge === 'left' ? bounds.x : bounds.x + bounds.width - 320)).toBeLessThanOrEqual(0.5);
    await expect(paper).toHaveCSS(edge === 'left' ? 'border-top-right-radius' : 'border-top-left-radius', '16px');
    await page.keyboard.press('Escape');
    await expect(paper).not.toBeVisible();
  }
});

test('SS-CSS-04/07 real native slots consume ancestor tokens without crossing a trigger portal boundary', async ({
  page,
}, testInfo) => {
  await page.goto('/essentials');

  const trigger = page.getByRole('button', { name: 'Open settings', exact: true });

  await trigger.evaluate(
    (node, token) => node.style.setProperty(token, 'rgb(1, 2, 3)'),
    sideSheetTokens.containerColor,
  );
  await trigger.click();

  const paper = page.getByRole('dialog', { name: 'Travel settings', exact: true });
  const portal = page.locator(`.${sideSheetClasses.root}.${sideSheetClasses.portal}`).filter({ has: paper });
  const backdrop = portal.locator(`.${sideSheetClasses.backdrop}`);

  await expect(paper).not.toHaveCSS('background-color', 'rgb(1, 2, 3)');
  await expect(portal).toHaveClass(new RegExp(sideSheetClasses.modal));

  for (const key of ['viewport', 'paper', 'header', 'headerContent', 'closeButton', 'closeIcon', 'content'] as const) {
    await expect(portal.locator(`.${sideSheetClasses[key]}`)).toHaveCount(1);
  }

  await expect(portal.locator(`.${sideSheetClasses.actions}`)).toHaveCount(0);
  await portal.evaluate((node, tokens) => {
    const values = {
      [tokens.zIndex]: '1450',
      [tokens.backdropColor]: 'rgb(11, 22, 33)',
      [tokens.width]: '310px',
      [tokens.maxWidth]: '290px',
      [tokens.height]: '500px',
      [tokens.maxHeight]: '460px',
      [tokens.borderRadius]: '19px',
      [tokens.containerColor]: 'rgb(21, 31, 41)',
      [tokens.color]: 'rgb(231, 241, 251)',
      [tokens.fontFamily]: 'serif',
      [tokens.fontSize]: '18px',
      [tokens.lineHeight]: '26px',
      [tokens.fontWeight]: '500',
      [tokens.letterSpacing]: '1px',
      [tokens.headerGap]: '14px',
      [tokens.headerPadding]: '12px 18px 0',
      [tokens.contentPadding]: '18px',
    };

    for (const [name, value] of Object.entries(values)) {
      node.style.setProperty(name, value);
    }
  }, sideSheetTokens);
  await expect(portal).toHaveCSS('z-index', '1450');
  await expect(backdrop).toHaveCSS('background-color', 'rgb(11, 22, 33)');
  await expect(paper).toHaveCSS('width', '290px');
  await expect(paper).toHaveCSS('height', '460px');
  await expect(paper).toHaveCSS('border-top-left-radius', '19px');
  await expect(paper).toHaveCSS('background-color', 'rgb(21, 31, 41)');
  await expect(paper).toHaveCSS('color', 'rgb(231, 241, 251)');
  await expect(paper).toHaveCSS('font-family', 'serif');
  await expect(paper).toHaveCSS('font-size', '18px');
  await expect(paper).toHaveCSS('line-height', '26px');
  await expect(paper).toHaveCSS('font-weight', '500');
  await expect(paper).toHaveCSS('letter-spacing', '1px');
  await expect(paper.locator(`.${sideSheetClasses.header}`)).toHaveCSS('gap', '14px');
  await expect(paper.locator(`.${sideSheetClasses.header}`)).toHaveCSS('padding', '12px 18px 0px');
  await expect(paper.locator(`.${sideSheetClasses.content}`)).toHaveCSS('padding', '18px');
  await paper.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerColor, 'rgb(51, 61, 71)');
    node.style.setProperty(tokens.backdropColor, 'rgb(101, 111, 121)');
    node.style.setProperty(tokens.zIndex, '5000');
  }, sideSheetTokens);
  await expect(paper).toHaveCSS('background-color', 'rgb(51, 61, 71)');
  await expect(backdrop).toHaveCSS('background-color', 'rgb(11, 22, 33)');
  await expect(portal).toHaveCSS('z-index', '1450');
  await page.screenshot({ path: testInfo.outputPath('side-sheet-token-scope.png'), fullPage: true });
});

test('SS-CSS-07 standard aliases inherit general and specific controls through the inline portal', async ({ page }) => {
  await page.goto('/essentials');

  const paper = page.getByRole('complementary', { name: 'Inline settings', exact: true });
  const root = page.locator(`.${sideSheetClasses.root}.${sideSheetClasses.docked}`).filter({ has: paper });
  const portal = root.locator(`.${sideSheetClasses.portal}`);

  await expect(root).toHaveCount(1);
  await expect(portal).toHaveClass(new RegExp(sideSheetClasses.standard));
  await expect(root.locator(`.${sideSheetClasses.backdrop}`)).toHaveCount(0);
  await root.evaluate((node, tokens) => {
    node.style.setProperty(tokens.width, '320px');
    node.style.setProperty(tokens.maxWidth, '300px');
    node.style.setProperty(tokens.height, '310px');
    node.style.setProperty(tokens.maxHeight, '280px');
    node.style.setProperty(tokens.borderRadius, '21px');
    node.style.setProperty(tokens.contentPadding, '20px');
  }, sideSheetTokens);
  await expect(paper).toHaveCSS('width', '300px');
  await expect(paper).toHaveCSS('height', '280px');
  await expect(paper).toHaveCSS('border-radius', '21px');
  await expect(paper.locator(`.${sideSheetClasses.content}`)).toHaveCSS('padding', '20px');
  await paper.evaluate((node, token) => node.style.setProperty(token, '9px'), sideSheetTokens.standardBorderRadius);
  await expect(paper).toHaveCSS('border-radius', '9px');
});

test('SS-CSS-04 one ordinary class wins before and after the complete emitted CSS closure', async ({ page }) => {
  const libraryCss = readCss(new URL('../../../../dist/side-sheet.css', import.meta.url));

  for (const order of ['before', 'after']) {
    await page.goto('/essentials');
    await page.getByRole('button', { name: 'Open settings', exact: true }).click();

    const paper = page.getByRole('dialog', { name: 'Travel settings', exact: true });
    const applicationCss =
      '.side-sheet-single-override { background: rgb(21, 31, 41); color: rgb(231, 241, 251); inline-size: 290px; border-radius: 9px; }';

    await page.addStyleTag({
      content: order === 'before' ? `${applicationCss}\n${libraryCss}` : `${libraryCss}\n${applicationCss}`,
    });
    await paper.evaluate((node) => node.classList.add('side-sheet-single-override'));
    await expect(paper).toHaveCSS('background-color', 'rgb(21, 31, 41)');
    await expect(paper).toHaveCSS('color', 'rgb(231, 241, 251)');
    await expect(paper).toHaveCSS('width', '290px');
    await expect(paper).toHaveCSS('border-radius', '9px');
  }
});
