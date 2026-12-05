import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { build } from 'vite';
import { searchClasses } from '../search.classes';
import { searchTokens } from '../search.tokens';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const fixture = fileURLToPath(new URL('./search-slots.fixture.tsx', import.meta.url));
let script = '';
let css = '';

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    plugins: [
      {
        name: 'search-slot-existing-extracted-styles',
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
      lib: { entry: fixture, formats: ['iife'], name: 'SearchSlotsFixture' },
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

test('Search slots retain native fields, paper associations, shared form value and ref cleanup', async ({ page }) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));

  const input = page.getByTestId('search-slot-input');
  const bar = page.getByTestId('search-slot-bar');

  await expect(input).toHaveAttribute('role', 'searchbox');
  await expect(input).toHaveAttribute('type', 'text');
  await expect(input).toHaveAttribute('title', 'Slot input title');
  await expect(input).toHaveClass(/legacy-input-class/);
  await expect(input).toHaveClass(/slot-input-class/);
  await expect(input).not.toHaveAttribute('aria-expanded');

  for (const [key, id] of [
    ['root', 'root'],
    ['anchor', 'anchor'],
    ['bar', 'bar'],
    ['input', 'input'],
    ['leading', 'leading'],
    ['trailing', 'trailing'],
    ['clearButton', 'clear'],
  ] as const) {
    await expect(page.getByTestId(`search-slot-${id}`)).toContainClass(searchClasses[key]);
  }

  expect((await bar.boundingBox())?.height).toBe(56);
  await input.focus();

  const paper = page.getByRole('dialog', { name: 'Slotted destinations', exact: true });
  const viewInput = page.getByTestId('search-slot-view-input');

  await expect(paper).toBeVisible();
  await expect(viewInput).toBeFocused();
  await expect(viewInput).toHaveAttribute('id', 'search-slot-paper-query');
  await expect(viewInput).toHaveAttribute('data-custom-search-input', '');
  await expect(paper).toHaveAttribute('id', 'search-slot-paper');
  await expect(input).toHaveAttribute('aria-haspopup', 'dialog');
  await expect(input).toHaveAttribute('aria-controls', 'search-slot-paper');
  await expect(paper).toHaveAttribute('aria-modal', 'true');
  await expect(paper).toHaveAttribute('data-layout', 'docked');
  await expect(paper).toHaveAttribute('data-md3-search-view', '');
  await expect(paper).toHaveAttribute('title', 'Slot paper title');
  await expect(paper).toHaveClass(/legacy-paper-class/);
  await expect(paper).toHaveClass(/slot-paper-class/);
  await expect(paper).toHaveCSS('outline-offset', '4px');
  await expect(page.getByTestId('search-slot-content')).toHaveAttribute('role', 'region');
  await expect(page.getByTestId('search-slot-back')).toHaveAttribute('data-md3-button', '');
  await expect(page.getByTestId('search-slot-back')).toHaveAttribute('data-md3-search-back', '');

  for (const [key, id] of [
    ['portal', 'portal'],
    ['backdrop', 'backdrop'],
    ['paper', 'paper'],
    ['header', 'header'],
    ['viewBar', 'view-bar'],
    ['viewInput', 'view-input'],
    ['viewLeading', 'view-leading'],
    ['viewTrailing', 'view-trailing'],
    ['viewClearButton', 'view-clear'],
    ['backButton', 'back'],
    ['viewActions', 'view-actions'],
    ['results', 'results'],
    ['resultsContent', 'content'],
    ['status', 'status'],
  ] as const) {
    await expect(page.getByTestId(`search-slot-${id}`)).toContainClass(searchClasses[key]);
  }

  await expect(paper).toContainClass(searchClasses.layoutDocked);
  await expect(page.getByTestId('search-slot-anchor')).toContainClass(searchClasses.expanded);
  await expect(paper.locator(`.${searchClasses.backIcon}`)).toHaveCount(1);

  expect(
    await page.evaluate(() => {
      const { nodes } = window.searchSlotEvidence;

      return {
        sameInput: nodes.input === nodes.legacyInput,
        sameViewInput: nodes.viewInput === nodes.legacyViewInput,
        samePaper: nodes.paper === nodes.legacyPaper,
        allAttached: Object.values(nodes).every((node) => node?.isConnected),
        header: nodes.paper?.querySelector('[data-md3-search-header]')?.parentElement === nodes.paper,
        results: nodes.paper?.querySelector('[data-md3-search-results]')?.parentElement === nodes.paper,
      };
    }),
  ).toEqual({ sameInput: true, sameViewInput: true, samePaper: true, allAttached: true, header: true, results: true });

  await viewInput.fill('Rome');
  await expect(input).toHaveValue('Rome');
  await expect(page.locator('input[name="destination"]')).toHaveValue('Rome');
  await expect(page.locator('input[name="incorrect-query"]')).toHaveCount(0);
  await expect(page.getByTestId('search-slot-root')).toHaveAttribute('data-owner-query', 'Rome');
  await expect(page.getByTestId('search-slot-status')).toHaveText('Two destinations');
  await viewInput.press('Enter');
  await expect(page.getByTestId('search-slot-content')).toBeFocused();
  expect(
    await page.evaluate(() => window.searchSlotEvidence.events.filter((event) => event === 'submit')),
  ).toHaveLength(1);
  await paper.screenshot({ path: test.info().outputPath('search-custom-slots.png') });

  for (const part of ['root', 'anchor', 'bar', 'portal', 'backdrop', 'paper', 'header', 'results', 'content']) {
    const element = page.getByTestId(`search-slot-${part}`);

    await expect(element).not.toHaveAttribute('slots');
    await expect(element).not.toHaveAttribute('slotProps');
    await expect(element).not.toHaveAttribute('ownerState');
  }

  await page.keyboard.press('Escape');
  await expect(paper).toHaveCount(0);
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('Rome');
  expect(
    await page.evaluate(() =>
      ['viewInput', 'legacyViewInput', 'paper', 'legacyPaper', 'portal', 'results'].map(
        (name) => window.searchSlotEvidence.nodes[name],
      ),
    ),
  ).toEqual([null, null, null, null, null, null]);
  expect(errors).toEqual([]);
});

test('Search slot handlers compose first, retain result navigation and support canceled dismissal and clearing', async ({
  page,
}) => {
  await page.getByTestId('search-slot-input').focus();

  const paper = page.getByRole('dialog', { name: 'Slotted destinations', exact: true });
  const query = page.getByTestId('search-slot-view-input');

  await expect(query).toBeFocused();
  await page.evaluate(() => {
    window.searchSlotEvidence.events.length = 0;
    window.searchSlotEvidence.cancelKeys = true;
  });
  await query.press('ArrowDown');
  await expect(query).toBeFocused();
  expect(await page.evaluate(() => window.searchSlotEvidence.events.slice(0, 2))).toEqual([
    'view-slot-key',
    'legacy-input-key',
  ]);
  await page.evaluate(() => {
    window.searchSlotEvidence.cancelKeys = false;
  });
  await query.press('ArrowDown');
  await expect(paper.getByRole('button', { name: 'Paris result', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(query).toBeFocused();
  await page.getByTestId('search-slot-view-clear').click();
  await expect(query).toHaveValue('');
  await expect(query).toBeFocused();
  await expect(page.locator('input[name="destination"]')).toHaveValue('');
  await page.evaluate(() => {
    window.searchSlotEvidence.vetoClose = true;
  });
  await page.keyboard.press('Escape');
  await expect(paper).toHaveAttribute('data-owner-open', 'true');
  await page.evaluate(() => {
    window.searchSlotEvidence.vetoClose = false;
  });
  await page.getByTestId('search-slot-back').press('Enter');
  await expect(paper).toHaveCount(0);
  await expect(page.getByTestId('search-slot-input')).toBeFocused();
});

test('Search loading, empty and status slots preserve live semantics in compact RTL layout', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 720 });
  await page.getByTestId('loading-search-input').focus();

  const paper = page.getByRole('dialog', { name: 'Loading destinations', exact: true });

  await expect(paper).toBeVisible();
  await expect(paper).toHaveAttribute('dir', 'rtl');
  await expect(page.getByTestId('search-slot-loading')).toHaveAttribute('role', 'progressbar');
  await expect(page.getByTestId('search-slot-loading')).toHaveAttribute('aria-label', 'Finding places…');
  await expect(page.getByTestId('search-slot-loading-status')).toHaveAttribute('role', 'status');
  await expect(page.getByTestId('search-slot-loading-status')).toHaveAttribute('aria-live', 'polite');
  await expect(page.getByTestId('search-slot-empty')).toHaveText('Finding places…');
  await expect(paper).toContainClass(searchClasses.layoutAuto);
  await expect(page.getByTestId('search-slot-loading')).toContainClass(searchClasses.loadingIndicator);
  await expect(page.getByTestId('search-slot-empty')).toContainClass(searchClasses.empty);
  await expect(page.getByTestId('search-slot-loading-status')).toContainClass(searchClasses.status);
  await paper.screenshot({ path: test.info().outputPath('search-compact-rtl-loading.png') });
  await page.keyboard.press('Escape');
  await expect(paper).toBeHidden();
  await expect(page.getByTestId('loading-search-input')).toBeFocused();
});

test('Search component tokens respect physical portal inheritance and ordinary slot classes override library CSS', async ({
  page,
}) => {
  const root = page.getByTestId('search-slot-root');
  const input = page.getByTestId('search-slot-input');

  await root.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerWidth, '500px');
    node.style.setProperty(tokens.anchorMargin, '16px');
    node.style.setProperty(tokens.resultsPadding, '23px');
  }, searchTokens);
  await expect(root).toHaveCSS('width', '500px');
  await expect(page.getByTestId('search-slot-bar')).toHaveCSS('width', '468px');
  await input.focus();

  const results = page.getByTestId('search-slot-results');

  await expect(results).toHaveCSS('padding', '4px');
  await page.getByTestId('search-slot-portal').evaluate((node, tokens) => {
    node.style.setProperty(tokens.resultsPadding, '9px');
    node.style.setProperty(tokens.resultsShape, '18px');
    node.style.setProperty(tokens.zIndex, '1600');
  }, searchTokens);
  await expect(results).toHaveCSS('padding', '9px');
  await expect(results).toHaveCSS('border-radius', '18px');
  await expect(page.getByTestId('search-slot-portal')).toHaveCSS('z-index', '1600');
  await page.addStyleTag({ content: '.search-results-override { border-radius: 7px; padding: 11px; }' });
  await results.evaluate((node) => node.classList.add('search-results-override'));
  await expect(results).toHaveCSS('border-radius', '7px');
  await expect(results).toHaveCSS('padding', '11px');
});
