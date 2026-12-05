import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { MenuDivider } from '@flaut-travel/react-md3e/menu';
import type { ComponentPropsWithRef } from 'react';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { menuDividerClasses } from '../menu-divider.classes';
import { menuDividerTokens } from '../menu-divider.tokens';

// Inert native separator fixture, not live Menu keyboard, popup-motion or hydration evidence.
// Parent runs after fresh extraction; readCss loads the real emitted dependency closure.
const css = readCss(new URL('../../../../../dist/menu.css', import.meta.url));

function ForwardRoot(props: ComponentPropsWithRef<'div'>) {
  return createElement('div', { ...props, 'data-forwarded-root': '' });
}

async function mount(page: Page) {
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'data-testid': 'scope', 'dir': 'rtl', 'style': { display: 'flex', flexDirection: 'column', width: 240 } },
      createElement(MenuDivider, { slotProps: { root: { 'data-testid': 'default' } } }),
      createElement(MenuDivider, {
        slots: { root: ForwardRoot },
        slotProps: { root: { 'data-testid': 'custom', 'className': 'separator-override' } },
      }),
    ),
  );

  await page.setContent(`<style>@layer reset, md3e, app;</style><style data-library>${css}</style>${html}`);
  await page.getByTestId('scope').evaluate((element) => {
    element.style.setProperty('--md-sys-color-outline-variant', 'rgb(40, 50, 60)');
  });
}

test('MDIV-CSS-01/02/04/06 separator roots preserve native semantics, default geometry and forced colors', async ({
  page,
}) => {
  await mount(page);

  for (const id of ['default', 'custom']) {
    const divider = page.getByTestId(id);

    await expect(divider).toHaveClass(new RegExp(menuDividerClasses.root));
    await expect(divider).toHaveAttribute('role', 'separator');
    await expect(divider).toHaveAttribute('aria-orientation', 'horizontal');
    await expect(divider).not.toHaveAttribute('tabindex');
    await expect(divider).toHaveCSS('height', '1px');
    await expect(divider).toHaveCSS('margin-block', '8px');
    await expect(divider).toHaveCSS('margin-inline', '12px');
    await expect(divider).toHaveCSS('width', '216px');
    await expect(divider).toHaveCSS('flex-shrink', '0');
    await expect(divider).toHaveCSS('background-color', 'rgb(40, 50, 60)');
  }

  await expect(page.getByTestId('scope').locator(':scope > *')).toHaveCount(2);
  await expect(page.getByTestId('custom')).toHaveAttribute('data-forwarded-root', '');
  await page.emulateMedia({ forcedColors: 'active' });

  const canvasText = await page.getByTestId('scope').evaluate((element) => {
    element.style.setProperty('color', 'CanvasText');

    return getComputedStyle(element).color;
  });

  await expect(page.getByTestId('default')).toHaveCSS('background-color', canvasText);
});

test('MDIV-CSS-03/05 root and ancestor tokens work and ordinary classes win before or after library CSS', async ({
  page,
}) => {
  await mount(page);
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, 'rgb(70, 80, 90)');
    element.style.setProperty(tokens.thickness, '3px');
    element.style.setProperty(tokens.marginBlock, '10px');
    element.style.setProperty(tokens.marginInline, '18px');
  }, menuDividerTokens);

  for (const id of ['default', 'custom']) {
    await expect(page.getByTestId(id)).toHaveCSS('background-color', 'rgb(70, 80, 90)');
    await expect(page.getByTestId(id)).toHaveCSS('height', '3px');
    await expect(page.getByTestId(id)).toHaveCSS('margin-block', '10px');
    await expect(page.getByTestId(id)).toHaveCSS('margin-inline', '18px');
    await expect(page.getByTestId(id)).toHaveCSS('width', '204px');
  }

  await page.getByTestId('custom').evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, 'rgb(100, 110, 120)');
    element.style.setProperty(tokens.thickness, '4px');
    element.style.setProperty(tokens.marginBlock, '11px');
    element.style.setProperty(tokens.marginInline, '20px');
  }, menuDividerTokens);
  await expect(page.getByTestId('custom')).toHaveCSS('background-color', 'rgb(100, 110, 120)');
  await expect(page.getByTestId('custom')).toHaveCSS('height', '4px');
  await expect(page.getByTestId('custom')).toHaveCSS('margin-block', '11px');
  await expect(page.getByTestId('custom')).toHaveCSS('margin-inline', '20px');
  await expect(page.getByTestId('default')).toHaveCSS('height', '3px');

  const override = await page.addStyleTag({
    content: '.separator-override { block-size: 6px; margin-inline: 4px; background-color: rgb(1, 2, 3); }',
  });

  for (const placement of ['before', 'after']) {
    await override.evaluate((element, position) => {
      const library = document.querySelector('style[data-library]');

      if (position === 'before') {
        library?.before(element);
      } else {
        library?.after(element);
      }
    }, placement);

    await expect(page.getByTestId('custom')).toHaveCSS('height', '6px');
    await expect(page.getByTestId('custom')).toHaveCSS('margin-inline', '4px');
    await expect(page.getByTestId('custom')).toHaveCSS('background-color', 'rgb(1, 2, 3)');
  }
});
