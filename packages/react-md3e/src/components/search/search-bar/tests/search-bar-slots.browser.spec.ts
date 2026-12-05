import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { searchBarClasses } from '../search-bar.classes';
import { searchBarTokens } from '../search-bar.tokens';

const sourceDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./search-bar-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'search-bar-slot-existing-extracted-styles',
        enforce: 'pre',
        resolveId(source, importer) {
          if (importer?.startsWith(sourceDirectory) && source.endsWith('.styles')) {
            const path = resolve(dirname(importer), `${source}.js`);

            return resolve(packageDirectory, 'dist', relative(sourceDirectory, path));
          }

          return undefined;
        },
      },
    ],
    build: {
      write: false,
      emptyOutDir: false,
      minify: false,
      lib: { entry: fixture, formats: ['iife'], name: 'SearchBarSlotsFixture' },
    },
  });
  const outputs = (Array.isArray(bundle) ? bundle : [bundle]).flatMap((entry) =>
    'output' in entry ? entry.output : [],
  );

  for (const output of outputs) {
    if (output.type === 'chunk' && output.isEntry) {
      script = output.code;
    }

    if (output.type === 'asset' && output.fileName.endsWith('.css')) {
      css += String(output.source);
    }
  }

  expect(script).not.toBe('');
  expect(css).not.toBe('');
});

test.beforeEach(async ({ page }) => {
  await page.setContent('<!doctype html><html><body style="margin:0"><div id="root"></div></body></html>');
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
});

test('SearchBar slots preserve native input ownership, DOM targets, callbacks and React19 refs', async ({ page }) => {
  const bar = page.getByTestId('standalone-bar');
  const input = page.getByTestId('standalone-query');
  const clear = page.getByTestId('standalone-clear');

  await expect(input).toHaveValue('Paris');
  await expect(input).toHaveAttribute('id', 'slot-query');
  await expect(input).toHaveAttribute('role', 'searchbox');
  await expect(input).toHaveAttribute('type', 'text');
  await expect(input).toHaveAttribute('name', 'destination');
  await expect(input).toHaveAttribute('form', 'standalone-slot-form');
  await expect(input).toHaveAttribute('placeholder', 'Choose a destination');
  await expect(input).toHaveAttribute('aria-describedby', 'search-bar-help');
  await expect(input).toHaveAttribute('data-custom-searchbar-input', '');
  await expect(input).toHaveAttribute('title', 'Slot query title');
  await expect(input).toHaveClass(/legacy-query-class/);
  await expect(input).toHaveClass(/slot-query-class/);
  await expect(input).toHaveCSS('text-align', 'start');
  await expect(input).toHaveCSS('letter-spacing', '0.5px');
  await expect(input).toBeEditable();
  await expect(clear).toHaveAttribute('type', 'button');
  await expect(clear).toHaveAttribute('data-md3-button', '');
  await expect(clear).toHaveAccessibleName('Clear destinations');
  await expect(bar).toHaveClass(/slot-bar-class/);
  await expect(bar).toHaveAttribute('data-md3-surface', '');
  await expect(bar).toHaveAttribute('data-owner-disabled', 'false');

  for (const [part, key] of [
    [bar, 'root'],
    [input, 'input'],
    [clear, 'clearButton'],
    [page.getByTestId('standalone-leading'), 'leading'],
    [page.getByTestId('standalone-trailing'), 'trailing'],
  ] as const) {
    await expect(part).toHaveClass(new RegExp(searchBarClasses[key]));
  }

  expect((await bar.boundingBox())?.height).toBe(56);
  expect(
    await bar.evaluate((node) => {
      const bounds = node.getBoundingClientRect();
      const children = [...node.children].map((child) => child.getBoundingClientRect());

      return {
        display: getComputedStyle(node).display,
        childrenInside: children.every(
          (child) =>
            child.left >= bounds.left - 0.5 &&
            child.right <= bounds.right + 0.5 &&
            child.top >= bounds.top - 0.5 &&
            child.bottom <= bounds.bottom + 0.5,
        ),
        childrenSeparated: children.slice(1).every((child, index) => child.left >= (children[index]?.right ?? 0) - 0.5),
      };
    }),
  ).toEqual({ display: 'flex', childrenInside: true, childrenSeparated: true });
  expect(
    await page.evaluate(() => {
      const { nodes } = window.searchBarSlotEvidence;

      return {
        sameInput: nodes.input === nodes.legacyInput,
        nativeInput: nodes.input instanceof HTMLInputElement,
        directInput: nodes.input?.parentElement === nodes.root,
        directClear: nodes.clear?.parentElement === nodes.root,
        allConnected: Object.values(nodes).every((node) => node?.isConnected),
      };
    }),
  ).toEqual({ sameInput: true, nativeInput: true, directInput: true, directClear: true, allConnected: true });
  await input.fill('Rome');
  await expect(bar).toHaveAttribute('data-query', 'Rome');
  await expect(clear).toHaveAttribute('data-query', 'Rome');
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events.slice(-2))).toEqual([
    'slot-change',
    'change:input:Rome',
  ]);
  expect(
    await page.evaluate(() => {
      const form = document.getElementById('standalone-slot-form');

      return form instanceof HTMLFormElement ? [...new FormData(form)] : null;
    }),
  ).toEqual([['destination', 'Rome']]);
  await input.press('Enter');
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events.slice(-4))).toEqual([
    'slot-key',
    'legacy-key',
    'search:Rome',
    'submit',
  ]);
  await expect(input).toBeFocused();
  await page.getByRole('button', { name: 'Reset query', exact: true }).click();
  await expect(input).toHaveValue('Paris');
  await bar.screenshot({ path: test.info().outputPath('search-bar-custom-slots.png') });

  for (const part of [
    bar,
    input,
    clear,
    page.getByTestId('standalone-leading'),
    page.getByTestId('standalone-trailing'),
  ]) {
    await expect(part).not.toHaveAttribute('slots');
    await expect(part).not.toHaveAttribute('slotProps');
    await expect(part).not.toHaveAttribute('ownerState');
  }

  await page.getByRole('button', { name: 'Toggle standalone', exact: true }).click();
  expect(
    await page.evaluate(() =>
      ['root', 'input', 'legacyInput', 'clear'].map((name) => window.searchBarSlotEvidence.nodes[name]),
    ),
  ).toEqual([null, null, null, null]);
});

test('SearchBar native handlers can cancel optional focus, Enter and clear while IME stays unsubmitted', async ({
  page,
}) => {
  const input = page.getByTestId('standalone-query');
  const clear = page.getByTestId('standalone-clear');

  await page.getByRole('button', { name: 'Toggle standalone', exact: true }).focus();
  await page.evaluate(() => {
    window.searchBarSlotEvidence.cancelRoot = true;
  });
  await page.getByTestId('standalone-leading').click();
  await expect(input).not.toBeFocused();
  await page.evaluate(() => {
    window.searchBarSlotEvidence.cancelRoot = false;
  });
  await page.getByTestId('standalone-leading').click();
  await expect(input).toBeFocused();
  await page.evaluate(() => {
    window.searchBarSlotEvidence.canceled = true;
    window.searchBarSlotEvidence.cancelEnter = true;
    window.searchBarSlotEvidence.events.length = 0;
  });
  await clear.click();
  await expect(input).toHaveValue('Paris');
  await input.press('Enter');
  expect(
    await page.evaluate(() => window.searchBarSlotEvidence.events.some((event) => event.startsWith('search:'))),
  ).toBe(false);
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events.includes('submit'))).toBe(false);
  await page.evaluate(() => {
    window.searchBarSlotEvidence.cancelEnter = false;
    window.searchBarSlotEvidence.canceled = false;
    window.searchBarSlotEvidence.vetoSearch = true;
  });
  await input.press('Enter');
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events.includes('submit'))).toBe(false);
  await page.evaluate(() => {
    window.searchBarSlotEvidence.vetoSearch = false;
    window.searchBarSlotEvidence.events.length = 0;
  });
  await input.evaluate((node) =>
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, isComposing: true, bubbles: true })),
  );
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events)).toEqual(['slot-key', 'legacy-key']);
  await clear.click();
  await expect(input).toHaveValue('');
  await expect(input).toBeFocused();
  await expect(clear).toHaveCount(0);
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events)).toContain('change:clear:');
});

test('SearchBar controlled values, unavailable states and narrow RTL layout remain usable', async ({ page }) => {
  const controlled = page.getByTestId('controlled-query');

  await controlled.fill('Changed');
  await expect(controlled).toHaveValue('Fixed');
  expect(await page.evaluate(() => window.searchBarSlotEvidence.events)).toContain('controlled:Changed');
  await expect(page.getByRole('searchbox', { name: 'Read-only query', exact: true })).toHaveAttribute('readonly', '');
  await expect(
    page.getByRole('searchbox', { name: 'Read-only query', exact: true }).locator('..').getByRole('button'),
  ).toHaveCount(0);
  await expect(page.getByRole('searchbox', { name: 'Disabled query', exact: true })).toBeDisabled();
  await expect(page.getByRole('searchbox', { name: 'Disabled query', exact: true }).locator('..')).toHaveClass(
    new RegExp(searchBarClasses.disabled),
  );
  await expect(
    page.getByRole('searchbox', { name: 'Disabled query', exact: true }).locator('..').getByRole('button'),
  ).toBeDisabled();
  await expect(
    page.getByRole('searchbox', { name: 'No clear query', exact: true }).locator('..').getByRole('button'),
  ).toHaveCount(0);

  const narrow = page.getByTestId('narrow-bar');
  const geometry = await narrow.evaluate((node) => {
    const bar = node.getBoundingClientRect();
    const container = node.parentElement?.getBoundingClientRect();
    const children = [...node.children].map((child) => child.getBoundingClientRect());

    return {
      height: bar.height,
      width: bar.width,
      fitsParent: !!container && bar.left >= container.left - 0.5 && bar.right <= container.right + 0.5,
      childrenInside: children.every((child) => child.left >= bar.left - 0.5 && child.right <= bar.right + 0.5),
      childrenSeparated: children.slice(1).every((child, index) => child.right <= (children[index]?.left ?? 0) + 0.5),
      direction: getComputedStyle(node).direction,
    };
  });

  expect(geometry).toEqual({
    height: 56,
    width: 280,
    fitsParent: true,
    childrenInside: true,
    childrenSeparated: true,
    direction: 'rtl',
  });
  await narrow.screenshot({ path: test.info().outputPath('search-bar-narrow-rtl.png') });
  await page.getByTestId('narrow-clear').click();
  await expect(page.getByTestId('narrow-query')).toHaveValue('');
  await expect(page.getByTestId('narrow-query')).toBeFocused();
});

test('SB-CSS-01/03: default native surface and input keep documented geometry and typography', async ({ page }) => {
  const bar = page.getByTestId('token-bar');

  await expect(bar).toHaveCSS('width', '360px');
  await expect(bar).toHaveCSS('height', '56px');
  await expect(bar).toHaveCSS('box-sizing', 'border-box');
  await expect(bar).toHaveCSS('gap', '4px');
  await expect(page.getByTestId('token-input')).toHaveCSS('font-size', '16px');
  await expect(page.getByRole('searchbox', { name: 'Disabled query', exact: true }).locator('..')).toHaveCSS(
    'opacity',
    '0.38',
  );
});

test('SB-CSS-04/05: ancestor/root/nested tokens reach actual geometry, typography and CSS states', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addStyleTag({
    content: `[data-testid='customization-scope'] {
      ${searchBarTokens.containerHeight}: 64px;
      ${searchBarTokens.containerWidth}: 400px;
      ${searchBarTokens.containerShape}: 20px;
      ${searchBarTokens.containerColor}: rgb(220, 230, 240);
      ${searchBarTokens.hoverContainerColor}: rgb(200, 210, 220);
      ${searchBarTokens.contentColor}: rgb(20, 30, 40);
      ${searchBarTokens.fontSize}: 19px;
      ${searchBarTokens.lineHeight}: 28px;
      ${searchBarTokens.fontWeight}: 500;
      ${searchBarTokens.letterSpacing}: 1px;
      ${searchBarTokens.focusWidth}: 4px;
      ${searchBarTokens.focusColor}: rgb(80, 90, 100);
      ${searchBarTokens.leadingWidth}: 52px;
      ${searchBarTokens.iconSize}: 28px;
      ${searchBarTokens.placeholderColor}: rgb(90, 100, 110);
    }
    [data-testid='nested-customization-scope'] {
      ${searchBarTokens.containerHeight}: 60px;
      ${searchBarTokens.fontSize}: 17px;
      ${searchBarTokens.inputEdgePaddingInline}: 18px;
    }`,
  });

  const bar = page.getByTestId('token-bar');
  const input = page.getByTestId('token-input');
  const nested = page.getByTestId('nested-token-bar');

  await expect(bar).toHaveCSS('height', '64px');
  await expect(bar).toHaveCSS('width', '400px');
  await expect(bar).toHaveCSS('border-radius', '20px');
  await expect(bar).toHaveCSS('background-color', 'rgb(220, 230, 240)');
  await expect(bar).toHaveCSS('transition-duration', '0s');
  await expect(input).toHaveCSS('color', 'rgb(20, 30, 40)');

  for (const target of [bar, input]) {
    await expect(target).toHaveCSS('font-size', '19px');
    await expect(target).toHaveCSS('line-height', '28px');
    await expect(target).toHaveCSS('font-weight', '500');
    await expect(target).toHaveCSS('letter-spacing', '1px');
  }

  await expect(page.getByTestId('token-leading')).toHaveCSS('min-width', '52px');
  await expect(page.getByTestId('token-leading').locator('svg')).toHaveCSS('width', '28px');
  await expect(nested).toHaveCSS('height', '60px');
  await expect(page.getByTestId('nested-token-input')).toHaveCSS('font-size', '17px');
  await expect(page.getByTestId('nested-token-input')).toHaveCSS('padding-inline-start', '18px');
  expect(await input.evaluate((node) => getComputedStyle(node, '::placeholder').color)).toBe('rgb(90, 100, 110)');
  await bar.hover();
  await expect(bar).toHaveCSS('background-color', 'rgb(200, 210, 220)');
  await input.focus();
  await expect(bar).toHaveCSS('box-shadow', 'rgb(80, 90, 100) 0px 0px 0px 4px inset');
  await expect(bar).toHaveCSS('transition-duration', '0s');
  await expect(bar).toHaveCSS('background-color', 'rgb(220, 230, 240)');
  await page.getByRole('button', { name: 'Toggle standalone', exact: true }).focus();
  await bar.evaluate((node) => node.setAttribute('data-retain-focus', 'true'));
  await expect(bar).toHaveCSS('box-shadow', 'rgb(80, 90, 100) 0px 0px 0px 4px inset');
  await expect(bar).toHaveCSS('transition-duration', '0s');
  await bar.evaluate((node, token) => node.style.setProperty(token, '21px'), searchBarTokens.fontSize);
  await expect(input).toHaveCSS('font-size', '21px');
  await expect(page.getByTestId('nested-token-input')).toHaveCSS('font-size', '17px');
  await expect(bar).toHaveCSS('transition-duration', '0s');
  await bar.screenshot({ path: test.info().outputPath('search-bar-inherited-tokens.png') });
  await bar.evaluate((node) => node.removeAttribute('data-retain-focus'));
  await expect(bar).toHaveCSS('box-shadow', 'none');
  await expect(bar).toHaveCSS('transition-duration', '0s');
});

for (const order of ['before', 'after'] as const) {
  test(`SB-CSS-06: one ordinary native-slot class overrides layered CSS (${order})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate((placement) => {
      const sheet = document.createElement('style');

      sheet.textContent = `.token-bar-class { background-color: rgb(210, 220, 230); }
        .token-input-class { font-size: 20px; padding-inline: 10px; }`;

      if (placement === 'before') {
        document.head.prepend(sheet);
      } else {
        document.head.append(sheet);
      }
    }, order);

    const bar = page.getByTestId('token-bar');
    const input = page.getByTestId('token-input');

    await expect(bar).toHaveCSS('background-color', 'rgb(210, 220, 230)');
    await expect(input).toHaveCSS('font-size', '20px');
    await expect(input).toHaveCSS('padding-inline-start', '10px');
    await input.focus();
    await expect(bar).toHaveCSS('background-color', 'rgb(210, 220, 230)');
  });
}
