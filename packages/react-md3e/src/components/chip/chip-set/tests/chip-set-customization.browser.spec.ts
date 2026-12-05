import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import { Chip, ChipSet, chipClasses, chipSetClasses, chipSetTokens, chipTokens } from '@flaut-travel/react-md3e/chip';
import { readCss } from '../../../../../tests/browser/css-assets';

const css = readCss(new URL('../../../../../dist/chip.css', import.meta.url));
const chips = ['First', 'Second', 'Third'].map((label) =>
  createElement(Chip, {
    key: label,
    kind: 'filter',
    label,
    slotProps: { root: { style: { width: 80 } } },
  }),
);
const group = (id: string, orientation: 'horizontal' | 'vertical' = 'horizontal') =>
  createElement(
    ChipSet,
    {
      orientation,
      slots: { root: 'section' },
      slotProps: {
        root: {
          'aria-label': id,
          'data-testid': id,
          'className': 'chip-set-override',
          'tabIndex': -1,
          'style': { width: 200 },
        },
      },
    },
    chips,
  );
const markup = renderToStaticMarkup(
  createElement(
    'main',
    { style: { display: 'grid', gap: 32, padding: 24 } },
    group('horizontal'),
    group('vertical', 'vertical'),
    createElement(
      ChipSet,
      { disabled: true, slotProps: { root: { 'aria-label': 'Disabled', 'data-testid': 'disabled' } } },
      createElement(Chip, { kind: 'input', label: 'Read only', readOnly: true, selected: true }),
      createElement(Chip, { kind: 'filter', label: 'Unavailable', defaultSelected: true }),
    ),
  ),
);

test.beforeEach(async ({ page }) => {
  await page.setContent(
    `<!doctype html><html><body style="margin:0;--md-sys-color-secondary:#234567">${markup}</body></html>`,
  );
  await page.addStyleTag({ content: css });
});

test('CS-CSS-01/02/03 default native roots retain wrapping, vertical layout and root-only keyboard focus', async ({
  page,
}) => {
  const horizontal = page.getByTestId('horizontal');
  const vertical = page.getByTestId('vertical');

  for (const root of [horizontal, vertical]) {
    await expect(root).toHaveClass(new RegExp(chipSetClasses.root));
    await expect(root).toHaveCSS('column-gap', '8px');
    await expect(root).toHaveCSS('row-gap', '16px');
    await expect(root).toHaveCSS('padding-block', '8px');
    await expect(root.locator(`:scope > .${chipClasses.root}`)).toHaveCount(3);
  }

  await expect(horizontal).toHaveCSS('flex-wrap', 'wrap');
  await expect(vertical).toHaveCSS('flex-direction', 'column');
  await expect(vertical).toHaveCSS('align-items', 'flex-start');

  const rows = await horizontal.locator(`:scope > .${chipClasses.root}`).evaluateAll((elements) =>
    elements.map((element) => {
      const rect = element.getBoundingClientRect();

      return { x: rect.x, y: rect.y };
    }),
  );

  const [first, second, third] = rows;

  if (!first || !second || !third) {
    throw new Error('All three native Chip roots must supply layout rectangles.');
  }

  expect(second.y).toBeCloseTo(first.y, 1);
  expect(second.x - first.x).toBeCloseTo(88, 1);
  expect(third.y - first.y).toBeCloseTo(48, 1);

  await page.keyboard.press('Tab');
  await horizontal.focus();
  await expect(horizontal).toHaveCSS('outline-color', 'rgb(35, 69, 103)');
  await expect(horizontal).toHaveCSS('outline-width', '3px');
  await expect(horizontal).toHaveCSS('outline-offset', '3px');
  await horizontal.locator(`.${chipClasses.action}`).first().focus();
  await expect(horizontal).toHaveCSS('outline-style', 'none');
});

test('CS-CSS-02/03/04/07 ancestor and root tokens support RTL enlarged touch targets without public defaults', async ({
  page,
}) => {
  await page.addStyleTag({
    content: `body {
      ${chipSetTokens.columnGap}: 12px; ${chipSetTokens.rowGap}: 24px; ${chipSetTokens.paddingBlock}: 12px;
      ${chipSetTokens.focusIndicatorColor}: #345678; ${chipSetTokens.focusIndicatorWidth}: 4px;
      ${chipSetTokens.focusIndicatorOffset}: 5px; ${chipTokens.touchTargetSize}: 56px;
      ${chipTokens.selectedLabelColor}: #ffffff; ${chipTokens.disabledLabelColor}: #56789a;
    }`,
  });

  const horizontal = page.getByTestId('horizontal');

  await horizontal.evaluate((element) => element.setAttribute('dir', 'rtl'));
  await expect(horizontal).toHaveCSS('column-gap', '12px');
  await expect(horizontal).toHaveCSS('row-gap', '24px');
  await expect(horizontal).toHaveCSS('padding-block', '12px');

  const targets = await horizontal.evaluate((element, classes) => {
    const root = element.getBoundingClientRect();
    const chipsInGroup = [...element.querySelectorAll(`:scope > .${classes.root}`)];
    const controls = chipsInGroup.map((chip) => chip.querySelector(`.${classes.action}`)!);
    const hitBounds = controls.map((control) => {
      const rect = control.getBoundingClientRect();
      const target = getComputedStyle(control, '::after');

      return {
        left: rect.left,
        top: rect.top + Number.parseFloat(target.insetBlockStart),
        bottom: rect.bottom - Number.parseFloat(target.insetBlockEnd),
      };
    });

    const [first, second, third] = hitBounds;

    if (!first || !second || !third) {
      throw new Error('All three native Chip controls must supply touch rectangles.');
    }

    return {
      rtlOrder: first.left > second.left,
      firstTop: first.top - root.top,
      lastBottom: root.bottom - third.bottom,
      adjacentRows: third.top - first.bottom,
    };
  }, chipClasses);

  expect(targets.rtlOrder).toBe(true);
  expect(targets.firstTop).toBeCloseTo(0, 1);
  expect(targets.lastBottom).toBeCloseTo(0, 1);
  expect(targets.adjacentRows).toBeCloseTo(0, 1);

  for (const chip of await page.getByTestId('disabled').locator(`.${chipClasses.root}`).all()) {
    await expect(chip).toHaveCSS('color', 'rgb(86, 120, 154)');
  }

  await page.keyboard.press('Tab');
  await horizontal.focus();
  await expect(horizontal).toHaveCSS('outline-color', 'rgb(52, 86, 120)');
  await expect(horizontal).toHaveCSS('outline-width', '4px');
  await expect(horizontal).toHaveCSS('outline-offset', '5px');
  await horizontal.evaluate((element, tokens) => {
    element.style.setProperty(tokens.columnGap, '14px');
    element.style.setProperty(tokens.rowGap, '28px');
    element.style.setProperty(tokens.paddingBlock, '14px');
    element.style.setProperty(tokens.focusIndicatorColor, '#456789');
    element.style.setProperty(tokens.focusIndicatorWidth, '5px');
    element.style.setProperty(tokens.focusIndicatorOffset, '6px');
  }, chipSetTokens);
  await expect(horizontal).toHaveCSS('column-gap', '14px');
  await expect(horizontal).toHaveCSS('row-gap', '28px');
  await expect(horizontal).toHaveCSS('padding-block', '14px');
  await expect(horizontal).toHaveCSS('outline-color', 'rgb(69, 103, 137)');
  await expect(horizontal).toHaveCSS('outline-width', '5px');
  await expect(horizontal).toHaveCSS('outline-offset', '6px');
  await expect(page.getByTestId('vertical')).toHaveCSS('row-gap', '24px');
});

for (const order of ['before', 'after'] as const) {
  test(`CS-CSS-03 ordinary root class overrides focused defaults ${order} library CSS`, async ({ page }) => {
    const style = await page.addStyleTag({
      content:
        '.chip-set-override { column-gap: 17px; row-gap: 23px; padding-block: 13px; outline: 2px dashed #123456; outline-offset: 7px; }',
    });

    if (order === 'before') {
      await style.evaluate((element) => document.head.prepend(element));
    }

    const horizontal = page.getByTestId('horizontal');

    await page.keyboard.press('Tab');
    await horizontal.focus();
    await expect(horizontal).toHaveCSS('column-gap', '17px');
    await expect(horizontal).toHaveCSS('row-gap', '23px');
    await expect(horizontal).toHaveCSS('padding-block', '13px');
    await expect(horizontal).toHaveCSS('outline-color', 'rgb(18, 52, 86)');
    await expect(horizontal).toHaveCSS('outline-style', 'dashed');
    await expect(horizontal).toHaveCSS('outline-width', '2px');
    await expect(horizontal).toHaveCSS('outline-offset', '7px');
  });
}

test('CS-CSS-03/06 native forced colors and reduced motion keep root focus and layout perceivable', async ({
  page,
}) => {
  const horizontal = page.getByTestId('horizontal');

  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.keyboard.press('Tab');
  await horizontal.focus();
  await expect(horizontal).toHaveCSS('outline-style', 'solid');
  await expect(horizontal).toHaveCSS('outline-width', '3px');
  await expect(horizontal).toHaveCSS('outline-offset', '3px');
  await expect(horizontal).toHaveCSS('row-gap', '16px');
  await expect(horizontal).toHaveCSS('padding-block', '8px');
  await expect(horizontal).toHaveCSS('transition-duration', '0s');
});
