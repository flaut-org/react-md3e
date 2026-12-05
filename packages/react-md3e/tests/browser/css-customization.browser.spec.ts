import { expect, test } from '@playwright/test';
import { textFieldClasses, textFieldTokens } from '@flaut-travel/react-md3e/text-field';
import { iconButtonTokens } from '@flaut-travel/react-md3e/icon-button';
import { appBarTokens } from '@flaut-travel/react-md3e/app-bar';
import { CardActions, cardActionsTokens } from '@flaut-travel/react-md3e/card';
import { List, ListItem, listTokens, listItemTokens } from '@flaut-travel/react-md3e/list';
import { sideSheetClasses } from '@flaut-travel/react-md3e/side-sheet';
import type { ComponentStyle } from '@flaut-travel/react-md3e';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readCss } from './css-assets';

test('CSS-ERROR explicit error colors remain active when filled or outlined fields gain focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/customization-parts');
  await page.addStyleTag({
    content: `body {
      ${textFieldTokens.labelColor}: rgb(30, 40, 170);
      ${textFieldTokens.outlineColor}: rgb(30, 40, 170);
      ${textFieldTokens.focusedLabelColor}: rgb(30, 170, 40);
      ${textFieldTokens.focusedOutlineColor}: rgb(30, 170, 40);
      ${textFieldTokens.errorLabelColor}: rgb(170, 30, 40);
      ${textFieldTokens.errorOutlineColor}: rgb(170, 30, 40);
    }`,
  });

  for (const variant of ['outlined', 'filled'] as const) {
    const field = page.getByTestId(`error-${variant}`);
    const input = field.getByRole('textbox');
    const label = field.locator(`.${textFieldClasses.inputLabel}`);
    const outline = field.locator(`.${textFieldClasses.notchedOutline}`);

    await expect(input).toHaveAttribute('aria-invalid', 'true');

    for (const focused of [false, true, false]) {
      if (focused) {
        await input.focus();
      } else {
        await input.blur();
      }

      await expect(label).toHaveCSS('color', 'rgb(170, 30, 40)');

      if (variant === 'outlined') {
        await expect(outline).toHaveCSS('border-top-color', 'rgb(170, 30, 40)');
      } else {
        await expect
          .poll(() =>
            field
              .locator(`.${textFieldClasses.input}`)
              .evaluate((node) => getComputedStyle(node, '::after').borderBottomColor),
          )
          .toBe('rgb(170, 30, 40)');
      }
    }
  }
});

test('CSS-PARTS SideSheet action layout consumes ancestor and native-root controls', async ({ page }) => {
  await page.goto('/customization-parts');

  for (const [id, gap, top, horizontal, bottom] of [
    ['actions-default', '8px', '16px', '24px', '24px'],
    ['actions-inherited', '13px', '9px', '11px', '15px'],
    ['actions-local', '17px', '7px', '19px', '21px'],
  ] as const) {
    const actions = page.getByTestId(id).locator(`.${sideSheetClasses.actions}`);

    await expect(actions).toHaveCSS('gap', gap);
    await expect(actions).toHaveCSS('padding-top', top);
    await expect(actions).toHaveCSS('padding-inline-start', horizontal);
    await expect(actions).toHaveCSS('padding-inline-end', horizontal);
    await expect(actions).toHaveCSS('padding-bottom', bottom);
  }
});

test('CSS-CONTEXT explicit ListItem colors outrank expanded segmented composition defaults', async ({ page }) => {
  const general: ComponentStyle = { [listItemTokens.containerColor]: 'rgb(23, 45, 67)' };
  const row = (id: string, style?: ComponentStyle) =>
    createElement(
      List,
      {
        variant: 'segmented',
        slotProps: { root: { style: { [listTokens.expandedSegmentedItemContainerColor]: 'rgb(123, 45, 67)' } } },
      },
      createElement(ListItem, {
        primary: 'Expand',
        expansion: { defaultOpen: true, content: 'Details' },
        slotProps: { root: { 'data-testid': id, style } },
      }),
    );
  const html = renderToStaticMarkup(
    createElement(
      'main',
      null,
      row('list-context'),
      createElement('section', { style: general }, row('list-general')),
      createElement(
        'section',
        { style: general },
        row('list-specific', { [listItemTokens.expandedContainerColor]: 'rgb(45, 67, 89)' }),
      ),
    ),
  );

  await page.setContent(`<style>${readCss(new URL('../../dist/list.css', import.meta.url))}</style>${html}`);
  await expect(page.getByTestId('list-context')).toHaveAttribute('data-open');
  await expect(page.getByTestId('list-context')).toHaveCSS('background-color', 'rgb(123, 45, 67)');
  await expect(page.getByTestId('list-general')).toHaveCSS('background-color', 'rgb(23, 45, 67)');
  await expect(page.getByTestId('list-specific')).toHaveCSS('background-color', 'rgb(45, 67, 89)');
});

test('CSS-STATE explicit CardActions gap remains effective with disableSpacing while default stays zero', async ({
  page,
}) => {
  const inherited: ComponentStyle = { [cardActionsTokens.gap]: '12px' };
  const item = (id: string, style?: ComponentStyle) =>
    createElement(
      CardActions,
      { disableSpacing: true, slotProps: { root: { 'data-testid': id, style } } },
      createElement('button', { type: 'button' }, 'First'),
      createElement('button', { type: 'button' }, 'Second'),
    );
  const html = renderToStaticMarkup(
    createElement(
      'main',
      null,
      item('gap-default'),
      createElement('section', { style: inherited }, item('gap-ancestor')),
      createElement('section', { style: inherited }, item('gap-root', { [cardActionsTokens.gap]: '16px' })),
    ),
  );
  const css = readCss(new URL('../../dist/card.css', import.meta.url));

  await page.setContent(`<style>${css}</style>${html}`);
  await expect(page.getByTestId('gap-default')).toHaveCSS('gap', '0px');
  await expect(page.getByTestId('gap-ancestor')).toHaveCSS('gap', '12px');
  await expect(page.getByTestId('gap-root')).toHaveCSS('gap', '16px');
});

test('CSS-CONTEXT explicit ancestor child tokens outrank private composition defaults', async ({ page }) => {
  await page.goto('/components');

  const bar = page.getByTestId('server-app-bar');
  const navigation = bar.getByRole('button', { name: 'Navigation', exact: true });

  await bar.evaluate((element, token) => {
    element.style.setProperty(token, 'rgb(123, 45, 67)');
  }, appBarTokens.navigationIconColor);
  await expect(navigation).toHaveCSS('color', 'rgb(123, 45, 67)');

  const override = await page.addStyleTag({
    content: `body { ${iconButtonTokens.iconColor}: rgb(23, 45, 67); }`,
  });

  for (const name of ['Navigation', 'Save', 'More']) {
    await expect(bar.getByRole('button', { name, exact: true })).toHaveCSS('color', 'rgb(23, 45, 67)');
  }

  await override.evaluate((element) => element.parentNode?.removeChild(element));
  await expect(navigation).toHaveCSS('color', 'rgb(123, 45, 67)');
});

test('CSS-STATE disabled toggle tokens outrank selected and unselected variant colors', async ({ page }) => {
  await page.goto('/customization');

  for (const variant of ['filled', 'tonal', 'elevated', 'outlined']) {
    for (const selected of ['true', 'false']) {
      const button = page.getByTestId(`disabled-${variant}-${selected}`);

      await expect(button).toBeDisabled();
      await expect(button).toHaveAttribute('aria-pressed', selected);
      await expect(button).toHaveCSS('background-color', 'rgb(190, 195, 200)');
      await expect(button).toHaveCSS('color', 'rgb(61, 71, 81)');
    }
  }
});

test('CSS-LAYER/CSS-LABEL an ordinary class overrides floating labels and button defaults', async ({ page }) => {
  await page.goto('/customization');

  for (const id of ['single-filled', 'single-outlined', 'single-shrink', 'single-error', 'single-disabled']) {
    const field = page.getByTestId(id);
    const label = field.locator(`.${textFieldClasses.inputLabel}`);

    await expect(label).toHaveCSS('font-size', '11px');
    await expect(label).toHaveCSS('line-height', '12px');
    await expect(label).toHaveCSS('font-weight', '700');

    if (id === 'single-filled' || id === 'single-outlined') {
      await field.getByRole('textbox').focus();
      await expect(label).toHaveCSS('font-size', '11px');
      await field.getByRole('textbox').fill('Destination');
      await field.getByRole('textbox').blur();
      await expect(label).toHaveCSS('font-size', '11px');
    }
  }

  await expect(page.getByTestId('custom-button')).toHaveCSS('font-size', '19px');
  await expect(page.getByTestId('custom-button')).toHaveCSS('border-radius', '9px');
});

test('CSS-NOTCH root and ancestor typography tokens keep label and outlined notch metrics aligned', async ({
  page,
}) => {
  await page.goto('/customization');

  for (const id of ['token-field', 'token-field-rtl']) {
    const field = page.getByTestId(id);
    const label = field.locator(`.${textFieldClasses.inputLabel}`);
    const legend = field.locator(`.${textFieldClasses.notch}`);

    for (const part of [label, legend]) {
      await expect(part).toHaveCSS('font-size', '18px');
      await expect(part).toHaveCSS('line-height', '24px');
      await expect(part).toHaveCSS('font-weight', '700');
      await expect(part).toHaveCSS('text-transform', 'uppercase');
    }

    const metrics = await field.evaluate((element) => {
      const visible = element.querySelector('label');
      const notch = element.querySelector('legend');

      if (!visible || !notch) {
        throw new Error('The outlined label and notch must be present.');
      }

      return { label: visible.getBoundingClientRect().width, notch: notch.getBoundingClientRect().width };
    });

    expect(metrics.notch).toBeGreaterThanOrEqual(metrics.label - 0.5);
  }

  await page.screenshot({ path: test.info().outputPath('customization-light-rtl.png'), fullPage: true });
});

test('CSS-SERVER consumer overrides are present in server HTML without browser JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  try {
    await page.goto('http://127.0.0.1:3100/customization');
    await expect(page.getByTestId('single-shrink').locator(`.${textFieldClasses.inputLabel}`)).toHaveCSS(
      'font-size',
      '11px',
    );
    await expect(page.getByTestId('token-field').locator(`.${textFieldClasses.inputLabel}`)).toHaveCSS(
      'font-size',
      '18px',
    );
    await page.goto('http://127.0.0.1:3100/split-buttons');
    await expect(page.getByTestId('server-split').getByRole('button', { name: 'More save options' })).toHaveClass(
      /md3e-Menu-trigger/,
    );
  } finally {
    await context.close();
  }
});
