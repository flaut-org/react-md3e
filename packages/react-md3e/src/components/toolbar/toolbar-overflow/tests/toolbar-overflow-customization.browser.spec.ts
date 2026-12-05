import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Toolbar, ToolbarOverflow } from '@flaut-travel/react-md3e/toolbar';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { readCss } from '../../../../../tests/browser/css-assets';
import { iconButtonTokens } from '../../../icon-button/icon-button.tokens';
import { toolbarOverflowClasses as classes } from '../toolbar-overflow.classes';
import { toolbarOverflowTokens as tokens } from '../toolbar-overflow.tokens';

const libraryCss = readCss(new URL('../../../../../dist/toolbar.css', import.meta.url));
const themeCss = readCss(new URL('../../../../../dist/theme.css', import.meta.url));
const modes = ['defaults', 'ancestor', 'root', 'ordinary'] as const;
const orientations = ['horizontal', 'vertical'] as const;
const actions = [
  {
    id: 'save',
    overflow: 'never' as const,
    control: createElement('button', { type: 'button', style: { width: 80, height: 48 } }, 'Save'),
    menuItem: createElement('span', { role: 'menuitem' }, 'Save'),
  },
  {
    id: 'share',
    overflow: 'always' as const,
    control: createElement('button', { type: 'button', style: { width: 80, height: 48 } }, 'Share'),
    menuItem: createElement('span', { role: 'menuitem' }, 'Share'),
  },
];
const markup = renderToStaticMarkup(
  createElement(
    ThemeProvider,
    { colorScheme: 'light' },
    ...orientations.flatMap((orientation) =>
      modes.map((mode) =>
        createElement(
          'section',
          { key: `${orientation}-${mode}`, className: mode === 'defaults' ? undefined : 'token-ancestor' },
          createElement(
            Toolbar,
            {
              variant: 'floating',
              orientation,
              slotProps: { root: { 'aria-label': `${orientation}-${mode} commands` } },
            },
            createElement(ToolbarOverflow, {
              actions,
              label: `${orientation}-${mode} more`,
              slots: { root: 'section', action: 'article', triggerContainer: 'aside' },
              slotProps: {
                root: {
                  'data-testid': `${orientation}-${mode}`,
                  'className': mode === 'ordinary' ? 'consumer-overflow' : undefined,
                  ...(mode === 'root'
                    ? { style: { [tokens.itemSpacing]: '13px', [tokens.verticalActionMinBlockSize]: '62px' } }
                    : {}),
                },
                action: { className: mode === 'ordinary' ? 'consumer-action' : undefined },
              },
            }),
          ),
        ),
      ),
    ),
  ),
);

test('TO-CSS-01/02/03 own layout and delegated trigger tokens survive native replacements and both CSS orders', async ({
  page,
}) => {
  const application = `<style>
    .token-ancestor {
      ${tokens.itemSpacing}: 9px;
      ${tokens.verticalActionMinBlockSize}: 58px;
      ${iconButtonTokens.iconColor}: rgb(43, 63, 83);
    }
    .consumer-overflow { gap: 17px; }
    .consumer-action { min-block-size: 67px; }
  </style>`;
  const library = `<style>@layer reset, md3e, app;${themeCss}${libraryCss}</style>`;

  for (const order of ['before', 'after']) {
    await page.setContent(`${order === 'before' ? application + library : library + application}${markup}`);

    for (const orientation of orientations) {
      for (const mode of modes) {
        const root = page.getByTestId(`${orientation}-${mode}`);
        const visible = root.locator(`:scope > .${classes.action}:not(.${classes.overflowed})`);
        const hidden = root.locator(`:scope > .${classes.action}.${classes.overflowed}`);
        const trigger = root.getByRole('button', { name: `${orientation}-${mode} more`, exact: true });

        await expect(root).toHaveClass(new RegExp(classes.root));
        await expect(root).toHaveClass(new RegExp(classes[orientation]));
        await expect(root).toHaveCSS('gap', { defaults: '4px', ancestor: '9px', root: '13px', ordinary: '17px' }[mode]);
        await expect(root).toHaveCSS('flex-direction', orientation === 'vertical' ? 'column' : 'row');
        await expect(root.locator(':scope > *')).toHaveCount(3);
        await expect(hidden).toHaveAttribute('inert', '');
        await expect(hidden).toHaveAttribute('aria-hidden', 'true');
        await expect(hidden).toHaveCSS('visibility', 'hidden');
        await expect(hidden).toHaveCSS('position', 'absolute');
        await expect(visible).not.toHaveAttribute('aria-hidden');
        await expect(trigger).toHaveClass(new RegExp(classes.trigger));
        await expect(trigger).toHaveClass(/md3e-IconButton-root/);
        await expect(trigger).toHaveClass(/md3e-Menu-trigger/);
        await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');

        if (orientation === 'vertical') {
          await expect(visible).toHaveCSS(
            'min-block-size',
            { defaults: '48px', ancestor: '58px', root: '62px', ordinary: '67px' }[mode],
          );
        }

        if (mode !== 'defaults') {
          await expect(trigger).toHaveCSS('color', 'rgb(43, 63, 83)');
        }
      }
    }
  }
});
