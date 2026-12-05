import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { MenuGroup, MenuRadioGroup } from '@flaut-travel/react-md3e/menu';
import type { ComponentPropsWithRef } from 'react';
import type { Page } from '@playwright/test';
import { readCss } from '../../../../../tests/browser/css-assets';
import { menuClasses } from '../../menu.classes';
import { menuGroupTokens } from '../../menu-group/menu-group.tokens';
import { menuRadioGroupClasses } from '../menu-radio-group.classes';

// Inert native skin fixture, not live Menu selection/focus/registration or unfolding evidence.
// Root runs after fresh package extraction; readCss resolves the emitted asset dependency closure.
const css = readCss(new URL('../../../../../dist/menu.css', import.meta.url));

function ForwardLabel(props: ComponentPropsWithRef<'div'>) {
  return createElement('div', { ...props, 'data-forwarded-label': '' });
}

async function mount(page: Page) {
  const groups = ['first', 'middle', 'last'].map((id) =>
    createElement(
      id === 'middle' ? MenuGroup : MenuRadioGroup,
      {
        key: id,
        label: id,
        slots: { root: 'section', label: ForwardLabel },
        slotProps: {
          root: { 'data-testid': id, 'className': 'group-override', 'aria-label': `${id} choices` },
          label: { 'data-testid': `${id}-label`, 'className': 'label-override' },
        },
      },
      createElement('span', null, `${id} choice`),
    ),
  );
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { 'data-testid': 'scope' },
      createElement('div', { className: `${menuClasses.paper} ${menuClasses.layoutGrouped}` }, groups),
      createElement(
        MenuRadioGroup,
        { slotProps: { root: { 'data-testid': 'standard', 'aria-label': 'Other choices' } } },
        'Choice',
      ),
    ),
  );

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(`<style>@layer reset, md3e, app;</style><style data-library>${css}</style>${html}`);
  await page.getByTestId('scope').evaluate((element) => {
    // Explicit parent context isolates the delegated group skin from MenuSurface's own contract.
    element.style.setProperty('--_menu-radius', '16px');
    element.style.setProperty('--_menu-effective-radius', '23px');
    element.style.setProperty('--_menu-container', 'rgb(10, 20, 30)');
    element.style.setProperty('--_menu-supporting', 'rgb(40, 50, 60)');
  });
}

test('MRG-CSS-01/03/05/06 native radio groups share grouped shape ownership and preserve default skin', async ({
  page,
}) => {
  await mount(page);

  for (const id of ['first', 'last']) {
    const group = page.getByTestId(id);
    const label = page.getByTestId(`${id}-label`);

    await expect(group).toHaveJSProperty('tagName', 'SECTION');
    await expect(group).toHaveClass(new RegExp(menuRadioGroupClasses.root));
    await expect(group).toHaveAttribute('role', 'group');
    await expect(group).toHaveAttribute('aria-label', `${id} choices`);
    await expect(group).toHaveCSS('gap', '2px');
    await expect(group).toHaveCSS('padding', '4px');
    await expect(group).toHaveCSS('background-color', 'rgb(10, 20, 30)');
    await expect(group).toHaveCSS('transition-duration', '0s');
    await expect(label).toHaveClass(new RegExp(menuRadioGroupClasses.label));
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
  await expect(page.getByTestId('standard').locator(`.${menuRadioGroupClasses.label}`)).toHaveCount(0);
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await expect(page.getByTestId('first')).toHaveCSS('outline-style', 'solid');
  await expect(page.getByTestId('first')).toHaveCSS('outline-width', '1px');
});

test('MRG-CSS-04 ancestor and local MenuGroup tokens work and ordinary classes win in either CSS order', async ({
  page,
}) => {
  await mount(page);
  await page.getByTestId('scope').evaluate((element, tokens) => {
    element.style.setProperty(tokens.gap, '7px');
    element.style.setProperty(tokens.groupedPadding, '6px');
    element.style.setProperty(tokens.groupedContainerColor, 'rgb(70, 80, 90)');
    element.style.setProperty(tokens.groupedInnerShape, '11px');
    element.style.setProperty(tokens.groupedOuterShape, '29px');
    element.style.setProperty(tokens.labelFontFamily, 'monospace');
    element.style.setProperty(tokens.labelFontSize, '15px');
    element.style.setProperty(tokens.labelLineHeight, '21px');
    element.style.setProperty(tokens.labelFontWeight, '600');
    element.style.setProperty(tokens.labelLetterSpacing, '1.25px');
    element.style.setProperty(tokens.labelPaddingBlock, '10px');
    element.style.setProperty(tokens.labelPaddingInline, '18px');
    element.style.setProperty(tokens.labelColor, 'rgb(100, 110, 120)');
  }, menuGroupTokens);

  for (const id of ['first', 'middle', 'last']) {
    await expect(page.getByTestId(id)).toHaveCSS('gap', '7px');
    await expect(page.getByTestId(id)).toHaveCSS('padding', '6px');
    await expect(page.getByTestId(id)).toHaveCSS('background-color', 'rgb(70, 80, 90)');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('font-family', 'monospace');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('font-size', '15px');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('line-height', '21px');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('font-weight', '600');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('letter-spacing', '1.25px');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('padding', '10px 18px');
    await expect(page.getByTestId(`${id}-label`)).toHaveCSS('color', 'rgb(100, 110, 120)');
  }

  await expect(page.getByTestId('first')).toHaveCSS('border-radius', '29px 29px 11px 11px');
  await expect(page.getByTestId('middle')).toHaveCSS('border-radius', '11px');
  await expect(page.getByTestId('last')).toHaveCSS('border-radius', '11px 11px 29px 29px');
  await page.getByTestId('first').evaluate((element, tokens) => {
    element.style.setProperty(tokens.groupedOuterShape, '31px');
    element.style.setProperty(tokens.labelFontSize, '17px');
  }, menuGroupTokens);
  await expect(page.getByTestId('first')).toHaveCSS('border-radius', '31px 31px 11px 11px');
  await expect(page.getByTestId('first-label')).toHaveCSS('font-size', '17px');
  await expect(page.getByTestId('middle-label')).toHaveCSS('font-size', '15px');
  await expect(page.getByTestId('last-label')).toHaveCSS('font-size', '15px');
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
