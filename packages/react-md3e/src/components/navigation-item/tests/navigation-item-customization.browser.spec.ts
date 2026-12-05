import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NavigationBar, NavigationItem } from '@flaut-travel/react-md3e/navigation-bar';
import { NavigationRail } from '@flaut-travel/react-md3e/navigation-rail';
import { NavigationDrawer } from '@flaut-travel/react-md3e/navigation-drawer';
import { readCss } from '../../../../tests/browser/css-assets';
import { navigationItemClasses } from '../navigation-item.classes';
import { navigationItemTokens } from '../navigation-item.tokens';

const libraryCss = ['navigation-bar', 'navigation-rail', 'navigation-drawer']
  .map((name) => readCss(new URL(`../../../../dist/${name}.css`, import.meta.url)))
  .join('');
const themeCss = readCss(new URL('../../../../dist/theme.css', import.meta.url));
const presentations = [
  'bar-top',
  'bar-start',
  'bar-baseline',
  'rail-collapsed',
  'rail-expanded',
  'rail-baseline',
  'drawer',
] as const;
const nativeParts = [
  'root',
  'surface',
  'indicator',
  'icon',
  'label',
  'bottomLabel',
  'badge',
  'ripple',
  'focusRing',
  'inlineFocusRing',
] as const;
const slotProps = Object.fromEntries(nativeParts.map((part) => [part, { className: `consumer-${part}` }]));

function items() {
  const icon = createElement('svg', { viewBox: '0 0 24 24' }, createElement('path', { d: 'M4 4h16v16H4z' }));

  return [
    createElement(NavigationItem, {
      key: 'current',
      label: 'Current',
      badge: '2',
      icon,
      selected: true,
      slots: { label: 'strong', badge: 'em', bottomLabel: 'small' },
      slotProps,
    }),
    createElement(NavigationItem, { key: 'other', label: 'Other', icon, slotProps }),
    createElement(NavigationItem, {
      key: 'unavailable',
      label: 'Unavailable',
      badge: '3',
      href: '/unavailable',
      selected: true,
      disabled: true,
      icon,
      slotProps,
    }),
  ];
}

const markup = presentations
  .map((presentation) => {
    const root = { 'aria-label': presentation };
    let navigation;

    if (presentation.startsWith('bar-')) {
      navigation = createElement(
        NavigationBar,
        {
          variant: presentation === 'bar-baseline' ? 'baseline' : 'flexible',
          iconPosition: presentation === 'bar-start' ? 'start' : 'top',
          slotProps: { root },
        },
        ...items(),
      );
    } else if (presentation === 'drawer') {
      navigation = createElement(NavigationDrawer, { variant: 'standard', slotProps: { root } }, ...items());
    } else {
      navigation = createElement(
        NavigationRail,
        {
          appearance: presentation === 'rail-baseline' ? 'baseline' : 'expressive',
          expanded: presentation === 'rail-expanded',
          slotProps: { root },
        },
        ...items(),
      );
    }

    return renderToStaticMarkup(createElement('section', { style: { width: 400, minHeight: 300 } }, navigation));
  })
  .join('');

for (const order of ['before', 'after'] as const) {
  test(`NI-C01/02: ordinary native Item classes override every presentation ${order} library CSS`, async ({ page }) => {
    const override = `<style>
      .consumer-root { color: rgb(12, 34, 56); padding-block-start: 9px; }
      .consumer-surface { min-height: 43px; border-radius: 17px; }
      .consumer-label, .consumer-bottomLabel { font-size: 19px; font-weight: 620; }
      .consumer-icon { color: rgb(34, 56, 78); width: 29px; }
      .consumer-badge { font-size: 15px; }
      .consumer-indicator { background-color: rgb(56, 78, 90); }
      .consumer-ripple { border-radius: 11px; }
      .consumer-focusRing { border-color: rgb(78, 90, 12); }
      .consumer-inlineFocusRing { outline-color: rgb(90, 12, 34); }
    </style>`;
    const library = `<style>${themeCss}${libraryCss}</style>`;

    await page.setContent(`${order === 'before' ? override + library : library + override}${markup}`);

    for (const presentation of presentations) {
      const navigation = page.getByRole('navigation', { name: presentation, exact: true });

      for (const item of [
        navigation.getByRole('button', { name: 'Current 2', exact: true }),
        navigation.getByRole('link'),
      ]) {
        await expect(item).toHaveClass(new RegExp(navigationItemClasses.root));
        await expect(item).toHaveCSS('color', 'rgb(12, 34, 56)');
        await expect(item).toHaveCSS('padding-top', '9px');
        await expect(item.locator(`.${navigationItemClasses.surface}`)).toHaveCSS('min-height', '43px');
        await expect(item.locator(`.${navigationItemClasses.surface}`)).toHaveCSS('border-radius', '17px');
        await expect(item.locator(`.${navigationItemClasses.label}`)).toHaveCSS('font-size', '19px');
        await expect(item.locator(`.${navigationItemClasses.bottomLabel}`)).toHaveCSS('font-weight', '620');
        await expect(item.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(34, 56, 78)');
        await expect(item.locator(`.${navigationItemClasses.badge}`)).toHaveCSS('font-size', '15px');
        await expect(item.locator(`.${navigationItemClasses.indicator}`)).toHaveCSS(
          'background-color',
          'rgb(56, 78, 90)',
        );
        await expect(item.locator(`.${navigationItemClasses.ripple}`)).toHaveCSS('border-radius', '11px');
        await expect(item.locator(`.${navigationItemClasses.focusRing}`)).toHaveCSS('border-color', 'rgb(78, 90, 12)');
        await expect(item.locator(`.${navigationItemClasses.inlineFocusRing}`)).toHaveCSS(
          'outline-color',
          'rgb(90, 12, 34)',
        );
      }
    }
  });
}

test('NI-C03/04/07: default label roles and badge spacing survive native wrapper replacements', async ({ page }) => {
  await page.setContent(`<style>${themeCss}${libraryCss}</style>${markup}`);

  for (const presentation of presentations) {
    const item = page
      .getByRole('navigation', { name: presentation, exact: true })
      .getByRole('button', { name: 'Current 2', exact: true });
    const inlineRoleSize = presentation === 'rail-expanded' || presentation === 'drawer' ? '14px' : '12px';

    await expect(item.locator(`.${navigationItemClasses.label}`)).toHaveCSS('font-size', inlineRoleSize);
    await expect(item.locator(`.${navigationItemClasses.bottomLabel}`)).toHaveCSS('font-size', '12px');
    await expect(item.locator(`.${navigationItemClasses.bottomLabel}`)).toHaveCSS(
      'font-weight',
      presentation.endsWith('baseline') ? '700' : '500',
    );
    await expect(item.locator(`.${navigationItemClasses.badge}`)).toHaveCSS(
      'font-size',
      presentation === 'drawer' ? '14px' : '11px',
    );
    await expect(item.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('width', '24px');

    if (presentation === 'drawer' || presentation === 'rail-expanded') {
      await expect(item.locator(`.${navigationItemClasses.badge}`)).toHaveCSS(
        presentation === 'drawer' ? 'padding-left' : 'margin-left',
        presentation === 'drawer' ? '12px' : '8px',
      );
    }
  }
});

test('NI-C03/04/07: ancestor and nested Item tokens precede all parent contexts on actual consumers', async ({
  page,
}) => {
  await page.setContent(`<style>${themeCss}${libraryCss}</style><style>body {
    ${navigationItemTokens.labelFontFamily}: monospace;
    ${navigationItemTokens.labelFontSize}: 18px;
    ${navigationItemTokens.labelLineHeight}: 26px;
    ${navigationItemTokens.labelFontWeight}: 610;
    ${navigationItemTokens.labelLetterSpacing}: 0.8px;
    ${navigationItemTokens.badgeFontSize}: 16px;
    ${navigationItemTokens.badgeGap}: 19px;
    ${navigationItemTokens.color}: rgb(31, 41, 51);
    ${navigationItemTokens.iconColor}: rgb(61, 71, 81);
    ${navigationItemTokens.minHeight}: 22px;
    ${navigationItemTokens.indicatorPaddingInline}: 18px;
    ${navigationItemTokens.iconSize}: 28px;
  }</style>${markup}`);

  for (const presentation of presentations) {
    const navigation = page.getByRole('navigation', { name: presentation, exact: true });
    const current = navigation.getByRole('button', { name: 'Current 2', exact: true });

    for (const key of ['label', 'bottomLabel'] as const) {
      const label = current.locator(`.${navigationItemClasses[key]}`);

      await expect(label).toHaveCSS('font-family', 'monospace');
      await expect(label).toHaveCSS('font-size', '18px');
      await expect(label).toHaveCSS('line-height', '26px');
      await expect(label).toHaveCSS('font-weight', '610');
      await expect(label).toHaveCSS('letter-spacing', '0.8px');
    }

    await expect(current).toHaveCSS('min-height', '48px');
    await expect(current).toHaveCSS('color', 'rgb(31, 41, 51)');
    await expect(current.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(61, 71, 81)');
    await expect(current.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('width', '28px');
    await expect(current.locator(`.${navigationItemClasses.badge}`)).toHaveCSS('font-size', '16px');
    await expect(current.locator(`.${navigationItemClasses.badge}`)).toHaveCSS('font-weight', '610');

    if (presentation === 'drawer' || presentation === 'rail-expanded') {
      await expect(current.locator(`.${navigationItemClasses.badge}`)).toHaveCSS(
        presentation === 'drawer' ? 'padding-left' : 'margin-left',
        '19px',
      );
    }

    await expect(current).not.toHaveAttribute('style', /--md-comp-navigation-item-/);
  }

  const drawer = page.getByRole('navigation', { name: 'drawer', exact: true });
  const other = drawer.getByRole('button', { name: 'Other', exact: true });

  await other.hover();
  await expect(other).toHaveCSS('color', 'rgb(31, 41, 51)');
  await expect(other.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(61, 71, 81)');
  await drawer.evaluate((node, tokens) => {
    (node as HTMLElement).style.setProperty(tokens.labelFontSize, '22px');
    (node as HTMLElement).style.setProperty(tokens.selectedLabelFontWeight, '720');
    (node as HTMLElement).style.setProperty(tokens.selectedColor, 'rgb(91, 101, 111)');
    (node as HTMLElement).style.setProperty(tokens.disabledColor, 'rgb(121, 131, 141)');
    (node as HTMLElement).style.setProperty(tokens.selectedIconColor, 'rgb(151, 161, 171)');
    (node as HTMLElement).style.setProperty(tokens.disabledIconColor, 'rgb(181, 191, 201)');
  }, navigationItemTokens);

  const current = drawer.getByRole('button', { name: 'Current 2', exact: true });
  const unavailable = drawer.getByRole('link');

  await expect(current.locator(`.${navigationItemClasses.label}`)).toHaveCSS('font-size', '22px');
  await expect(current.locator(`.${navigationItemClasses.label}`)).toHaveCSS('font-weight', '720');
  await expect(current.locator(`.${navigationItemClasses.bottomLabel}`)).toHaveCSS('font-weight', '720');
  await expect(current).toHaveCSS('color', 'rgb(91, 101, 111)');
  await expect(current.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(151, 161, 171)');
  await expect(unavailable).toHaveCSS('color', 'rgb(121, 131, 141)');
  await expect(unavailable.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(181, 191, 201)');
  await expect(unavailable.locator(`.${navigationItemClasses.indicator}`)).toHaveCSS('opacity', '0');
  await expect(unavailable).toHaveAttribute('aria-disabled', 'true');
  await expect(unavailable).not.toHaveAttribute('href');
  await expect(
    page
      .getByRole('navigation', { name: 'bar-baseline', exact: true })
      .locator(`.${navigationItemClasses.label}`)
      .first(),
  ).toHaveCSS('font-size', '18px');
});

test('NI-C03/07: Drawer no-token enabled unselected interaction retains inherited icon foreground', async ({
  page,
}) => {
  await page.setContent(`<style>${themeCss}${libraryCss}</style><style>body {
    --md-sys-color-on-surface: rgb(12, 23, 34);
    --md-sys-color-on-surface-variant: rgb(45, 56, 67);
  }</style>${markup}`);

  const other = page.getByRole('navigation', { name: 'drawer', exact: true }).getByRole('button', { name: 'Other' });

  await other.hover();
  await expect(other).toHaveCSS('color', 'rgb(12, 23, 34)');
  await expect(other.locator(`.${navigationItemClasses.icon}`)).toHaveCSS('color', 'rgb(12, 23, 34)');
});
