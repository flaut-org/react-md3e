import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import wyw from '@wyw-in-js/vite';
import { build } from 'vite';

let script = '';
let css = '';
const errors: string[] = [];

test.beforeAll(async () => {
  const bundle = await build({
    configFile: false,
    logLevel: 'error',
    plugins: [wyw()],
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      write: false,
      emptyOutDir: false,
      minify: false,
      lib: {
        entry: fileURLToPath(new URL('./list-item-slots.fixture.tsx', import.meta.url)),
        formats: ['iife'],
        name: 'ListItemSlotsFixture',
      },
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
  errors.length = 0;
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setContent(
    '<!doctype html><html lang="en"><title>ListItem slots</title><body style="margin:0"><div id="root"></div></body></html>',
  );
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ content: script });
  await expect(page.getByRole('listbox', { name: 'Languages', exact: true })).toBeVisible();
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test('LI-SLOT-04/05/06 selectable replacement keeps live owner state, option semantics and roving focus', async ({
  page,
}) => {
  const list = page.getByRole('listbox', { name: 'Languages', exact: true });
  const english = list.getByRole('option', { name: 'English', exact: true });
  const french = list.getByRole('option', { name: 'Français option', exact: true });

  await expect(list.locator(':scope > li')).toHaveCount(3);
  await expect(english).toHaveAttribute('data-own-action', '');
  await expect(english).toHaveAttribute('data-selected-owner', 'false');
  await expect(french).toHaveAttribute('data-selected-owner', 'true');
  await expect(french).toHaveAttribute('aria-selected', 'true');
  await expect(french.locator('..')).toHaveAttribute('data-selected-owner', 'true');
  await expect(french.locator('[data-indicator="radio"]')).toHaveAttribute('aria-hidden', 'true');
  await page.getByRole('button', { name: 'Before selection', exact: true }).click();
  await page.keyboard.press('Tab');
  await expect(french).toBeFocused();
  await page.keyboard.press('Home');
  await expect(english).toBeFocused();
  await expect(french).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Space');
  await expect(english).toHaveAttribute('aria-selected', 'true');
  await expect(english).toHaveAttribute('data-selected-owner', 'true');
  await expect(english.locator('..')).toHaveAttribute('data-selected-owner', 'true');
  await expect(english.locator('[data-indicator="radio"]')).toHaveAttribute('data-selected', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(french).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(french).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After selection', exact: true })).toBeFocused();
  expect(
    await page.evaluate(() => window.listItemSlotEvidence.events.filter((event) => event.startsWith('select:'))),
  ).toEqual(['select:en', 'select:fr']);
});

test('LI-SLOT-01/06 legacy and slot action refs/events compose while supplementary actions stay independent', async ({
  page,
}) => {
  const row = page.locator('#action-row');
  const primary = row.getByRole('button', { name: 'Open trip primary', exact: true });

  await expect(primary).toHaveClass(/legacy-action/);
  await expect(primary).toHaveClass(/consumer-action/);
  await expect(row.locator('[data-part="action-row"] > button')).toHaveCount(1);
  expect(
    await primary.evaluate(
      (node) => node === window.listItemSlotEvidence.nodes.action && node === window.listItemSlotEvidence.nodes.legacy,
    ),
  ).toBe(true);
  expect(await row.evaluate((node) => node === window.listItemSlotEvidence.nodes.root)).toBe(true);
  await primary.click();
  expect(await page.evaluate(() => window.listItemSlotEvidence.events)).toEqual([
    'slot-action',
    'legacy-action',
    'root-bubble',
  ]);
  await row.getByRole('button', { name: 'Save', exact: true }).click();
  expect(await page.evaluate(() => window.listItemSlotEvidence.events)).toEqual([
    'slot-action',
    'legacy-action',
    'root-bubble',
    'trailing',
    'root-bubble',
  ]);
  await row.getByRole('button', { name: 'Keep', exact: true }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(primary).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(row.getByRole('button', { name: 'Save', exact: true })).toBeFocused();
  await expect(page.getByRole('link', { name: 'Disabled link', exact: true })).not.toHaveAttribute('href');
  await expect(page.getByRole('link', { name: 'Disabled link', exact: true })).toHaveAttribute('tabindex', '-1');
  await page.getByRole('button', { name: 'Toggle action row', exact: true }).click();
  await expect(row).toHaveCount(0);
  expect(
    await page.evaluate(() =>
      ['root', 'action', 'legacy', 'ripple'].every((name) => window.listItemSlotEvidence.nodes[name] === null),
    ),
  ).toBe(true);
  expect(await page.evaluate(() => window.listItemSlotEvidence.cleanups)).toEqual(
    expect.arrayContaining(['root', 'action', 'legacy', 'ripple']),
  );
});

test('LI-SLOT-04/05/06 disclosure slots preserve association, live expansion and protected hidden content', async ({
  page,
}) => {
  const row = page.locator('#folder-row');
  const trigger = row.getByRole('button', { name: 'Folder', exact: true });
  const panel = row.locator('#slot-panel');

  await expect(trigger).toHaveAttribute('aria-controls', 'slot-panel');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(row).toHaveAttribute('data-expanded-owner', 'false');
  await expect(panel).toHaveAttribute('inert', '');
  await expect(panel).toHaveAttribute('aria-hidden', 'true');
  await expect(panel).toHaveClass(/legacy-panel/);
  await expect(panel).toHaveClass(/consumer-panel/);
  expect(
    await panel.evaluate(
      (node) =>
        node === window.listItemSlotEvidence.nodes.panel && node === window.listItemSlotEvidence.nodes['legacy-panel'],
    ),
  ).toBe(true);
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(row).toHaveAttribute('data-expanded-owner', 'true');
  await expect(trigger).toHaveAttribute('data-expanded-owner', 'true');
  await expect(panel).not.toHaveAttribute('inert');
  await expect(panel).not.toHaveAttribute('aria-hidden');
  await panel.getByRole('button', { name: 'Nested action', exact: true }).click();
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toHaveAttribute('inert', '');
  await expect(panel).toHaveAttribute('aria-hidden', 'true');
});

test('LI-SLOT-01/02/03/04 narrow RTL content preserves anatomy, extracted geometry and reduced selection state', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const row = page.locator('#static-row');
  const list = page.getByRole('listbox', { name: 'Languages', exact: true });

  await expect(row).toHaveCSS('min-height', '88px');
  await expect(row).toHaveCSS('padding-inline-start', '16px');
  await expect(row).toHaveCSS('column-gap', '12px');
  await expect(row.locator(':scope > [data-part="content"] > [data-part]')).toHaveCount(3);
  await expect(row.locator('[data-part="leading"]')).toHaveAttribute('aria-hidden', 'true');
  expect(await row.evaluate((node) => node.scrollWidth <= node.clientWidth + 0.5)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 0.5)).toBe(true);
  await list.getByRole('option', { name: 'English', exact: true }).click();

  const indicators = await list.locator('[data-indicator="radio"]').evaluateAll((nodes) =>
    nodes.map((node) => ({
      selected: node.getAttribute('data-selected'),
      opacity: getComputedStyle(node, '::after').opacity,
      duration: getComputedStyle(node, '::after').transitionDuration,
    })),
  );

  for (const indicator of indicators) {
    expect(indicator.duration).toBe('0s');
    expect(indicator.opacity).toBe(indicator.selected === 'true' ? '1' : '0');
  }

  await page.screenshot({ path: test.info().outputPath('narrow-rtl-list-item-slots.png'), fullPage: true });

  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

  expect(result.violations).toEqual([]);
});
