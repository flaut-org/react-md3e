import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { Avatar, avatarClasses } from '@flaut-travel/react-md3e/avatar';
import { List, ListItem } from '@flaut-travel/react-md3e/list';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { readCss } from '../../../../tests/browser/css-assets';

test('[AV-077] enlarged initials fit standalone and ListItem avatars on one line', async ({ page }) => {
  const font = readFileSync(new URL(import.meta.resolve('@fontsource/roboto/files/roboto-latin-500-normal.woff2')));
  const css = readCss(new URL('../../../../dist/list.css', import.meta.url));
  const avatars = (['small', 'medium', 'large'] as const).flatMap((size) =>
    ['AB', createElement('span', null, 'AB')].map((initials) => createElement(Avatar, { size }, initials)),
  );
  const rows = avatars.map((leading) =>
    createElement(ListItem, { primary: 'Alex Brown', leadingKind: 'avatar', leading }),
  );
  const html = renderToStaticMarkup(createElement('main', null, ...avatars, createElement(List, null, ...rows)));

  await page.setContent(`<!doctype html><style>
    @font-face { font-family: Roboto; font-weight: 500; src: url(data:font/woff2;base64,${font.toString('base64')}); }
    ${css}
  </style>${html}`);
  await page.evaluate(() => document.fonts.ready);

  for (const [root, wrapper] of [
    [100, 100],
    [100, 200],
    [200, 100],
  ] as const) {
    await page.evaluate(
      ([rootSize, wrapperSize]) => {
        document.documentElement.style.fontSize = `${rootSize}%`;
        document.body.style.fontSize = `${wrapperSize}%`;
      },
      [root, wrapper],
    );
    await expect(page.locator('html')).toHaveCSS('font-size', root === 200 ? '32px' : '16px');

    const metrics = await page.locator(`.${avatarClasses.root}`).evaluateAll((elements) =>
      elements.map((element) => {
        const mask = element.getBoundingClientRect();
        const range = document.createRange();
        const content = element.firstElementChild ?? element;

        range.selectNodeContents(content);

        const text = range.getBoundingClientRect();

        return {
          lines: range.getClientRects().length,
          font: getComputedStyle(content).fontSize,
          width: mask.width,
          height: mask.height,
          textWidth: text.width,
          inset: Math.min(
            text.left - mask.left,
            mask.right - text.right,
            text.top - mask.top,
            mask.bottom - text.bottom,
          ),
        };
      }),
    );

    const diameters = [32, 32, 40, 40, 56, 56];

    expect(metrics.map((metric) => metric.width)).toEqual([...diameters, ...diameters]);

    for (const metric of metrics) {
      expect(metric.lines).toBe(1);
      expect(metric.font).toBe(`${root === 200 ? metric.width / 2 : 16}px`);
      expect(metric.height).toBe(metric.width);
      expect(metric.textWidth).toBeGreaterThan(0);
      expect(metric.inset).toBeGreaterThanOrEqual(-0.5);
    }
  }
});

test('avatar sizes, shapes, accessible initials and real img markup render before JavaScript and in streams', async ({
  browser,
  page,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });

  try {
    const server = await context.newPage();

    await server.goto('http://127.0.0.1:3100/selection-controls');
    await expect(server.getByRole('img', { name: 'Alex Morgan' })).toHaveText('AM');
    await expect(server.getByTestId('initial-avatar')).toHaveCSS('width', '40px');
    await expect(server.getByTestId('small-avatar')).toHaveCSS('width', '32px');
    await expect(server.getByTestId('small-avatar')).toHaveCSS('border-radius', '12px');
    await expect(server.getByTestId('large-avatar')).toHaveCSS('width', '56px');
    await expect(server.getByTestId('large-avatar')).toHaveCSS('border-radius', '0px');
    await expect(server.getByTestId('server-image-avatar').locator('img')).toHaveAttribute('src', '/avatar.svg');
    await expect(server.getByTestId('server-image-avatar')).toContainText('TR');
  } finally {
    await context.close();
  }

  await page.goto('/streaming');
  await expect(page.getByRole('img', { name: 'Streamed avatar' })).toHaveCSS('width', '40px');
});
test('image failure shows fallback; source changes recover and fail again with native callbacks and lazy loading', async ({
  page,
}) => {
  await page.goto('/selection-controls');

  const avatar = page.getByTestId('changing-avatar');

  await avatar.scrollIntoViewIfNeeded();
  await expect(avatar).toHaveAccessibleName('Sam Rivers');
  await expect(avatar.locator('img')).toHaveAttribute('loading', 'lazy');
  await expect(avatar.locator('img')).toHaveAttribute('data-error', '');
  await expect(avatar).toContainText('SR');
  await expect(avatar.locator('img')).toHaveCSS('visibility', 'hidden');
  await page.getByRole('button', { name: 'Load avatar image' }).click();
  await expect(page.getByTestId('avatar-event')).toHaveText('loaded');
  await expect(avatar.locator('img')).toHaveCSS('visibility', 'visible');
  await expect(avatar).toHaveText('');
  await page.getByRole('button', { name: 'Break avatar image' }).click();
  await expect(page.getByTestId('avatar-event')).toHaveText('error');
  await expect(avatar).toHaveText('SR');
  await expect(avatar.locator('img')).toHaveCSS('visibility', 'hidden');
  await expect(page.getByTestId('automatic-initial-avatar')).toHaveText('Z');
  await expect(page.getByTestId('decorative-avatar')).toHaveAttribute('aria-hidden', 'true');
});
test('image loading keeps a stable box and fallback without style insertion', async ({ page }) => {
  let release: () => void = () => {};
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route('**/avatar.svg', async (route) => {
    await pending;
    await route.continue();
  });
  await page.goto('/selection-controls', { waitUntil: 'domcontentloaded' });

  const avatar = page.getByTestId('server-image-avatar');
  const styles = await page.locator('style').count();

  try {
    await expect(avatar).toHaveText('TR');
    await expect(avatar).toHaveCSS('height', '40px');
    release();
    await expect(avatar.locator('img')).toHaveCSS('visibility', 'visible');
    await expect(avatar).toHaveText('');
    await expect(avatar).toHaveCSS('height', '40px');
    expect(await page.locator('style').count()).toBe(styles);
  } finally {
    release();
  }
});
test('avatar themes, Storybook image/list composition and forced colors retain accessible output', async ({ page }) => {
  // Playwright owns this axe scan; keep Storybook's automatic scan from using the same axe instance.
  await page.goto(
    'http://127.0.0.1:6106/iframe.html?id=components-avatar--playground&viewMode=story&globals=brand:forest;colorScheme:dark;a11y.manual:!true',
  );

  const avatar = page.getByRole('img', { name: 'Alex Morgan' });
  const color = createTheme({ sourceColor: '#386a20', keyColors: { secondary: '#5d6355', tertiary: '#386568' } })
    .schemes.dark.primaryContainer;

  await expect(avatar).toHaveCSS(
    'background-color',
    `rgb(${color
      .slice(1)
      .match(/../g)!
      .map((part) => parseInt(part, 16))
      .join(', ')})`,
  );
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(avatar).toHaveCSS('border-top-width', '1px');

  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

  expect(result.violations).toEqual([]);
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-avatar--image&viewMode=story');
  await expect(page.getByRole('img', { name: 'Alex Morgan' }).locator('img')).toHaveCSS('visibility', 'visible');
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-avatar--in-list&viewMode=story');
  await expect(page.getByRole('listitem').locator('[data-md3-avatar]')).toHaveCSS('width', '40px');
});
