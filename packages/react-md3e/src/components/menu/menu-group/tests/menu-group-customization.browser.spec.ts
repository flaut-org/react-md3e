import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { MenuGroup } from '@flaut-travel/react-md3e/menu';
import type { ComponentPropsWithRef } from 'react';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { menuClasses } from '../../menu.classes';
import { menuGroupClasses } from '../menu-group.classes';
import { menuGroupTokens } from '../menu-group.tokens';

// Inert native skin fixture: live Menu registration, focus and animation belong to family integration.
// Requires the parent's fresh package extraction; source-render class stubs cannot verify CSS.
const css = readCss(new URL('../../../../../dist/menu.css', import.meta.url));

function ForwardLabel(props: ComponentPropsWithRef<'div'>) {
  return createElement('div', { ...props, 'data-forwarded-label': '' });
}

async function mount(page: Page) {
  const groups = ['first', 'middle', 'last'].map((id) =>
    createElement(
      MenuGroup,
      {
        key: id,
        label: id,
        slots: { root: 'section', label: ForwardLabel },
        slotProps: {
          root: { 'data-testid': id, 'className': 'group-override', 'aria-label': `${id} commands` },
          label: { 'data-testid': `${id}-label`, 'className': 'label-override' },
        },
      },
      createElement('span', null, `${id} command`),
    ),
  );
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'data-testid': 'scope' },
      createElement('div', { className: `${menuClasses.paper} ${menuClasses.layoutGrouped}` }, groups),
      createElement(MenuGroup, { slotProps: { root: { 'data-testid': 'standard' } } }, 'Standard command'),
    ),
  );

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(`<style>@layer reset, md3e, app;</style><style data-library>${css}</style>${html}`);
  await page.getByTestId('scope').evaluate((element) => {
    // Explicit private parent context isolates group consumption from MenuSurface's separate API.
    element.style.setProperty('--_menu-radius', '16px');
    element.style.setProperty('--_menu-effective-radius', '23px');
    element.style.setProperty('--_menu-container', 'rgb(10, 20, 30)');
    element.style.setProperty('--_menu-supporting', 'rgb(40, 50, 60)');
  });
}

test('MG-CSS-01/03/05 native groups preserve the default skin and consume the effective parent shape', async ({
  page,
}) => {
  await mount(page);

  for (const id of ['first', 'middle', 'last']) {
    const group = page.getByTestId(id);
    const label = page.getByTestId(`${id}-label`);

    await expect(group).toHaveJSProperty('tagName', 'SECTION');
    await expect(group).toHaveClass(new RegExp(menuGroupClasses.root));
    await expect(group).toHaveAttribute('role', 'group');
    await expect(group).toHaveAttribute('aria-label', `${id} commands`);
    await expect(group).toHaveCSS('gap', '2px');
    await expect(group).toHaveCSS('padding', '4px');
    await expect(group).toHaveCSS('background-color', 'rgb(10, 20, 30)');
    await expect(label).toHaveClass(new RegExp(menuGroupClasses.label));
    await expect(label).toHaveAttribute('aria-hidden', 'true');
    await expect(label).toHaveAttribute('data-forwarded-label', '');
    await expect(label).toHaveCSS('padding', '8px 16px');
    await expect(label).toHaveCSS('color', 'rgb(40, 50, 60)');
  }

  await expect(page.getByTestId('first')).toHaveCSS('border-radius', '23px 23px 8px 8px');
  await expect(page.getByTestId('middle')).toHaveCSS('border-radius', '8px');
  await expect(page.getByTestId('last')).toHaveCSS('border-radius', '8px 8px 23px 23px');
  await expect(page.getByTestId('standard')).toHaveCSS('padding', '0px');
  await expect(page.getByTestId('standard')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  expect(await page.getByTestId('standard').locator(`.${menuGroupClasses.label}`).count()).toBe(0);
});

test('MG-CSS-04/07 ancestor and root tokens inherit and ordinary classes win in both CSS orders', async ({ page }) => {
  await mount(page);
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.gap, '7px');
    element.style.setProperty(tokens.groupedPadding, '6px');
    element.style.setProperty(tokens.groupedContainerColor, 'rgb(70, 80, 90)');
    element.style.setProperty(tokens.groupedInnerShape, '11px');
    element.style.setProperty(tokens.groupedOuterShape, '29px');
    element.style.setProperty(tokens.labelFontSize, '15px');
    element.style.setProperty(tokens.labelLineHeight, '21px');
    element.style.setProperty(tokens.labelColor, 'rgb(100, 110, 120)');
  }, menuGroupTokens);

  for (const id of ['first', 'middle', 'last']) {
    await expect(page.getByTestId(id)).toHaveCSS('gap', '7px');
    await expect(page.getByTestId(id)).toHaveCSS('padding', '6px');
    await expect(page.getByTestId(id)).toHaveCSS('background-color', 'rgb(70, 80, 90)');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('font-size', '15px');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('line-height', '21px');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('color', 'rgb(100, 110, 120)');
  }

  await expect(page.getByTestId('first')).toHaveCSS('border-radius', '29px 29px 11px 11px');
  await page.getByTestId('first').evaluate((element, tokens) => {
    element.style.setProperty(tokens.groupedOuterShape, '31px');
    element.style.setProperty(tokens.labelFontSize, '17px');
  }, menuGroupTokens);
  await expect(page.getByTestId('first')).toHaveCSS('border-radius', '31px 31px 11px 11px');
  await expect(page.getByTestId('first-label')).toHaveCSS('font-size', '17px');
  await expect(page.getByTestId('middle-label')).toHaveCSS('font-size', '15px');
  await expect(page.getByTestId('standard')).toHaveCSS('gap', '7px');

  const override = await page.addStyleTag({
    content: '.group-override { padding: 9px; border-radius: 19px; } .label-override { color: rgb(1, 2, 3); }',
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

    await expect(page.getByTestId('first')).toHaveCSS('padding', '9px');
    await expect(page.getByTestId('first')).toHaveCSS('border-radius', '19px');
    await expect(page.getByTestId('first-label')).toHaveCSS('color', 'rgb(1, 2, 3)');
  }
});
