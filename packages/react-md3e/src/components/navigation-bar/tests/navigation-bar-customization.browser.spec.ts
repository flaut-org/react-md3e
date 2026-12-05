import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  NavigationBar,
  NavigationItem,
  navigationBarClasses,
  navigationBarTokens,
} from '@flaut-travel/react-md3e/navigation-bar';
import { readCss } from '../../../../tests/browser/css-assets';
import { navigationItemClasses } from '../../navigation-item/navigation-item.classes';

const libraryCss = readCss(new URL('../../../../dist/navigation-bar.css', import.meta.url));
const themeCss = readCss(new URL('../../../../dist/theme.css', import.meta.url));
const arrangements = ['top', 'start', 'auto', 'baseline'] as const;
const markup = arrangements
  .map((arrangement) =>
    renderToStaticMarkup(
      createElement(
        NavigationBar,
        {
          variant: arrangement === 'baseline' ? 'baseline' : 'flexible',
          iconPosition: arrangement === 'baseline' ? 'start' : arrangement,
          slotProps: {
            root: { 'aria-label': arrangement, 'className': 'consumer-bar', 'data-arrangement': arrangement },
            items: { className: 'consumer-items' },
          },
        },
        createElement(NavigationItem, {
          selected: true,
          label: 'Home',
          icon: createElement('svg', { viewBox: '0 0 24 24' }, createElement('path', { d: 'M4 4h16v16H4z' })),
        }),
        createElement(NavigationItem, { label: 'Saved destinations' }),
      ),
    ),
  )
  .join('');

for (const order of ['before', 'after'] as const) {
  test(`NB-C01/05: ordinary native-slot classes override bar states ${order} library CSS`, async ({ page }) => {
    const override =
      '<style>.consumer-bar { background-color: rgb(12, 34, 56); min-height: 101px; } .consumer-items { gap: 13px; justify-content: flex-end; }</style>';
    const library = `<style>${themeCss}${libraryCss}</style>`;

    await page.setContent(`${order === 'before' ? override + library : library + override}${markup}`);

    for (const arrangement of arrangements) {
      const bar = page.getByRole('navigation', { name: arrangement, exact: true });

      await expect(bar).toHaveClass(new RegExp(navigationBarClasses.root));
      await expect(bar).toHaveCSS('background-color', 'rgb(12, 34, 56)');
      await expect(bar).toHaveCSS('min-height', '101px');
      await expect(bar.locator(`.${navigationBarClasses.items}`)).toHaveCSS('gap', '13px');
      await expect(bar.locator(`.${navigationBarClasses.items}`)).toHaveCSS('justify-content', 'flex-end');
    }
  });
}

test('NB-C02/04: ancestor bar tokens survive top/start/auto and baseline contextual defaults', async ({ page }) => {
  await page.setViewportSize({ width: 500, height: 800 });
  await page.setContent(`<style>${themeCss}${libraryCss}</style><style>body {
    ${navigationBarTokens.containerColor}: rgb(23, 45, 67);
    ${navigationBarTokens.minHeight}: 94px;
    ${navigationBarTokens.paddingBlockEnd}: 10px;
    ${navigationBarTokens.itemMinHeight}: 86px;
    ${navigationBarTokens.itemPaddingBlockStart}: 9px;
    ${navigationBarTokens.itemPaddingBlockEnd}: 11px;
    ${navigationBarTokens.itemPaddingInline}: 7px;
    ${navigationBarTokens.indicatorMinWidth}: 70px;
    ${navigationBarTokens.indicatorHeight}: 38px;
    ${navigationBarTokens.indicatorPaddingInline}: 22px;
    ${navigationBarTokens.selectedLabelColor}: rgb(98, 76, 54);
    ${navigationBarTokens.selectedIconColor}: rgb(87, 65, 43);
  }</style>${markup}`);

  for (const width of [500, 800]) {
    await page.setViewportSize({ width, height: 800 });

    for (const arrangement of arrangements) {
      const bar = page.getByRole('navigation', { name: arrangement, exact: true });
      const item = bar.getByRole('button', { name: 'Home', exact: true });
      const surface = item.locator(`.${navigationItemClasses.surface}`);

      await expect(bar).toHaveCSS('background-color', 'rgb(23, 45, 67)');
      await expect(bar).toHaveCSS('min-height', '104px');
      await expect(bar).toHaveCSS('padding-bottom', '10px');
      await expect(item).toHaveCSS('min-height', '86px');
      await expect(item).toHaveCSS('padding-top', '9px');
      await expect(item).toHaveCSS('padding-bottom', '11px');
      await expect(item).toHaveCSS('padding-left', '7px');
      await expect(item).toHaveCSS('color', 'rgb(98, 76, 54)');
      await expect(surface).toHaveCSS('min-width', '70px');
      await expect(surface).toHaveCSS('min-height', '38px');
      await expect(surface).toHaveCSS('padding-left', '22px');
      await expect(item.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(87, 65, 43)');
      await expect(bar).not.toHaveAttribute('style', /--md-comp-navigation-bar-/);
    }
  }

  await expect(page.getByRole('navigation', { name: 'auto', exact: true })).toHaveClass(
    new RegExp(navigationBarClasses.iconPositionAuto),
  );
  await expect(page.getByRole('navigation', { name: 'baseline', exact: true })).toHaveClass(
    new RegExp(navigationBarClasses.iconPositionTop),
  );
});
