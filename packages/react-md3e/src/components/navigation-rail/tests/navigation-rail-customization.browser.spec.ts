import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  NavigationItem,
  NavigationRail,
  navigationRailClasses,
  navigationRailTokens,
} from '@flaut-travel/react-md3e/navigation-rail';
import { readCss } from '../../../../tests/browser/css-assets';
import { navigationItemClasses } from '../../navigation-item/navigation-item.classes';

const libraryCss = readCss(new URL('../../../../dist/navigation-rail.css', import.meta.url));
const themeCss = readCss(new URL('../../../../dist/theme.css', import.meta.url));
const presentations = ['collapsed', 'expanded', 'baseline'] as const;
const markup = presentations
  .map((presentation) =>
    renderToStaticMarkup(
      createElement(
        'section',
        { style: { height: 500, width: 400 } },
        createElement(
          NavigationRail,
          {
            appearance: presentation === 'baseline' ? 'baseline' : 'expressive',
            expanded: presentation === 'expanded',
            alignment: 'end',
            indicator: 'fullWidth',
            header: 'Destinations',
            footer: 'Footer',
            slotProps: {
              root: { 'aria-label': presentation, 'className': 'consumer-rail' },
              header: { className: 'consumer-header' },
              items: { className: 'consumer-items' },
              footer: { className: 'consumer-footer' },
            },
          },
          createElement(NavigationItem, {
            selected: true,
            label: 'Home',
            icon: createElement('svg', { viewBox: '0 0 24 24' }, createElement('path', { d: 'M4 4h16v16H4z' })),
          }),
          createElement(NavigationItem, { label: 'Saved' }),
        ),
      ),
    ),
  )
  .join('');

for (const order of ['before', 'after'] as const) {
  test(`NR-C01/04: ordinary Rail slot classes override expanded/baseline states ${order} library CSS`, async ({
    page,
  }) => {
    const override = `<style>
      .consumer-rail { background-color: rgb(12, 34, 56); padding-block-start: 21px; }
      .consumer-header { gap: 13px; margin-block-end: 17px; }
      .consumer-items { gap: 15px; justify-content: center; }
      .consumer-footer { padding-inline: 19px; }
    </style>`;
    const library = `<style>${themeCss}${libraryCss}</style>`;

    await page.setContent(`${order === 'before' ? override + library : library + override}${markup}`);

    for (const presentation of presentations) {
      const rail = page.getByRole('navigation', { name: presentation, exact: true });

      await expect(rail).toHaveClass(new RegExp(navigationRailClasses.root));
      await expect(rail).toHaveCSS('background-color', 'rgb(12, 34, 56)');
      await expect(rail).toHaveCSS('padding-top', '21px');
      await expect(rail.locator(`.${navigationRailClasses.header}`)).toHaveCSS('gap', '13px');
      await expect(rail.locator(`.${navigationRailClasses.header}`)).toHaveCSS('margin-bottom', '17px');
      await expect(rail.locator(`.${navigationRailClasses.items}`)).toHaveCSS('gap', '15px');
      await expect(rail.locator(`.${navigationRailClasses.items}`)).toHaveCSS('justify-content', 'center');
      await expect(rail.locator(`.${navigationRailClasses.footer}`)).toHaveCSS('padding-left', '19px');
    }
  });
}

test('NR-C02/03: ancestor Rail tokens survive collapsed/expanded/baseline contextual defaults', async ({ page }) => {
  await page.setContent(`<style>${themeCss}${libraryCss}</style><style>body {
    ${navigationRailTokens.containerColor}: rgb(23, 45, 67);
    ${navigationRailTokens.collapsedWidth}: 112px;
    ${navigationRailTokens.expandedWidth}: 300px;
    ${navigationRailTokens.expandedMinWidth}: 260px;
    ${navigationRailTokens.expandedMaxWidth}: 340px;
    ${navigationRailTokens.paddingBlockStart}: 23px;
    ${navigationRailTokens.paddingBlockEnd}: 11px;
    ${navigationRailTokens.itemsGap}: 7px;
    ${navigationRailTokens.itemMinHeight}: 72px;
    ${navigationRailTokens.itemPaddingBlockStart}: 7px;
    ${navigationRailTokens.itemPaddingBlockEnd}: 9px;
    ${navigationRailTokens.itemInset}: 18px;
    ${navigationRailTokens.indicatorMinWidth}: 60px;
    ${navigationRailTokens.indicatorHeight}: 36px;
    ${navigationRailTokens.indicatorPaddingInline}: 18px;
    ${navigationRailTokens.selectedLabelColor}: rgb(98, 76, 54);
    ${navigationRailTokens.selectedIconColor}: rgb(87, 65, 43);
  }</style>${markup}`);

  for (const presentation of presentations) {
    const rail = page.getByRole('navigation', { name: presentation, exact: true });
    const item = rail.getByRole('button', { name: 'Home', exact: true });
    const surface = item.locator(`.${navigationItemClasses.surface}`);

    await expect(rail).toHaveCSS('width', presentation === 'expanded' ? '300px' : '112px');
    await expect(rail).toHaveCSS('background-color', 'rgb(23, 45, 67)');
    await expect(rail).toHaveCSS('padding-top', '23px');
    await expect(rail).toHaveCSS('padding-bottom', '11px');
    await expect(rail.locator(`.${navigationRailClasses.items}`)).toHaveCSS('gap', '7px');
    await expect(item).toHaveCSS('min-height', '72px');
    await expect(item).toHaveCSS('padding-top', '7px');
    await expect(item).toHaveCSS('padding-bottom', '9px');
    await expect(item).toHaveCSS('color', 'rgb(98, 76, 54)');
    await expect(surface).toHaveCSS('min-width', '60px');
    await expect(surface).toHaveCSS('min-height', '36px');
    await expect(surface).toHaveCSS('padding-left', '18px');
    await expect(item.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(87, 65, 43)');
    await expect(rail).not.toHaveAttribute('style', /--md-comp-navigation-rail-/);
  }

  const expanded = page.getByRole('navigation', { name: 'expanded', exact: true });

  await expanded.evaluate(
    (node, token) => (node as HTMLElement).style.setProperty(token, 'rgb(44, 66, 88)'),
    navigationRailTokens.containerColor,
  );
  await expect(expanded).toHaveCSS('background-color', 'rgb(44, 66, 88)');
  await expect(page.getByRole('navigation', { name: 'baseline', exact: true })).toHaveCSS(
    'background-color',
    'rgb(23, 45, 67)',
  );
});

test('NR-C01/05: modal Rail tokens inherit from the portal ancestor, never upward from its native landmark', async ({
  page,
}) => {
  await page.goto('/navigation');
  await page.addStyleTag({
    content: `body {
    ${navigationRailTokens.expandedWidth}: 280px;
    ${navigationRailTokens.modalContainerColor}: rgb(33, 55, 77);
    ${navigationRailTokens.modalShape}: 23px;
    ${navigationRailTokens.modalElevation}: none;
    ${navigationRailTokens.modalZIndex}: 1501;
    ${navigationRailTokens.modalBackdropColor}: rgb(10, 20, 30);
  }`,
  });
  await page.getByRole('button', { name: 'Open modal rail', exact: true }).click();

  const paper = page.getByRole('dialog', { name: 'Modal rail destinations', exact: true });
  const rail = paper.getByRole('navigation');

  await expect(paper).toHaveClass(new RegExp(navigationRailClasses.paper));
  await expect(paper).toHaveCSS('width', '280px');
  await expect(paper).toHaveCSS('background-color', 'rgb(33, 55, 77)');
  await expect(paper).toHaveCSS('border-top-right-radius', '23px');
  await expect(paper).toHaveCSS('box-shadow', 'none');
  await expect(page.locator(`.${navigationRailClasses.portal}`)).toHaveCSS('z-index', '1501');
  await expect(page.locator(`.${navigationRailClasses.backdrop}`)).toHaveCSS('background-color', 'rgb(10, 20, 30)');
  await expect(page.locator(`.${navigationRailClasses.viewport}`)).toBeVisible();
  await expect(paper.locator(`.${navigationRailClasses.content}`)).toBeVisible();
  await rail.evaluate((node, tokens) => {
    (node as HTMLElement).style.setProperty(tokens.expandedWidth, '320px');
    (node as HTMLElement).style.setProperty(tokens.modalContainerColor, 'rgb(88, 66, 44)');
  }, navigationRailTokens);
  await expect(rail).toHaveCSS('background-color', 'rgb(88, 66, 44)');
  await expect(paper).toHaveCSS('width', '280px');
  await expect(paper).toHaveCSS('background-color', 'rgb(33, 55, 77)');
});
