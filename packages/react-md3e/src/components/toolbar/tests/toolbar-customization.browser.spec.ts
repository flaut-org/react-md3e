import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Toolbar } from '@flaut-travel/react-md3e/toolbar';
import { Button } from '@flaut-travel/react-md3e/button';
import { IconButton } from '@flaut-travel/react-md3e/icon-button';
import { Divider } from '@flaut-travel/react-md3e/divider';
import { Fab } from '@flaut-travel/react-md3e/fab';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { readCss } from '../../../../tests/browser/css-assets';
import { buttonTokens } from '../../button/button.tokens';
import { dividerTokens } from '../../divider/divider.tokens';
import { fabTokens } from '../../fab/fab.tokens';
import { iconButtonTokens } from '../../icon-button/icon-button.tokens';
import { toolbarClasses } from '../toolbar.classes';
import { toolbarTokens } from '../toolbar.tokens';
import type { ToolbarProps } from '../toolbar.types';

const libraryCss = readCss(new URL('../../../../dist/toolbar.css', import.meta.url));
const themeCss = readCss(new URL('../../../../dist/theme.css', import.meta.url));
const named = { root: { 'aria-label': 'Customization tools' } };
const presentations: ToolbarProps[] = [
  { dense: true, shape: 'rounded', slotProps: named },
  ...([0, 1, 2, 3] as const).map((elevation) => ({ variant: 'floating' as const, elevation, slotProps: named })),
  { variant: 'floating', orientation: 'vertical', color: 'vibrant', slotProps: named },
];
const markup = renderToStaticMarkup(
  createElement(
    ThemeProvider,
    { colorScheme: 'light' },
    ...['tokens', 'overrides'].map((scope) =>
      createElement(
        'section',
        { key: scope, className: `token-scope ${scope}` },
        ...presentations.map((props, index) =>
          createElement(
            Toolbar,
            {
              ...props,
              key: index,
              keyboardNavigation: false,
              slots: { controls: 'section', surface: 'section', middle: 'section' },
              slotProps: {
                root: {
                  'aria-label': `${scope}-${index}`,
                  'style': { [toolbarTokens.containerColor]: 'rgb(31, 51, 71)' },
                },
                surface: { className: 'consumer-surface' },
                middle: { className: 'consumer-middle' },
              },
            },
            createElement(Button, { variant: 'text', children: 'Save' }),
            createElement(IconButton, {
              variant: 'standard',
              slotProps: { root: { 'aria-label': 'Undo' } },
              children: '↶',
            }),
            createElement(Divider, { orientation: 'vertical', flexItem: true }),
          ),
        ),
      ),
    ),
  ),
);

test('TB-CSS-01/03/04 root and ancestor tokens survive finite states and ordinary native-slot classes win in both CSS orders', async ({
  page,
}) => {
  const customization = `<style>
    .token-scope {
      ${toolbarTokens.containerSize}: 72px;
      ${toolbarTokens.dockedContainerShape}: 19px;
      ${toolbarTokens.floatingContainerShape}: 23px;
      ${toolbarTokens.itemSpacing}: 11px;
      ${toolbarTokens.containerShadow}: rgb(1, 2, 3) 1px 2px 3px 0px;
      ${buttonTokens.labelColor}: rgb(61, 81, 101);
      ${iconButtonTokens.iconColor}: rgb(71, 91, 111);
      ${dividerTokens.color}: rgb(81, 101, 121);
    }
    .overrides .consumer-surface { background-color: rgb(12, 34, 56); border-radius: 29px; min-height: 84px; }
    .overrides .consumer-middle { gap: 17px; }
  </style>`;
  const library = `<style>@layer reset, md3e, app;${themeCss}${libraryCss}</style>`;

  for (const order of ['before', 'after']) {
    await page.setContent(`${order === 'before' ? customization + library : library + customization}${markup}`);

    for (const [index, presentation] of presentations.entries()) {
      const controls = page.getByRole('group', { name: `tokens-${index}`, exact: true });
      const surface = controls.locator(`.${toolbarClasses.surface}`);

      await expect(controls).toHaveClass(new RegExp(toolbarClasses.controls));
      await expect(surface).toHaveCSS('background-color', 'rgb(31, 51, 71)');
      await expect(surface).toHaveCSS('min-height', presentation.orientation === 'vertical' ? '0px' : '72px');
      await expect(surface).toHaveCSS('border-top-left-radius', presentation.variant === 'floating' ? '23px' : '19px');
      await expect(surface).toHaveCSS('box-shadow', 'rgb(1, 2, 3) 1px 2px 3px 0px');
      await expect(controls.locator(`.${toolbarClasses.middle}`)).toHaveCSS('gap', '11px');
      await expect(controls.getByRole('button', { name: 'Save', exact: true })).toHaveCSS('color', 'rgb(61, 81, 101)');
      await expect(controls.getByRole('button', { name: 'Undo', exact: true })).toHaveCSS('color', 'rgb(71, 91, 111)');
      await expect(controls.getByRole('separator')).toHaveCSS('background-color', 'rgb(81, 101, 121)');

      const overridden = page.getByRole('group', { name: `overrides-${index}`, exact: true });

      await expect(overridden.locator(`.${toolbarClasses.surface}`)).toHaveCSS('background-color', 'rgb(12, 34, 56)');
      await expect(overridden.locator(`.${toolbarClasses.surface}`)).toHaveCSS('border-top-left-radius', '29px');
      await expect(overridden.locator(`.${toolbarClasses.surface}`)).toHaveCSS('min-height', '84px');
      await expect(overridden.locator(`.${toolbarClasses.middle}`)).toHaveCSS('gap', '17px');
    }
  }
});

test('TB-CSS-04/05 private adjacent FAB defaults retain legacy state scopes and public FAB tokens outrank them', async ({
  page,
}) => {
  const samples = [];
  const ids = [];

  for (const size of ['small', 'regular', 'medium', 'large'] as const) {
    for (const lowered of [false, true]) {
      for (const disabled of [false, true]) {
        const id = `${size}-${lowered}-${disabled}`;
        const fab = (sample: string) =>
          createElement(Fab, {
            size,
            lowered,
            disabled,
            slotProps: { root: { 'aria-label': sample, 'data-css-sample': sample } },
            children: '+',
          });

        ids.push({ id, size, lowered, disabled });
        samples.push(fab(`standalone-${id}`));

        for (const color of ['standard', 'vibrant'] as const) {
          for (const expanded of [false, true]) {
            samples.push(
              createElement(
                Toolbar,
                {
                  variant: 'floating',
                  color,
                  keyboardNavigation: false,
                  defaultExpanded: expanded,
                  slotProps: named,
                  fab: fab(`${color}-${expanded}-${id}`),
                },
                'Secondary commands',
              ),
            );
          }
        }
      }
    }
  }

  const matrix = renderToStaticMarkup(
    createElement(
      ThemeProvider,
      { colorScheme: 'light' },
      createElement('span', {
        'data-color-reference': 'standard',
        'style': {
          backgroundColor: 'var(--md-sys-color-secondary-container)',
          color: 'var(--md-sys-color-on-secondary-container)',
        },
      }),
      createElement('span', {
        'data-color-reference': 'vibrant',
        'style': {
          backgroundColor: 'var(--md-sys-color-tertiary-container)',
          color: 'var(--md-sys-color-on-tertiary-container)',
        },
      }),
      ...samples,
    ),
  );

  await page.setContent(`<style>${themeCss}${libraryCss}</style>${matrix}`);

  const computed = await page.locator('[data-css-sample], [data-color-reference]').evaluateAll((nodes) =>
    Object.fromEntries(
      nodes.map((node) => {
        const style = getComputedStyle(node);

        return [
          node.getAttribute('data-css-sample') ?? node.getAttribute('data-color-reference'),
          {
            height: style.height,
            shape: style.borderTopLeftRadius,
            background: style.backgroundColor,
            color: style.color,
            shadow: style.boxShadow,
          },
        ];
      }),
    ),
  );

  for (const { id, size, lowered, disabled } of ids) {
    const standalone = computed[`standalone-${id}`];

    for (const color of ['standard', 'vibrant']) {
      for (const expanded of [false, true]) {
        const actual = computed[`${color}-${expanded}-${id}`];

        expect(actual.height).toBe(size === 'regular' && !expanded ? '80px' : standalone.height);
        expect(actual.shape).toBe(size === 'regular' && !expanded ? '20px' : standalone.shape);
        expect(actual.background).toBe(disabled ? standalone.background : computed[color].background);
        expect(actual.color).toBe(disabled ? standalone.color : computed[color].color);

        if (disabled || lowered) {
          expect(actual.shadow).toBe(standalone.shadow);
        } else {
          expect(actual.shadow).not.toBe('none');
          expect(actual.shadow).not.toBe(standalone.shadow);
        }
      }
    }
  }

  await page.addStyleTag({
    content: `body {
      ${fabTokens.containerSize}: 68px;
      ${fabTokens.containerShape}: 14px;
      ${fabTokens.containerColor}: rgb(43, 63, 83);
      ${fabTokens.color}: rgb(53, 73, 93);
      ${fabTokens.elevation}: none;
    }`,
  });

  for (const { id } of ids) {
    const fab = page.locator(`[data-css-sample="vibrant-false-${id}"]`);

    await expect(fab).toHaveCSS('height', '68px');
    await expect(fab).toHaveCSS('border-top-left-radius', '14px');
    await expect(fab).toHaveCSS('background-color', 'rgb(43, 63, 83)');
    await expect(fab).toHaveCSS('color', 'rgb(53, 73, 93)');
    await expect(fab).toHaveCSS('box-shadow', 'none');
  }
});
