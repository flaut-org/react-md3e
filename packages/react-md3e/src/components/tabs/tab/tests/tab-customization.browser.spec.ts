import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Tabs, TabList, Tab } from '@flaut-travel/react-md3e/tabs';
import { readCss } from '../../../../../tests/browser/css-assets';
import type { ComponentStyle } from '../../../../styles/component-style.types';
import { tabsTokens } from '../../tabs.tokens';
import { tabListClasses } from '../../tab-list/tab-list.classes';
import { tabClasses } from '../tab.classes';
import { tabTokens } from '../tab.tokens';

const css = readCss(new URL('../../../../../dist/tabs.css', import.meta.url));
const tokenStyle: ComponentStyle = {
  [tabTokens.color]: '#112233',
  [tabTokens.selectedColor]: '#223344',
  [tabTokens.disabledColor]: '#445566',
  [tabTokens.labelFontFamily]: 'monospace',
  [tabTokens.labelFontSize]: '18px',
  [tabTokens.labelLineHeight]: '28px',
  [tabTokens.labelFontWeight]: 600,
  [tabTokens.labelLetterSpacing]: '1px',
  [tabTokens.paddingBlock]: '11px',
  [tabTokens.paddingInline]: '19px',
  [tabTokens.iconSize]: '30px',
  [tabTokens.stackedGap]: '4px',
  [tabTokens.inlineGap]: '10px',
  [tabTokens.focusRingColor]: '#778899',
  [tabTokens.focusRingShape]: '12px',
};
const parts = ['root', 'content', 'icon', 'label', 'badge', 'ripple', 'focusRing'] as const;

function renderRows() {
  return renderToStaticMarkup(
    createElement(
      'main',
      { style: tokenStyle },
      ...(['primary', 'secondary'] as const).flatMap((variant) =>
        [false, true].map((disabledSelected) => {
          const id = `${variant}-${disabledSelected ? 'blocked' : 'normal'}`;

          return createElement(
            Tabs,
            {
              key: id,
              variant,
              defaultValue: disabledSelected ? 'blocked' : 'one',
              slotProps: { root: { style: { [tabsTokens.activeColor]: '#abcdef' } } },
            },
            createElement(
              TabList,
              { slotProps: { root: { 'aria-label': id } } },
              ...['one', 'two', 'blocked'].map((value) =>
                createElement(Tab, {
                  key: value,
                  value,
                  label: value,
                  icon: '◇',
                  badge: '3',
                  disabled: value === 'blocked',
                  slotProps: Object.fromEntries(
                    parts.map((part) => [
                      part,
                      { className: `local-${part}`, ...(part === 'root' ? { 'data-testid': `${id}-${value}` } : {}) },
                    ]),
                  ),
                }),
              ),
            ),
          );
        }),
      ),
    ),
  );
}

test('TB-CSS-01/03/04/05 every native part accepts ordinary overrides in either order and all tokens inherit', async ({
  page,
}) => {
  const consumerCss = `
    .local-root { color: #010203; padding: 6px 9px; font-size: 21px; }
    .local-content { row-gap: 13px; column-gap: 14px; }
    .local-icon { inline-size: 36px; block-size: 36px; font-size: 36px; }
    .local-label { letter-spacing: 3px; }
    .local-badge { inset-inline-start: 70%; }
    .local-ripple { opacity: .2; }
    .local-focusRing { border-color: #101112; border-radius: 11px; }
  `;

  for (const order of ['before', 'after']) {
    await page.setContent(renderRows());

    for (const content of order === 'before' ? [consumerCss, css] : [css, consumerCss]) {
      await page.addStyleTag({ content });
    }

    const roots = page.getByRole('tab');

    await expect(roots).toHaveCount(12);

    for (const root of await roots.all()) {
      for (const part of parts) {
        const slot = part === 'root' ? root : root.locator(`.${tabClasses[part]}`);

        await expect(slot).toHaveCount(1);
        await expect(slot).toHaveClass(new RegExp(`\\b${tabClasses[part]}\\b`));
        await expect(slot).toHaveClass(new RegExp(`\\blocal-${part}\\b`));
      }

      await expect(root).toHaveCSS('color', 'rgb(1, 2, 3)');
      await expect(root).toHaveCSS('font-size', '21px');
      await expect(root).toHaveCSS('padding', '6px 9px');
      await expect(root.locator(`.${tabClasses.content}`)).toHaveCSS('gap', '13px 14px');
      await expect(root.locator(`.${tabClasses.icon}`)).toHaveCSS('width', '36px');
      await expect(root.locator(`.${tabClasses.label}`)).toHaveCSS('letter-spacing', '3px');

      const badge = (await root.locator(`.${tabClasses.badge}`).boundingBox())!;
      const content = (await root.locator(`.${tabClasses.content}`).boundingBox())!;

      expect(badge.x - content.x).toBeCloseTo(content.width * 0.7, 1);
      await expect(root.locator(`.${tabClasses.ripple}`)).toHaveCSS('opacity', '0.2');
      await expect(root.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-color', 'rgb(16, 17, 18)');
      await expect(root.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-radius', '11px');
    }

    await page.locator('[class]').evaluateAll((elements) => {
      for (const element of elements) {
        element.classList.remove(...Array.from(element.classList).filter((name) => name.startsWith('local-')));
      }
    });

    for (const variant of ['primary', 'secondary']) {
      for (const state of ['normal', 'blocked']) {
        const selected = page.getByTestId(`${variant}-${state}-${state === 'normal' ? 'one' : 'blocked'}`);
        const inactive = page.getByTestId(`${variant}-${state}-two`);

        await expect(selected).toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
        await expect(selected).toHaveCSS('color', state === 'normal' ? 'rgb(34, 51, 68)' : 'rgb(68, 85, 102)');
        await expect(inactive).toHaveCSS('color', 'rgb(17, 34, 51)');
        await expect(selected).toHaveCSS('font-family', 'monospace');
        await expect(selected).toHaveCSS('font-size', '18px');
        await expect(selected).toHaveCSS('line-height', '28px');
        await expect(selected).toHaveCSS('font-weight', '600');
        await expect(selected).toHaveCSS('letter-spacing', '1px');
        await expect(selected).toHaveCSS('padding', '11px 19px');
        await expect(selected.locator(`.${tabClasses.content}`)).toHaveCSS('gap', '4px 10px');
        await expect(selected.locator(`.${tabClasses.icon}`)).toHaveCSS('width', '30px');
        await expect(selected.locator(`.${tabClasses.icon}`)).toHaveCSS('height', '30px');
        await expect(selected.locator(`.${tabClasses.icon}`)).toHaveCSS('font-size', '30px');
        await expect(selected.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-color', 'rgb(119, 136, 153)');
        await expect(selected.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-radius', '12px');
      }
    }

    const selected = page.getByTestId('primary-normal-one');

    await page
      .locator('main')
      .evaluate((element, token) => element.style.removeProperty(token), tabTokens.selectedColor);
    await expect(selected).toHaveCSS('color', 'rgb(17, 34, 51)');
    await selected.evaluate((element, token) => element.style.setProperty(token, '#aabbcc'), tabTokens.selectedColor);
    await expect(selected).toHaveCSS('color', 'rgb(170, 187, 204)');
    await selected.evaluate((element, token) => element.style.removeProperty(token), tabTokens.selectedColor);
    await page.locator('main').evaluate((element) => element.removeAttribute('style'));
    await expect(selected).toHaveCSS('color', 'rgb(171, 205, 239)');
    await expect(selected).toHaveCSS('padding', '9px 16px');
    await expect(selected).toHaveCSS('font-size', '14px');
    await expect(selected.locator(`.${tabClasses.content}`)).toHaveCSS('gap', '2px 8px');
    await expect(selected.locator(`.${tabClasses.icon}`)).toHaveCSS('width', '24px');
    await expect(selected.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-radius', '16px');
    await expect(page.getByRole('tablist', { name: 'primary-normal', exact: true })).toHaveCSS('height', '64px');
    await expect(page.getByRole('tablist', { name: 'secondary-normal', exact: true })).toHaveCSS('height', '48px');
  }
});

test('TB-CSS-02/04/06/07 primitive state classes follow live controlled and uncontrolled interaction', async ({
  page,
}) => {
  await page.goto('/tabs');
  await page.addStyleTag({
    content: `body {
      ${tabTokens.color}: #112233; ${tabTokens.selectedColor}: #223344; ${tabTokens.disabledColor}: #445566;
      ${tabTokens.focusRingColor}: #778899; ${tabTokens.focusRingShape}: 12px;
      ${tabsTokens.activeColor}: #abcdef; ${tabsTokens.indicatorHeight}: 5px;
    }`,
  });
  await page.getByRole('button', { name: 'Check tab refs', exact: true }).click();
  await expect(page.getByTestId('tab-refs')).toHaveText('true');

  const manual = page.getByRole('tablist', { name: 'Travel', exact: true });
  const flights = manual.getByRole('tab', { name: 'Flights', exact: true });
  const hotels = manual.getByRole('tab', { name: 'Hotels', exact: true });
  const disabled = manual.getByRole('tab', { name: 'Cars', exact: true });

  await expect(flights).toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await expect(flights).toHaveCSS('color', 'rgb(34, 51, 68)');
  await expect(disabled).toHaveClass(new RegExp(`\\b${tabClasses.disabled}\\b`));
  await expect(disabled).toHaveCSS('color', 'rgb(68, 85, 102)');
  // The reference check clicked a pointer control; establish real keyboard modality for :focus-visible.
  await page.keyboard.press('Tab');
  await flights.focus();
  await expect(flights.locator(`.${tabClasses.focusRing}`)).toHaveCSS('display', 'block');
  await expect(flights.locator(`.${tabClasses.focusRing}`)).toHaveCSS('inset-block-end', '6px');
  await expect(flights.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-color', 'rgb(119, 136, 153)');
  await expect(flights.locator(`.${tabClasses.focusRing}`)).toHaveCSS('border-radius', '12px');
  await expect(manual.locator(`.${tabListClasses.indicator}`)).toHaveCSS('height', '5px');
  await page.keyboard.press('ArrowRight');
  await expect(hotels).toBeFocused();
  await expect(flights).toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await expect(hotels).not.toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await page.keyboard.press('Enter');
  await expect(hotels).toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await expect(flights).not.toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await expect(hotels).toHaveCSS('color', 'rgb(34, 51, 68)');
  await expect(hotels.locator(`.${tabClasses.focusRing}`)).toHaveCSS('inset-block-end', '6px');

  const controlled = page.getByRole('tablist', { name: 'Controlled', exact: true });
  const one = controlled.getByRole('tab', { name: 'One', exact: true });
  const two = controlled.getByRole('tab', { name: 'Two', exact: true });

  await one.focus();
  await page.keyboard.press('ArrowRight');
  await expect(controlled.getByRole('tab', { name: 'Unavailable', exact: true })).toBeFocused();
  await expect(one).toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await page.keyboard.press('ArrowRight');
  await expect(two).toBeFocused();
  await expect(two).toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await expect(one).not.toHaveClass(new RegExp(`\\b${tabClasses.selected}\\b`));
  await expect(page.getByTestId('tab-value')).toHaveText('two');
  await page.getByRole('button', { name: 'Clear tabs', exact: true }).click();
  await expect(controlled.locator(`.${tabClasses.selected}`)).toHaveCount(0);

  const media = page.getByRole('tablist', { name: 'Media', exact: true });
  const audio = media.getByRole('tab', { name: 'Audio', exact: false });

  for (const part of parts) {
    await expect(part === 'root' ? audio : audio.locator(`.${tabClasses[part]}`)).toHaveCount(1);
  }

  await expect(audio).toHaveClass(new RegExp(`\\b${tabClasses.withIcon}\\b`));
  await expect(audio).toHaveClass(new RegExp(`\\b${tabClasses.withLabel}\\b`));
});
