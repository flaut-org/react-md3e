import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider, themeProviderClasses, themeProviderTokens } from '@flaut-travel/react-md3e/theme-provider';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { readCss } from '../../../../tests/browser/css-assets';

const css = readCss(new URL('../../../../dist/theme-provider.css', import.meta.url));
const theme = createTheme();

function rgb(hex: string) {
  return `rgb(${[1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)).join(', ')})`;
}

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return createElement('article', { ...props, 'data-forwarded-root': '' });
}

test('TP-CSS-01/02/04 no-JS nested scopes retain explicit schemes and exact system-role defaults', async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const html = renderToStaticMarkup(
    createElement(
      'main',
      { dir: 'rtl', style: { maxWidth: 240 } },
      createElement(ThemeProvider, { slotProps: { root: { 'data-testid': 'default' } } }, 'Default system scope'),
      ...(['light', 'dark'] as const).map((scheme) =>
        createElement(
          ThemeProvider,
          {
            key: scheme,
            colorScheme: scheme,
            slots: { root: 'section' },
            slotProps: { root: { 'data-testid': scheme, 'aria-label': `${scheme} scope` } },
          },
          `${scheme} scope`,
          createElement(
            ThemeProvider,
            {
              colorScheme: 'system',
              slots: { root: ForwardingRoot },
              slotProps: { root: { 'data-testid': `system-in-${scheme}` } },
            },
            'System scope follows OS inside the fixed ancestor',
          ),
        ),
      ),
    ),
  );

  await page.setContent(`<style>${css}</style>${html}`);

  for (const os of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: os });

    for (const scheme of ['light', 'dark'] as const) {
      const fixed = page.getByTestId(scheme);
      const system = page.getByTestId(`system-in-${scheme}`);

      await expect(fixed).toHaveJSProperty('tagName', 'SECTION');
      await expect(fixed).toHaveClass(new RegExp(themeProviderClasses.root));
      await expect(fixed).toHaveClass(new RegExp(themeProviderClasses[scheme]));
      await expect(fixed).toHaveAttribute('aria-label', `${scheme} scope`);
      await expect(fixed).toHaveCSS('color-scheme', scheme);
      await expect(fixed).toHaveCSS('color', rgb(theme.schemes[scheme].onSurface));
      await expect(fixed).toHaveCSS('background-color', rgb(theme.schemes[scheme].surface));
      await expect(fixed).toHaveCSS('font-family', theme.typography.bodyLarge.fontFamily);
      await expect(system).toHaveJSProperty('tagName', 'ARTICLE');
      await expect(system).toHaveClass(new RegExp(themeProviderClasses.system));
      await expect(system).toHaveAttribute('data-forwarded-root', '');
      await expect(system).toHaveCSS('color-scheme', 'light dark');
      await expect(system).toHaveCSS('color', rgb(theme.schemes[os].onSurface));
      await expect(system).toHaveCSS('background-color', rgb(theme.schemes[os].surface));
    }

    await expect(page.getByTestId('default')).toHaveClass(new RegExp(themeProviderClasses.system));
    await expect(page.getByTestId('default')).toHaveCSS('color', rgb(theme.schemes[os].onSurface));
    await expect(page.getByTestId('default')).toHaveCSS('background-color', rgb(theme.schemes[os].surface));
  }

  await page.screenshot({ path: testInfo.outputPath('theme-scopes-no-js-rtl-dark.png'), fullPage: true });
  await context.close();
});

test('TP-CSS-02/04 inherited component tokens cross nested scopes while local overrides stay local', async ({
  page,
}) => {
  const html = renderToStaticMarkup(
    createElement(
      'main',
      {},
      createElement(
        'section',
        { className: 'theme-token-scope' },
        createElement(
          ThemeProvider,
          { colorScheme: 'dark', slotProps: { root: { 'data-testid': 'parent' } } },
          createElement(
            ThemeProvider,
            {
              colorScheme: 'light',
              slotProps: {
                root: { 'data-testid': 'local', 'style': { [themeProviderTokens.color]: '#445566' } },
              },
            },
            createElement(ThemeProvider, { slotProps: { root: { 'data-testid': 'local-child' } } }, 'Local child'),
          ),
          createElement(ThemeProvider, { slotProps: { root: { 'data-testid': 'sibling' } } }, 'Inherited sibling'),
        ),
      ),
      createElement(
        ThemeProvider,
        { colorScheme: 'light', slotProps: { root: { 'data-testid': 'outside' } } },
        'Outside',
      ),
    ),
  );

  await page.setContent(`<style>${css}
    .theme-token-scope {
      ${themeProviderTokens.color}: #112233;
      ${themeProviderTokens.backgroundColor}: #d0e0f0;
      ${themeProviderTokens.fontFamily}: Georgia, serif;
    }
  </style>${html}`);

  for (const id of ['parent', 'local', 'local-child', 'sibling']) {
    const scope = page.getByTestId(id);

    await expect(scope).toHaveCSS('color', id.startsWith('local') ? 'rgb(68, 85, 102)' : 'rgb(17, 34, 51)');
    await expect(scope).toHaveCSS('background-color', 'rgb(208, 224, 240)');
    await expect(scope).toHaveCSS('font-family', 'Georgia, serif');

    if (id !== 'local') {
      await expect(scope).not.toHaveAttribute('style');
    }
  }

  const outside = page.getByTestId('outside');

  await expect(outside).toHaveCSS('color', rgb(theme.schemes.light.onSurface));
  await expect(outside).toHaveCSS('background-color', rgb(theme.schemes.light.surface));
  await expect(outside).toHaveCSS('font-family', theme.typography.bodyLarge.fontFamily);
});

for (const order of ['before', 'after'] as const) {
  test(`TP-CSS-03 ordinary root class overrides every scope declaration ${order} emitted library CSS`, async ({
    page,
  }) => {
    const html = renderToStaticMarkup(
      createElement(
        ThemeProvider,
        {
          colorScheme: 'dark',
          slots: { root: 'section' },
          slotProps: { root: { 'className': 'theme-local', 'data-testid': 'override' } },
        },
        'Application scope',
      ),
    );
    const appCss =
      '.theme-local { color: #123456; background-color: #ddeeff; font-family: Georgia, serif; color-scheme: light; }';
    const styles = order === 'before' ? [appCss, css] : [css, appCss];

    await page.setContent(`${styles.map((content) => `<style>${content}</style>`).join('')}${html}`);

    const scope = page.getByTestId('override');

    await expect(scope).toHaveClass(new RegExp(themeProviderClasses.dark));
    await expect(scope).toHaveCSS('color', 'rgb(18, 52, 86)');
    await expect(scope).toHaveCSS('background-color', 'rgb(221, 238, 255)');
    await expect(scope).toHaveCSS('font-family', 'Georgia, serif');
    await expect(scope).toHaveCSS('color-scheme', 'light');
  });
}
