import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Tabs, TabList, Tab, TabPanel } from '@flaut-travel/react-md3e/tabs';
import { readCss } from '../../../../../tests/browser/css-assets';
import { tabPanelClasses } from '../tab-panel.classes';
import { tabPanelTokens } from '../tab-panel.tokens';

const css = readCss(new URL('../../../../../dist/tabs.css', import.meta.url));

function renderPanels() {
  return renderToStaticMarkup(
    createElement(
      'main',
      { className: 'panel-contract-scope', dir: 'rtl', style: { maxWidth: 240 } },
      ...(['primary', 'secondary'] as const).map((variant) =>
        createElement(
          Tabs,
          { key: variant, variant, defaultValue: 'one' },
          createElement(
            TabList,
            { slotProps: { root: { 'aria-label': `${variant} panels` } } },
            createElement(Tab, { value: 'one' }, 'One'),
            createElement(Tab, { value: 'two' }, 'Two'),
          ),
          createElement(
            TabPanel,
            {
              value: 'one',
              slots: { root: 'section' },
              slotProps: {
                root: {
                  'className': 'panel-local',
                  'aria-label': `${variant} results`,
                  'data-testid': `panel-${variant}`,
                },
              },
            },
            'A long panel with consumer-owned content that wraps in its constrained parent.',
          ),
          createElement(
            TabPanel,
            {
              value: 'two',
              keepMounted: true,
              slotProps: { root: { 'data-testid': `inactive-${variant}` } },
            },
            createElement('button', { type: 'button' }, 'Retained action'),
          ),
        ),
      ),
    ),
  );
}

test('TP-CSS-01/02/03 ordinary root classes and inherited focus controls work with either emitted CSS order', async ({
  page,
}, testInfo) => {
  const consumerCss = `
    body { --md-sys-color-secondary: #654321; }
    .panel-contract-scope {
      ${tabPanelTokens.focusOutlineColor}: #112233;
      ${tabPanelTokens.focusOutlineWidth}: 4px;
      ${tabPanelTokens.focusOutlineOffset}: -5px;
    }
    .panel-local { outline: 7px solid #778899; outline-offset: -9px; }
  `;

  for (const order of ['before', 'after']) {
    await page.setContent(renderPanels());

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    await page.keyboard.press('Tab');

    for (const variant of ['primary', 'secondary']) {
      const panel = page.getByTestId(`panel-${variant}`);
      const inactive = page.getByTestId(`inactive-${variant}`);

      await expect(panel).toHaveJSProperty('tagName', 'SECTION');
      await expect(panel).toHaveClass(new RegExp(`\\b${tabPanelClasses.root}\\b`));
      await expect(panel).toHaveCSS('min-inline-size', '0px');
      await expect(panel).toHaveCSS('padding', '0px');
      await expect(inactive).toHaveClass(new RegExp(`\\b${tabPanelClasses.root}\\b`));
      await expect(inactive).toHaveAttribute('hidden', '');
      await expect(inactive).toHaveAttribute('inert', '');
      await expect(inactive).toHaveCSS('display', 'none');
      await expect(inactive.getByRole('button', { includeHidden: true })).toHaveCount(1);
      await panel.focus();
      await expect(panel).toBeFocused();
      expect(await panel.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
      await expect(panel).toHaveCSS('outline-width', '7px');
      await expect(panel).toHaveCSS('outline-color', 'rgb(119, 136, 153)');
      await expect(panel).toHaveCSS('outline-offset', '-9px');
      await panel.evaluate((element) => element.classList.remove('panel-local'));
      await expect(panel).toHaveCSS('outline-width', '4px');
      await expect(panel).toHaveCSS('outline-color', 'rgb(17, 34, 51)');
      await expect(panel).toHaveCSS('outline-offset', '-5px');
      await panel.evaluate((element, tokens) => {
        element.style.setProperty(tokens.focusOutlineColor, '#aabbcc');
        element.style.setProperty(tokens.focusOutlineWidth, '6px');
        element.style.setProperty(tokens.focusOutlineOffset, '-6px');
      }, tabPanelTokens);
      await expect(panel).toHaveCSS('outline-width', '6px');
      await expect(panel).toHaveCSS('outline-color', 'rgb(170, 187, 204)');
      await expect(panel).toHaveCSS('outline-offset', '-6px');
      await panel.evaluate((element, tokens) => {
        for (const token of Object.values(tokens)) {
          element.style.removeProperty(token);
        }
      }, tabPanelTokens);
    }

    await page.locator('main').evaluate((element) => element.classList.remove('panel-contract-scope'));

    for (const variant of ['primary', 'secondary']) {
      const panel = page.getByTestId(`panel-${variant}`);

      await panel.focus();
      await expect(panel).toHaveCSS('outline-width', '3px');
      await expect(panel).toHaveCSS('outline-color', 'rgb(101, 67, 33)');
      await expect(panel).toHaveCSS('outline-offset', '-3px');
    }
  }

  await page.screenshot({ path: testInfo.outputPath('panel-default-focus-rtl.png'), fullPage: true });
});

test('TP-CSS-03/04/05/06/07 live retained panels keep identity, focus, state and forced-color semantics', async ({
  page,
}, testInfo) => {
  await page.goto('/tabs');
  await page.addStyleTag({
    content: `body {
      ${tabPanelTokens.focusOutlineColor}: #112233;
      ${tabPanelTokens.focusOutlineWidth}: 4px;
      ${tabPanelTokens.focusOutlineOffset}: -4px;
    }`,
  });

  const list = page.getByRole('tablist', { name: 'Controlled', exact: true });
  const root = list.locator('..');
  const kept = root.locator('[role="tabpanel"]').filter({ has: page.locator('input[aria-label="Kept input"]') });
  const generatedId = await kept.getAttribute('id');

  expect(generatedId).toBeTruthy();
  await expect(kept).toHaveClass(new RegExp(`\\b${tabPanelClasses.root}\\b`));
  await expect(kept).toHaveAttribute('hidden', '');
  await expect(kept).toHaveAttribute('inert', '');
  await expect(kept).toHaveCSS('display', 'none');
  await page.getByRole('button', { name: 'Check tab refs', exact: true }).click();
  await expect(page.getByTestId('tab-refs')).toHaveText('true');
  await list.getByRole('tab', { name: 'Two', exact: true }).click();
  await expect(kept).toBeVisible();
  await expect(kept).not.toHaveAttribute('hidden');
  await expect(kept).not.toHaveAttribute('inert');
  await expect(kept).toHaveAttribute('id', generatedId!);
  await expect(list.getByRole('tab', { name: 'Two', exact: true })).toHaveAttribute('aria-controls', generatedId!);
  await kept.getByRole('textbox').fill('Retained content');
  await list.getByRole('tab', { name: 'One', exact: true }).click();
  await expect(kept).toHaveCSS('display', 'none');
  await expect(kept).toHaveAttribute('id', generatedId!);
  await list.getByRole('tab', { name: 'Two', exact: true }).click();
  await expect(kept.getByRole('textbox')).toHaveValue('Retained content');
  await page.keyboard.press('Tab');
  await kept.focus();
  await expect(kept).toBeFocused();
  expect(await kept.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
  await expect(kept).toHaveCSS('outline-width', '4px');
  await expect(kept).toHaveCSS('outline-color', 'rgb(17, 34, 51)');
  await expect(kept).toHaveCSS('outline-offset', '-4px');

  const parentPanel = page.getByRole('tablist', { name: 'Nested parent', exact: true }).locator('..');
  const childPanel = page.getByRole('tablist', { name: 'Nested child', exact: true }).locator('..');

  await childPanel.evaluate(
    (element, token) => element.style.setProperty(token, '6px'),
    tabPanelTokens.focusOutlineWidth,
  );
  await childPanel.getByRole('tabpanel').focus();
  await expect(childPanel.getByRole('tabpanel')).toHaveCSS('outline-width', '6px');
  await parentPanel.locator(':scope > [role="tabpanel"]').focus();
  await expect(parentPanel.locator(':scope > [role="tabpanel"]')).toHaveCSS('outline-width', '4px');
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });

  const highlight = await page.evaluate(() => {
    const sample = document.createElement('span');

    sample.style.color = 'Highlight';
    sample.style.forcedColorAdjust = 'none';
    document.body.append(sample);

    const result = getComputedStyle(sample).color;

    sample.remove();

    return result;
  });

  await kept.focus();
  await expect(kept).toHaveCSS('outline-color', highlight);
  await expect(kept).toHaveCSS('outline-width', '4px');
  await expect(kept).toHaveCSS('outline-offset', '-4px');
  await expect(kept).toHaveCSS('animation-name', 'none');
  await expect(kept).toHaveCSS('transition-duration', '0s');
  await page.screenshot({ path: testInfo.outputPath('panel-kept-focus-forced-colors.png'), fullPage: true });
});
