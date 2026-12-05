import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Tabs, TabList, Tab } from '@flaut-travel/react-md3e/tabs';
import { readCss } from '../../../../../tests/browser/css-assets';
import { tabsTokens } from '../../tabs.tokens';
import { tabListClasses } from '../tab-list.classes';
import { tabListTokens } from '../tab-list.tokens';

const css = readCss(new URL('../../../../../dist/tabs.css', import.meta.url));

function renderRows() {
  return renderToStaticMarkup(
    createElement(
      'main',
      { className: 'tab-list-contract' },
      ...(['primary', 'secondary'] as const).map((variant) =>
        createElement(
          Tabs,
          {
            key: variant,
            variant,
            defaultValue: 'one',
            slotProps: {
              root: {
                style: { [tabsTokens.containerColor]: '#abcdef', [tabsTokens.dividerColor]: '#123456' },
              },
            },
          },
          createElement(
            TabList,
            {
              scrollable: true,
              slots: { root: 'section' },
              slotProps: {
                root: { 'aria-label': variant, 'className': 'local-row', 'data-testid': `list-${variant}` },
                scroller: { className: 'local-scroller' },
                list: { className: 'local-list' },
                indicator: { className: 'local-marker' },
              },
            },
            createElement(Tab, { value: 'one' }, 'One'),
            createElement(Tab, { value: 'two' }, 'Two'),
          ),
        ),
      ),
    ),
  );
}

test('TL-CSS-01/02/06 ordinary alias and indicator classes override emitted CSS in either order while own tokens win', async ({
  page,
}) => {
  const consumerCss = `
    .tab-list-contract { ${tabListTokens.containerColor}: #112233; ${tabListTokens.dividerColor}: #445566; }
    .local-row { background-color: #778899; box-shadow: inset 0 -1px #aabbcc; }
    .local-marker { background-color: #ddeeff; block-size: 9px; }
  `;

  for (const order of ['before', 'after']) {
    await page.setContent(renderRows());

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    for (const variant of ['primary', 'secondary']) {
      const list = page.getByTestId(`list-${variant}`);
      const marker = list.locator(`.${tabListClasses.indicator}`);

      await expect(list).toHaveJSProperty('tagName', 'SECTION');

      for (const key of ['root', 'scroller', 'list', 'scrollable'] as const) {
        await expect(list).toHaveClass(new RegExp(`\\b${tabListClasses[key]}\\b`));
      }

      await expect(list.locator(':scope > [role="tab"]')).toHaveCount(2);
      await expect(list).toHaveCSS('background-color', 'rgb(119, 136, 153)');
      await expect(list).toHaveCSS('box-shadow', /rgb\(170, 187, 204\)/);
      await expect(list).toHaveCSS('overflow-x', 'auto');
      await expect(list).toHaveCSS('padding-inline-start', '52px');
      await expect(marker).toHaveAttribute('hidden', '');
      await expect(marker).toHaveAttribute('aria-hidden', 'true');
      await expect(marker).toHaveCSS('background-color', 'rgb(221, 238, 255)');
      await expect(marker).toHaveCSS('height', '9px');
      await list.evaluate((element) => element.classList.remove('local-row'));
      await expect(list).toHaveCSS('background-color', 'rgb(17, 34, 51)');
      await expect(list).toHaveCSS('box-shadow', /rgb\(68, 85, 102\)/);
      await list.evaluate((element, tokens) => {
        element.style.setProperty(tokens.containerColor, '#224466');
        element.style.setProperty(tokens.dividerColor, '#6688aa');
      }, tabListTokens);
      await expect(list).toHaveCSS('background-color', 'rgb(34, 68, 102)');
      await expect(list).toHaveCSS('box-shadow', /rgb\(102, 136, 170\)/);
      await list.evaluate((element, tokens) => {
        element.style.removeProperty(tokens.containerColor);
        element.style.removeProperty(tokens.dividerColor);
      }, tabListTokens);
    }

    await page.locator('main').evaluate((element) => element.classList.remove('tab-list-contract'));

    for (const variant of ['primary', 'secondary']) {
      const list = page.getByTestId(`list-${variant}`);

      await expect(list).toHaveCSS('background-color', 'rgb(171, 205, 239)');
      await expect(list).toHaveCSS('box-shadow', /rgb\(18, 52, 86\)/);
    }
  }
});

test('TL-CSS-03/04/05 live list aliases retain manual and automatic selection with delegated indicator controls', async ({
  page,
}) => {
  await page.goto('/tabs');
  await page.addStyleTag({
    content: `body { ${tabListTokens.containerColor}: #112233; ${tabListTokens.dividerColor}: #445566; ${tabsTokens.indicatorHeight}: 5px; }`,
  });

  const manual = page.getByRole('tablist', { name: 'Travel', exact: true });
  const controlled = page.getByRole('tablist', { name: 'Controlled', exact: true });
  const scrollable = page.getByRole('tablist', { name: 'Scrollable', exact: true });

  for (const list of [manual, controlled, scrollable]) {
    for (const key of ['root', 'scroller', 'list'] as const) {
      await expect(list).toHaveClass(new RegExp(`\\b${tabListClasses[key]}\\b`));
    }

    await expect(list).toHaveCSS('background-color', 'rgb(17, 34, 51)');
    await expect(list).toHaveCSS('box-shadow', /rgb\(68, 85, 102\)/);
    await expect(list.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '5px');
  }

  await expect(manual).not.toHaveClass(new RegExp(`\\b${tabListClasses.scrollable}\\b`));
  await expect(scrollable).toHaveClass(new RegExp(`\\b${tabListClasses.scrollable}\\b`));
  await manual.getByRole('tab', { name: 'Flights', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(manual.getByRole('tab', { name: 'Hotels', exact: true })).toBeFocused();
  await expect(manual.getByRole('tab', { name: 'Flights', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(manual.getByRole('tab', { name: 'Hotels', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('button', { name: 'Check tab refs', exact: true }).click();
  await expect(page.getByTestId('tab-refs')).toHaveText('true');
  await controlled.getByRole('tab', { name: 'Two', exact: true }).click();
  await expect(page.getByTestId('tab-value')).toHaveText('two');
  await expect(controlled.locator(`.${tabListClasses.indicator}`)).toHaveAttribute('data-custom-tab-indicator', '');
  await expect(controlled.getByRole('tab', { name: 'Unavailable', exact: true })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
});
