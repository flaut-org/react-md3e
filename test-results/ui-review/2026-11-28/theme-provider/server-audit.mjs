import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { chromium, expect } from '@playwright/test';

const dir = path.dirname(new URL(import.meta.url).pathname);
const results = { startedAt: new Date().toISOString(), checks: [], console: [] };
const custom = createTheme({ sourceColor: '#386a20', typography: { brandFontFamily: 'Georgia, serif', plainFontFamily: 'Arial, sans-serif' }, shape: { medium: 18 } });
const defaultTheme = createTheme();
const html = renderToStaticMarkup(React.createElement(ThemeProvider, { theme: custom, colorScheme: 'dark', id: 'server-custom', style: { padding: 7 }, 'data-prop': 'passed' }, 'Server scope text'));
expect(html).toContain('data-color-scheme="dark"'); expect(html).toContain('--md-breakpoint-md:900px'); expect(html).toContain('padding:7px'); expect(html).toContain('Server scope text');
await writeFile(path.join(dir, 'native-server.html'), html);
results.checks.push({ id: 'native-node-static-render', status: 'PASS', htmlFile: 'native-server.html' });
const rsc = execFileSync(process.execPath, ['--conditions=react-server', '--input-type=module', '-e', "import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider'; const x=ThemeProvider({children:'server',colorScheme:'light'}); console.log(JSON.stringify({type:x.type,scheme:x.props['data-color-scheme'],children:x.props.children}));"], { encoding: 'utf8' });
expect(JSON.parse(rsc)).toEqual({ type: 'div', scheme: 'light', children: 'server' });
results.checks.push({ id: 'native-react-server-import', status: 'PASS', output: rsc });
const paths = ['packages/react-md3e/dist/theme-provider.js', 'packages/react-md3e/dist/theme/theme-provider/theme-provider.component.js', 'packages/react-md3e/dist/theme/theme-provider/theme-provider.styles.js', 'packages/react-md3e/dist/node/theme-provider.js', 'packages/react-md3e/dist/node/theme/theme-provider/theme-provider.component.js', 'packages/react-md3e/dist/node/theme/theme-provider/theme-provider.styles.js'];
const graph = [];
for (const file of paths) { const text = await readFile(file, 'utf8'); graph.push({ file, content: text }); expect(text).not.toMatch(/use client|useEffect|useState|createContext|insertRule|createTheme|@material|@linaria/); }
await writeFile(path.join(dir, 'provider-emitted-graph.json'), JSON.stringify(graph, null, 2));
results.checks.push({ id: 'emitted-server-graph', status: 'PASS', files: paths });
for (const route of ['/', '/automatic-css/server', '/streaming']) {
  const response = await fetch('http://127.0.0.1:3100' + route); const text = await response.text();
  expect(response.status).toBe(200); expect(text).toContain('data-md3-theme');
  await writeFile(path.join(dir, `production-${route === '/' ? 'root' : route.replaceAll('/', '-')}.html`), text);
  results.checks.push({ id: `production-http-${route}`, status: 'PASS', bytes: text.length, themeScopes: (text.match(/data-md3-theme/g) || []).length });
}
const browser = await chromium.launch({ headless: true });
results.browser = browser.version();
const snapshots = {};
for (const javaScriptEnabled of [false, true]) {
  const context = await browser.newContext({ javaScriptEnabled, viewport: { width: 1280, height: 1000 }, colorScheme: 'light' });
  const page = await context.newPage();
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) { results.console.push({ js: javaScriptEnabled, type: message.type(), message: message.text() }); } });
  page.on('pageerror', (error) => results.console.push({ js: javaScriptEnabled, type: 'pageerror', message: String(error) }));
  await page.goto('http://127.0.0.1:3100/', { waitUntil: 'networkidle' });
  const root = await page.getByTestId('custom-light').evaluate((node) => ({ scheme: getComputedStyle(node).colorScheme, color: getComputedStyle(node).color, background: getComputedStyle(node).backgroundColor, font: getComputedStyle(node).fontFamily, shape: getComputedStyle(node).getPropertyValue('--md-sys-shape-corner-medium'), rect: node.getBoundingClientRect().toJSON() }));
  const nested = await page.getByTestId('nested-dark').evaluate((node) => ({ scheme: getComputedStyle(node).colorScheme, primary: getComputedStyle(node.querySelector('button')).backgroundColor }));
  const stat = await page.getByTestId('static-theme').evaluate((node) => ({ primary: getComputedStyle(node.querySelector('button')).backgroundColor, font: getComputedStyle(node).fontFamily }));
  const expectedColor = (hex) => page.evaluate((value) => { const n = document.createElement('span'); n.style.color = value; document.body.append(n); const color = getComputedStyle(n).color; n.remove(); return color; }, hex);
  // evaluate remains Playwright-controlled with JS disabled; no application script executes.
  expect(root.scheme).toBe('light'); expect(root.color).toBe(await expectedColor(custom.schemes.light.onSurface)); expect(root.background).toBe(await expectedColor(custom.schemes.light.surface)); expect(root.font).toContain('Arial');
  expect(nested.scheme).toBe('dark'); expect(nested.primary).toBe(await expectedColor(defaultTheme.schemes.dark.primary)); expect(stat.primary).toBe(await expectedColor(custom.schemes.light.primary));
  snapshots[String(javaScriptEnabled)] = { root, nested, stat };
  await page.screenshot({ path: path.join(dir, `production-root-js-${javaScriptEnabled}.png`), fullPage: true });
  await page.goto('http://127.0.0.1:3100/automatic-css/server', { waitUntil: 'networkidle' });
  await expect(page.getByTestId('automatic-typography')).toBeVisible();
  const pure = await page.locator('[data-md3-theme]').evaluate((node) => ({ children: node.children.length, scheme: getComputedStyle(node).colorScheme, background: getComputedStyle(node).backgroundColor }));
  expect(pure.scheme).toBe('light'); expect(pure.background).toBe(await expectedColor(defaultTheme.schemes.light.surface));
  await page.screenshot({ path: path.join(dir, `production-server-only-js-${javaScriptEnabled}.png`), fullPage: true });
  results.checks.push({ id: `production-before-and-after-js-${javaScriptEnabled}`, status: 'PASS', root, nested, stat, pure });
  if (javaScriptEnabled) {
    await page.goto('http://127.0.0.1:3100/streaming', { waitUntil: 'networkidle' });
    await expect(page.locator('[data-fixture="streaming-ready"]')).toBeVisible();
    results.checks.push({ id: 'production-streamed-scope', status: 'PASS', data: await page.locator('[data-fixture="streaming-ready"]').evaluate((node) => ({ text: node.textContent, scheme: getComputedStyle(node).colorScheme, color: getComputedStyle(node).color, themeAncestor: Boolean(node.closest('[data-md3-theme]')) })) });
    await page.screenshot({ path: path.join(dir, 'production-streamed.png'), fullPage: true });
  }
  await context.close();
}
expect(snapshots.false).toEqual(snapshots.true);
results.checks.push({ id: 'js-disabled-equals-hydrated-scope', status: 'PASS' });
await browser.close();
await writeFile(path.join(dir, 'server-results.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
