import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Tabs, TabList, Tab, TabPanel } from '@flaut-travel/react-md3e/tabs';
import { readCss } from '../../../../tests/browser/css-assets';
import { tabsClasses } from '../tabs.classes';
import { tabsTokens } from '../tabs.tokens';
import { tabListClasses } from '../tab-list/tab-list.classes';
import { tabClasses } from '../tab/tab.classes';

const css = readCss(new URL('../../../../dist/tabs.css', import.meta.url));
const values = {
  activeColor: '#123456',
  containerColor: '#eeeeff',
  dividerColor: '#654321',
  indicatorColor: '#abcdef',
  indicatorHeight: '5px',
  indicatorShape: '7px 7px 0 0',
} as const;
const tokenDeclarations = Object.entries(values)
  .map(([key, value]) => `${tabsTokens[key as keyof typeof values]}: ${value};`)
  .join('\n');

function renderRows() {
  return renderToStaticMarkup(
    createElement(
      'main',
      { className: 'tabs-contract-ancestor' },
      ...(['primary', 'secondary'] as const).map((variant) =>
        createElement(
          Tabs,
          {
            key: variant,
            variant,
            defaultValue: 'one',
            slots: { root: 'section' },
            slotProps: { root: { 'data-testid': `contract-${variant}`, 'className': 'tabs-consumer-root' } },
          },
          createElement(
            TabList,
            { slotProps: { root: { 'aria-label': `${variant} contract` } } },
            createElement(Tab, { value: 'one' }, 'One'),
            createElement(Tab, { value: 'two', disabled: true }, 'Two'),
          ),
          createElement(TabPanel, { value: 'one' }, 'First panel'),
        ),
      ),
    ),
  );
}

test('TABS-CSS-01/02/04 ordinary root classes and inherited tokens work with either emitted CSS order', async ({
  page,
}) => {
  const consumerCss = `
    .tabs-contract-ancestor { ${tokenDeclarations} }
    .tabs-consumer-root { min-inline-size: 17px; }
  `;

  for (const order of ['before', 'after']) {
    await page.setContent(renderRows());

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    for (const variant of ['primary', 'secondary'] as const) {
      const root = page.getByTestId(`contract-${variant}`);
      const list = root.getByRole('tablist');
      const first = list.getByRole('tab').first();

      await expect(root).toHaveJSProperty('tagName', 'SECTION');
      await expect(root).toHaveClass(new RegExp(`\\b${tabsClasses.root}\\b`));
      await expect(root).toHaveClass(new RegExp(`\\b${tabsClasses[variant]}\\b`));
      await expect(root).toHaveCSS('min-inline-size', '17px');
      await expect(root).not.toHaveAttribute('role');
      await expect(list).toHaveCSS('background-color', 'rgb(238, 238, 255)');
      await expect(list).toHaveCSS('box-shadow', /rgb\(101, 67, 33\)/);
      await expect(first).toHaveCSS('color', 'rgb(18, 52, 86)');
      await expect(first).toHaveCSS('min-block-size', '48px');
      expect(
        await first.evaluate((element) => {
          const style = getComputedStyle(element, '::after');

          return { color: style.backgroundColor, height: style.height, shape: style.borderRadius };
        }),
      ).toEqual({ color: 'rgb(171, 205, 239)', height: '5px', shape: '7px 7px 0px 0px' });
      await expect(list.getByRole('tab').last()).not.toHaveCSS('color', 'rgb(18, 52, 86)');
    }
  }
});

test('TABS-CSS-03/04/05 inherited and local tokens couple live indicators without changing selection ownership', async ({
  page,
}) => {
  await page.goto('/tabs');
  await page.addStyleTag({ content: `.tabs-contract-ancestor { ${tokenDeclarations} }` });
  await page.locator('body').evaluate((element) => element.classList.add('tabs-contract-ancestor'));

  const primary = page.getByTestId('server-tabs');
  const secondary = page.getByTestId('secondary-tabs');

  for (const root of [primary, secondary]) {
    const selected = root.getByRole('tab').first();
    const list = root.getByRole('tablist');
    const marker = list.locator(`.${tabListClasses.indicator}`);

    await expect(root).toHaveClass(new RegExp(`\\b${tabsClasses.root}\\b`));
    await expect(list).toHaveCSS('background-color', 'rgb(238, 238, 255)');
    await expect(list).toHaveCSS('box-shadow', /rgb\(101, 67, 33\)/);
    await expect(selected).toHaveCSS('color', 'rgb(18, 52, 86)');
    await expect(marker).toHaveCSS('background-color', 'rgb(171, 205, 239)');
    await expect(marker).toHaveCSS('height', '5px');
    await expect(marker).toHaveCSS('border-radius', '7px 7px 0px 0px');
    await selected.focus();
    await expect(selected.locator(`.${tabClasses.focusRing}`)).toHaveCSS('inset-block-end', '6px');
  }

  await secondary.evaluate((element, tokens) => {
    element.style.setProperty(tokens.indicatorHeight, '7px');
    element.style.setProperty(tokens.activeColor, '#ff0000');
  }, tabsTokens);
  await expect(secondary.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '7px');
  await expect(secondary.getByRole('tab').first()).toHaveCSS('color', 'rgb(255, 0, 0)');
  await expect(primary.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '5px');
  await primary.getByRole('tab', { name: 'Hotels', exact: true }).click();
  await expect(primary.getByRole('tab', { name: 'Hotels', exact: true })).toHaveAttribute('aria-selected', 'true');
  await expect(primary.getByRole('tabpanel')).toHaveText('Hotel search');
  await expect(primary.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '5px');

  const nested = page.getByRole('tablist', { name: 'Nested child', exact: true });
  const nestedParent = page.getByRole('tablist', { name: 'Nested parent', exact: true });

  await expect(nested.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '5px');
  await nested
    .locator('..')
    .evaluate((element, token) => element.style.setProperty(token, '9px'), tabsTokens.indicatorHeight);
  await expect(nested.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '9px');
  await expect(nestedParent.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '5px');

  const controlled = page.getByRole('tablist', { name: 'Controlled', exact: true });

  await controlled.getByRole('tab', { name: 'Two', exact: true }).click();
  await expect(page.getByTestId('tab-value')).toHaveText('two');
  await expect(controlled.getByRole('tab', { name: 'Two', exact: true })).toHaveCSS('color', 'rgb(18, 52, 86)');
  await expect(primary.getByRole('tab', { name: 'Cars', exact: true })).not.toHaveCSS('color', 'rgb(18, 52, 86)');
});
