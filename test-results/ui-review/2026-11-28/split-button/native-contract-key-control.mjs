import { chromium, firefox, webkit } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';
const out = path.dirname(new URL(import.meta.url).pathname);
const file = path.join(out, 'native-contract-types.ts');
const p = ts.createProgram([file], { noEmit: true, target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, skipLibCheck: false, strict: true });
const diagnostics = ts.getPreEmitDiagnostics(p).map(d => ({ file: d.file?.fileName, code: d.code, message: ts.flattenDiagnosticMessageText(d.messageText, '\n') }));
const results = { typeControl: { source: 'native-contract-types.ts', strict: true, skipLibCheck: false, noAnyCasts: true, diagnostics }, browsers: [] };
for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
 const b = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-split-button' } } : {});
 const page = await b.newPage({ viewport: { width: 1200, height: 880 } });
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/split-button/native-contract.html');
 await page.locator('[data-harness-version="native-contract-v1"]').waitFor();
 await page.evaluate(() => document.fonts.ready);
 await page.waitForTimeout(250);
 const keyboard = [];
 for (const key of ['Enter', 'Space']) {
  await page.locator('#before-trailing-hidden').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const before = await page.evaluate(() => ({ text: document.activeElement.textContent, hidden: document.activeElement.hidden, label: document.activeElement.getAttribute('aria-label'), tag: document.activeElement.tagName }));
  await page.keyboard.press(key);
  await page.waitForTimeout(450);
  keyboard.push({ key, before, expanded: await page.getByTestId('trailing-hidden').locator('[data-md3-split-menu-button]').getAttribute('aria-expanded'), menuVisible: await page.getByRole('menu', { name: 'More trailing-hidden options', exact: true }).isVisible(), events: await page.evaluate(() => window.__nativeContract.events) });
  if (key === 'Enter') { await page.screenshot({ path: path.join(out, engine + '-hidden-trailing-open.png'), fullPage: true }); }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(450);
 }
 const visibleRoles = {};
 for (const id of ['visible', 'root-hidden', 'primary-hidden', 'trailing-hidden', 'disabled']) {
  visibleRoles[id] = await page.getByTestId(id).getByRole('button').count();
 }
 results.browsers.push({ engine, version: b.version(), keyboard, visibleRoles });
 await b.close();
}
await fs.writeFile(path.join(out, 'native-contract-key-control.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
