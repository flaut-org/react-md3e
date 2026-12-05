import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  NavigationDrawer,
  NavigationItem,
  navigationDrawerClasses,
  navigationDrawerTokens,
} from '@flaut-travel/react-md3e/navigation-drawer';
import { readCss } from '../../../../tests/browser/css-assets';
import { navigationItemClasses } from '../../navigation-item/navigation-item.classes';

const libraryCss = readCss(new URL('../../../../dist/navigation-drawer.css', import.meta.url));
const themeCss = readCss(new URL('../../../../dist/theme.css', import.meta.url));
const markup = renderToStaticMarkup(
  createElement(
    'section',
    { style: { height: 500, width: 400 } },
    createElement(
      NavigationDrawer,
      {
        variant: 'standard',
        header: 'Destinations',
        footer: 'Footer',
        slotProps: {
          root: { 'aria-label': 'Drawer destinations', 'className': 'consumer-drawer' },
          header: { className: 'consumer-header' },
          items: { className: 'consumer-items' },
          footer: { className: 'consumer-footer' },
        },
      },
      createElement(NavigationItem, {
        selected: true,
        label: 'Home',
        badge: '24',
        icon: createElement('svg', { viewBox: '0 0 24 24' }, createElement('path', { d: 'M4 4h16v16H4z' })),
      }),
      createElement(NavigationItem, { label: 'Saved' }),
    ),
  ),
);

for (const order of ['before', 'after'] as const) {
  test(`NDC-03: ordinary native Drawer slot classes override ${order} library CSS`, async ({ page }) => {
    const override = `<style>
      .consumer-drawer { background-color: rgb(12, 34, 56); padding-block-start: 21px; }
      .consumer-header { min-height: 64px; padding-inline: 13px; font-size: 19px; }
      .consumer-items { gap: 15px; flex: 0 0 auto; }
      .consumer-footer { padding-inline: 19px; padding-block: 17px; }
    </style>`;
    const library = `<style>${themeCss}${libraryCss}</style>`;

    await page.setContent(`${order === 'before' ? override + library : library + override}${markup}`);

    const drawer = page.getByRole('navigation', { name: 'Drawer destinations', exact: true });
    const header = drawer.locator(`.${navigationDrawerClasses.header}`);

    await expect(drawer).toHaveClass(new RegExp(navigationDrawerClasses.root));
    await expect(drawer).toHaveClass(new RegExp(navigationDrawerClasses.standard));
    await expect(drawer).toHaveCSS('background-color', 'rgb(12, 34, 56)');
    await expect(drawer).toHaveCSS('padding-top', '21px');
    await expect(header).toHaveCSS('min-height', '64px');
    await expect(header).toHaveCSS('padding-left', '13px');
    await expect(header).toHaveCSS('font-size', '19px');
    await expect(drawer.locator(`.${navigationDrawerClasses.items}`)).toHaveCSS('gap', '15px');
    await expect(drawer.locator(`.${navigationDrawerClasses.items}`)).toHaveCSS('flex', '0 0 auto');
    await expect(drawer.locator(`.${navigationDrawerClasses.footer}`)).toHaveCSS('padding-left', '19px');
    await expect(drawer.locator(`.${navigationDrawerClasses.footer}`)).toHaveCSS('padding-top', '17px');
  });
}

test('NDC-01/02/03: ancestor Drawer tokens and nested overrides reach native root and descendants', async ({
  page,
}) => {
  await page.setContent(`<style>${themeCss}${libraryCss}</style><style>body {
    ${navigationDrawerTokens.containerColor}: rgb(23, 45, 67);
    ${navigationDrawerTokens.width}: 280px;
    ${navigationDrawerTokens.shape}: 23px;
    ${navigationDrawerTokens.paddingBlock}: 18px;
    ${navigationDrawerTokens.paddingBlockEnd}: 9px;
    ${navigationDrawerTokens.itemsGap}: 7px;
    ${navigationDrawerTokens.itemMinHeight}: 72px;
    ${navigationDrawerTokens.itemInset}: 16px;
    ${navigationDrawerTokens.indicatorHeight}: 60px;
    ${navigationDrawerTokens.indicatorPaddingInline}: 20px;
    ${navigationDrawerTokens.inlineLabelGap}: 14px;
    ${navigationDrawerTokens.selectedLabelColor}: rgb(98, 76, 54);
    ${navigationDrawerTokens.selectedIconColor}: rgb(87, 65, 43);
    ${navigationDrawerTokens.headerMinHeight}: 68px;
    ${navigationDrawerTokens.headerPaddingInline}: 22px;
    ${navigationDrawerTokens.headerFontSize}: 19px;
    ${navigationDrawerTokens.headerLineHeight}: 24px;
    ${navigationDrawerTokens.badgeGap}: 17px;
  }</style>${markup}`);

  const drawer = page.getByRole('navigation', { name: 'Drawer destinations', exact: true });
  const item = drawer.getByRole('button', { name: 'Home 24', exact: true });
  const surface = item.locator(`.${navigationItemClasses.surface}`);
  const header = drawer.locator(`.${navigationDrawerClasses.header}`);

  await expect(drawer).toHaveCSS('width', '280px');
  await expect(drawer).toHaveCSS('background-color', 'rgb(23, 45, 67)');
  await expect(drawer).toHaveCSS('border-top-right-radius', '23px');
  await expect(drawer).toHaveCSS('padding-top', '18px');
  await expect(drawer).toHaveCSS('padding-bottom', '9px');
  await expect(drawer.locator(`.${navigationDrawerClasses.items}`)).toHaveCSS('gap', '7px');
  await expect(item).toHaveCSS('min-height', '72px');
  await expect(item).toHaveCSS('padding-left', '16px');
  await expect(item).toHaveCSS('color', 'rgb(98, 76, 54)');
  await expect(surface).toHaveCSS('width', '248px');
  await expect(surface).toHaveCSS('min-height', '60px');
  await expect(surface).toHaveCSS('padding-left', '20px');
  await expect(item.locator(`.${navigationItemClasses.label}`)).toHaveCSS('margin-left', '14px');
  await expect(item.locator(`.${navigationItemClasses.label}`)).toHaveCSS('font-size', '14px');
  await expect(item.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(87, 65, 43)');
  await expect(item.locator(`.${navigationItemClasses.badge}`)).toHaveCSS('padding-left', '17px');
  await expect(header).toHaveCSS('min-height', '68px');
  await expect(header).toHaveCSS('padding-left', '22px');
  await expect(header).toHaveCSS('font-size', '19px');
  await expect(header).toHaveCSS('line-height', '24px');
  await expect(drawer).not.toHaveAttribute('style', /--md-comp-navigation-drawer-/);
  await drawer.evaluate(
    (node, token) => (node as HTMLElement).style.setProperty(token, 'rgb(44, 66, 88)'),
    navigationDrawerTokens.containerColor,
  );
  await expect(drawer).toHaveCSS('background-color', 'rgb(44, 66, 88)');
});

test('NDC-01/05/07: modal Drawer native classes and token scope follow physical portal inheritance', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/navigation');
  await page.addStyleTag({
    content: `body {
      ${navigationDrawerTokens.width}: 350px;
      ${navigationDrawerTokens.modalViewportGap}: 70px;
      ${navigationDrawerTokens.modalContainerColor}: rgb(33, 55, 77);
      ${navigationDrawerTokens.modalShape}: 23px;
      ${navigationDrawerTokens.modalElevation}: none;
      ${navigationDrawerTokens.modalZIndex}: 1501;
      ${navigationDrawerTokens.modalBackdropColor}: rgb(10, 20, 30);
      ${navigationDrawerTokens.paddingBlock}: 18px;
      ${navigationDrawerTokens.paddingBlockEnd}: 9px;
    }`,
  });

  const trigger = page.getByRole('button', { name: 'Open navigation drawer', exact: true });

  await expect(trigger).toHaveClass(new RegExp(navigationDrawerClasses.trigger));
  await trigger.click();

  const paper = page.getByRole('dialog', { name: 'Modal destinations', exact: true });
  const portal = page.locator(`.${navigationDrawerClasses.portal}`).filter({ has: paper });
  const drawer = paper.getByRole('navigation');

  await expect(paper).toHaveClass(new RegExp(navigationDrawerClasses.paper));
  await expect(paper).toHaveCSS('width', '320px');
  await expect(paper).toHaveCSS('background-color', 'rgb(33, 55, 77)');
  await expect(paper).toHaveCSS('border-top-right-radius', '23px');
  await expect(paper).toHaveCSS('box-shadow', 'none');
  await expect(portal).toHaveCSS('z-index', '1501');
  await expect(portal.locator(`.${navigationDrawerClasses.backdrop}`)).toHaveCSS('background-color', 'rgb(10, 20, 30)');
  await expect(portal.locator(`.${navigationDrawerClasses.viewport}`)).toBeVisible();
  await expect(paper.locator(`.${navigationDrawerClasses.content}`)).toBeVisible();
  await expect(drawer).toHaveClass(new RegExp(navigationDrawerClasses.root));
  await expect(drawer).toHaveClass(new RegExp(navigationDrawerClasses.modal));
  await expect(drawer).toHaveCSS('width', '320px');
  await expect(drawer).toHaveCSS('padding-top', '18px');
  await expect(drawer).toHaveCSS('padding-bottom', '9px');
  await drawer.evaluate((node, tokens) => {
    (node as HTMLElement).style.setProperty(tokens.width, '380px');
    (node as HTMLElement).style.setProperty(tokens.modalContainerColor, 'rgb(88, 66, 44)');
  }, navigationDrawerTokens);
  await expect(drawer).toHaveCSS('background-color', 'rgb(88, 66, 44)');
  await expect(drawer).toHaveCSS('width', '320px');
  await expect(paper).toHaveCSS('width', '320px');
  await expect(paper).toHaveCSS('background-color', 'rgb(33, 55, 77)');
});
