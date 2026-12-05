import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { Chip, ChipSet, chipClasses, chipTokens } from '@flaut-travel/react-md3e/chip';
import { readCss } from '../../../../tests/browser/css-assets';

const css = readCss(new URL('../../../../dist/chip.css', import.meta.url));
const root = (id: string) => ({ root: { 'data-testid': id, 'className': 'chip-single-override' } });
const markup = renderToStaticMarkup(
  createElement(
    'main',
    { style: { display: 'flex', flexWrap: 'wrap', gap: 32, padding: 24 } },
    createElement(Chip, { kind: 'assist', label: 'Assist', variant: 'elevated', slotProps: root('assist') }),
    createElement(Chip, {
      kind: 'filter',
      label: 'Selected filter',
      defaultSelected: true,
      shape: 'expressive',
      icon: '+',
      trailingIcon: '→',
      removable: true,
      slots: { root: 'section', action: 'button', label: 'strong' },
      slotProps: root('filter'),
    }),
    createElement(Chip, {
      kind: 'input',
      label: 'Read only',
      selected: true,
      readOnly: true,
      avatar: 'RO',
      slots: { avatar: 'em' },
      slotProps: root('readonly'),
    }),
    createElement(Chip, {
      kind: 'input',
      label: 'Long recipient name in a narrow right to left chip',
      avatar: 'AM',
      removable: true,
      slotProps: { root: { 'data-testid': 'rtl', 'dir': 'rtl', 'style': { width: 260 } } },
    }),
    createElement(Chip, {
      kind: 'input',
      label: 'Disabled selected input',
      selected: true,
      disabled: true,
      icon: '+',
      slotProps: root('disabled-input'),
    }),
    createElement(Chip, {
      kind: 'filter',
      label: 'Disabled elevated selected filter',
      selected: true,
      variant: 'elevated',
      disabled: true,
      slotProps: root('disabled-filter'),
    }),
    createElement(
      ChipSet,
      { disabled: true, slotProps: { root: { 'aria-label': 'Disabled token group' } } },
      createElement(Chip, {
        kind: 'input',
        label: 'Inherited disabled read only',
        selected: true,
        readOnly: true,
        avatar: 'ID',
        slotProps: root('inherited-disabled'),
      }),
    ),
  ),
);

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(`<!doctype html><html><body style="margin:0">${markup}</body></html>`);
  await page.addStyleTag({ content: css });
});

test('CHIP-CSS-01/04/07 real native slots retain baseline geometry and passive/selected state', async ({ page }) => {
  const filter = page.getByTestId('filter');
  const readonly = page.getByTestId('readonly');

  await expect(filter).toHaveClass(new RegExp(chipClasses.selected));
  await expect(filter).toHaveCSS('height', '32px');
  await expect(filter).toHaveCSS('border-radius', '16px');
  await expect(filter.locator(`.${chipClasses.action}`)).toHaveAttribute('aria-pressed', 'true');
  await expect(filter.locator(`.${chipClasses.selectedIcon}`)).toHaveCSS('opacity', '1');
  await expect(filter.locator(`.${chipClasses.icon}`)).toHaveCSS('opacity', '0');
  await expect(filter.locator(`.${chipClasses.deleteIcon}`)).toHaveCSS('width', '18px');
  await expect(filter.locator('[data-md3-chip-delete-surface]')).toHaveCSS('width', '24px');
  await expect(filter.locator('button button')).toHaveCount(0);
  await expect(readonly.locator(`.${chipClasses.avatar}`)).toHaveCSS('width', '24px');
  await expect(readonly.locator(`.${chipClasses.action}`)).toHaveClass(new RegExp(chipClasses.passive));
  await expect(readonly.getByRole('button')).toHaveCount(0);
});

test('CHIP-CSS-02/03/07 ancestor and local tokens couple geometry while disabled beats selected colors', async ({
  page,
}) => {
  await page.addStyleTag({
    content: `body {
    ${chipTokens.height}: 40px; ${chipTokens.touchTargetSize}: 56px; ${chipTokens.outlineWidth}: 2px;
    ${chipTokens.iconSize}: 22px; ${chipTokens.avatarSize}: 28px; ${chipTokens.deleteSurfaceSize}: 26px;
    ${chipTokens.contentGap}: 10px; ${chipTokens.paddingInline}: 13px; ${chipTokens.paddingInlineStart}: 14px;
    ${chipTokens.paddingInlineEnd}: 12px; ${chipTokens.labelFontSize}: 16px; ${chipTokens.labelLineHeight}: 22px;
    ${chipTokens.labelFontWeight}: 600; ${chipTokens.containerColor}: #112233; ${chipTokens.labelColor}: #ffffff;
    ${chipTokens.selectedContainerColor}: #223344; ${chipTokens.selectedLabelColor}: #eeeeee;
    ${chipTokens.iconColor}: #aabbcc; ${chipTokens.disabledContainerColor}: #445566;
    ${chipTokens.disabledLabelColor}: #667788; ${chipTokens.disabledIconColor}: #778899;
  }`,
  });

  const filter = page.getByTestId('filter');
  const rtl = page.getByTestId('rtl');

  await expect(filter).toHaveCSS('height', '40px');
  await expect(filter).toHaveCSS('border-radius', '20px');
  await expect(filter).toHaveCSS('background-color', 'rgb(34, 51, 68)');
  await expect(filter).toHaveCSS('color', 'rgb(238, 238, 238)');
  await expect(filter.locator(`.${chipClasses.action}`)).toHaveCSS('padding-inline-start', '12px');
  await expect(filter.locator(`.${chipClasses.deleteButton}`)).toHaveCSS('width', '42px');
  await expect(filter.locator('[data-md3-chip-delete-surface]')).toHaveCSS('width', '26px');
  await expect(filter.locator(`.${chipClasses.deleteIcon}`)).toHaveCSS('width', '22px');
  await expect(filter.locator(`.${chipClasses.label}`)).toHaveCSS('font-size', '16px');
  await expect(page.getByTestId('readonly').locator(`.${chipClasses.avatar}`)).toHaveCSS('width', '28px');

  const actionTarget = await filter.locator(`.${chipClasses.action}`).evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const pseudo = getComputedStyle(element, '::after');
    const top = Number.parseFloat(pseudo.insetBlockStart);
    const bottom = Number.parseFloat(pseudo.insetBlockEnd);

    return {
      height: rect.height - top - bottom,
      reachable: document.elementFromPoint(rect.x + rect.width / 2, rect.y + top + 1) === element,
    };
  });

  expect(actionTarget).toEqual({ height: 56, reachable: true });

  for (const id of ['disabled-input', 'disabled-filter', 'inherited-disabled']) {
    const chip = page.getByTestId(id);

    await expect(chip).toHaveCSS('background-color', 'rgb(68, 85, 102)');
    await expect(chip).toHaveCSS('color', 'rgb(102, 119, 136)');
    await expect(chip).toHaveCSS('box-shadow', 'none');

    if (id === 'disabled-input') {
      await expect(chip.locator(`.${chipClasses.icon}`)).toHaveCSS('color', 'rgb(119, 136, 153)');
    }
  }

  await expect(rtl.locator(`.${chipClasses.label}`)).toHaveCSS('text-overflow', 'ellipsis');

  const geometry = await rtl.evaluate((element, classes) => {
    const label = element.querySelector(`.${classes.label}`)!.getBoundingClientRect();
    const avatar = element.querySelector(`.${classes.avatar}`)!.getBoundingClientRect();
    const circle = element.querySelector('[data-md3-chip-delete-surface]')!.getBoundingClientRect();

    return {
      separated: circle.right <= label.left && label.right <= avatar.left,
    };
  }, chipClasses);

  // This chip is passive-with-removal, so its own passive span intentionally has no hit expansion.
  expect(geometry.separated).toBe(true);
  await expect(rtl.locator(`.${chipClasses.deleteButton}`)).toHaveCSS('padding-inline-end', '10px');
  await rtl.evaluate((element, tokens) => element.style.setProperty(tokens.iconSize, '20px'), chipTokens);
  await expect(rtl.locator(`.${chipClasses.deleteIcon}`)).toHaveCSS('width', '20px');
  await expect(filter.locator(`.${chipClasses.deleteIcon}`)).toHaveCSS('width', '22px');
});

for (const order of ['before', 'after'] as const) {
  test(`CHIP-CSS-03/07 ordinary class overrides state defaults ${order} library CSS`, async ({ page }) => {
    const override = await page.addStyleTag({
      content:
        '.chip-single-override { height: 44px; color: #123456; background-color: #abcdef; border-radius: 5px; font-size: 17px; }',
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    for (const id of ['assist', 'filter', 'readonly', 'disabled-input', 'inherited-disabled']) {
      const chip = page.getByTestId(id);

      await expect(chip).toHaveCSS('height', '44px');
      await expect(chip).toHaveCSS('color', 'rgb(18, 52, 86)');
      await expect(chip).toHaveCSS('background-color', 'rgb(171, 205, 239)');
      await expect(chip).toHaveCSS('border-radius', '5px');
      await expect(chip).toHaveCSS('font-size', '17px');
    }
  });
}

test('CHIP-CSS-03/06 forced colors and reduced motion retain perceivable unavailable selection', async ({ page }) => {
  await page.addStyleTag({
    content: `body { ${chipTokens.containerColor}: #123456; ${chipTokens.labelColor}: #abcdef; ${chipTokens.iconColor}: #aabbcc; }`,
  });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });

  for (const id of ['assist', 'filter', 'readonly', 'disabled-input', 'inherited-disabled']) {
    const chip = page.getByTestId(id);

    await expect(chip).toHaveCSS('forced-color-adjust', 'none');
    await expect(chip).toHaveCSS('transition-duration', '0s');
    await expect(chip).not.toHaveCSS('background-color', 'rgb(18, 52, 86)');
    await expect(chip).not.toHaveCSS('color', 'rgb(171, 205, 239)');
  }
});
