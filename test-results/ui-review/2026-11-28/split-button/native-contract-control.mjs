import { chromium, firefox, webkit } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const out = path.dirname(new URL(import.meta.url).pathname);
const file = path.join(out, 'native-contract-v1.tsx');
const program = ts.createProgram([file], { noEmit: true, target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX, skipLibCheck: true, strict: false, allowSyntheticDefaultImports: true });
const diagnostics = ts.getPreEmitDiagnostics(program).filter(d => d.file?.fileName === file).map(d => ({ code: d.code, message: ts.flattenDiagnosticMessageText(d.messageText, '\n') }));
// window diagnostic globals have no product bearing; the contract probes themselves must compile.
const typeDiagnostics = diagnostics.filter(d => !d.message.includes("does not exist on type 'Window & typeof globalThis'"));
const results = { component: 'SplitButton', scope: 'Focused exposed native hidden and custom action-root leads only; completed audit preserved', inventory: 'native-contract-inventory.md', priorExposure: 'Parent reported sibling hidden/custom-root mechanisms before criteria; no sibling results used as proof', startedAt: new Date().toISOString(), typeControl: { compiler: ts.version, diagnostics, contractDiagnostics: typeDiagnostics, accepted: ['root.hidden', 'buttonProps.hidden', 'menuButtonProps.hidden'], rejected: ['root.component', 'buttonProps.component', 'menuButtonProps.component'], noAnyCasts: true }, browsers: [], findingsDelta: [], imagesViewed: [] };
for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-split-button' } } : {});
  const context = await browser.newContext({ viewport: { width: 1200, height: 880 } });
  const page = await context.newPage();
  const consoleMessages = [];
  page.on('pageerror', e => consoleMessages.push({ type: 'pageerror', message: e.message }));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { consoleMessages.push({ type: m.type(), message: m.text() }); } });
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/split-button/native-contract.html');
  await page.locator('[data-harness-version="native-contract-v1"]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  const facts = await page.evaluate(() => {
    const measure = e => ({ tag: e.tagName, hidden: e.hidden, hasHidden: e.hasAttribute('hidden'), role: e.getAttribute('role'), display: getComputedStyle(e).display, rectCount: e.getClientRects().length, rect: e.getBoundingClientRect().toJSON(), tabIndex: e.tabIndex, disabled: e.disabled ?? null, html: e.outerHTML });
    return { cases: [...document.querySelectorAll('[data-case]')].map(section => { const group = section.querySelector('[data-md3-split-button]'); return { id: section.dataset.case, group: measure(group), primary: measure(group.querySelector('[data-md3-split-action]')), trailing: measure(group.querySelector('[data-md3-split-menu-button]')) }; }), bare: ['bare-hidden-div', 'bare-hidden-button', 'bare-visible-button'].map(id => ({ id, ...measure(document.getElementById(id)) })), refs: window.__nativeContract.refs };
  });
  const screenshot = engine + '-native-contract.png';
  await page.screenshot({ path: path.join(out, screenshot), fullPage: true });
  const keyboard = [];
  for (const id of ['visible', 'root-hidden', 'primary-hidden', 'trailing-hidden', 'disabled']) {
    await page.locator('#before-' + id).focus();
    const focusPath = [];
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Tab');
      focusPath.push(await page.evaluate(() => ({ tag: document.activeElement.tagName, text: document.activeElement.textContent, id: document.activeElement.id, hidden: document.activeElement.hidden, ariaLabel: document.activeElement.getAttribute('aria-label'), case: document.activeElement.closest('[data-case]')?.getAttribute('data-case') })));
    }
    keyboard.push({ id, focusPath });
  }
  // Use only ordinary keyboard navigation; no forced hidden clicks/focus.
  for (const id of ['visible', 'primary-hidden', 'trailing-hidden']) {
    await page.locator('#before-' + id).focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
    await page.locator('#before-' + id).focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
  }
  const events = await page.evaluate(() => window.__nativeContract.events);
  const outcomes = facts.cases.map(row => { const target = row.id === 'root-hidden' ? row.group : row.id === 'primary-hidden' ? row.primary : row.id === 'trailing-hidden' ? row.trailing : null; return { id: row.id, invariantId: row.id === 'root-hidden' ? 'SB-NC1' : row.id === 'primary-hidden' ? 'SB-NC2' : row.id === 'trailing-hidden' ? 'SB-NC3' : 'SB-NC4', status: target ? target.hasHidden && target.rectCount === 0 && target.display === 'none' ? 'PASS' : 'FAIL' : 'CONTROL', reason: target ? target.rectCount === 0 ? 'Accepted native hidden suppresses rendering' : 'Accepted native hidden remains rendered under default component styles' : 'Native visible/disabled control; custom root API rejected separately' }; });
  results.browsers.push({ engine, version: browser.version(), os: process.platform, architecture: process.arch, facts, keyboard, events, outcomes, console: consoleMessages, screenshots: [screenshot] });
  await context.close();
  await browser.close();
}
results.customRoot = { invariantId: 'SB-NC4', status: 'NOT APPLICABLE', reason: 'Public SplitButton/root/action prop types do not accept component/render/as; primary component is explicitly omitted. No function-div cast or unsupported runtime probe used.' };
results.completedAt = new Date().toISOString();
await fs.writeFile(path.join(out, 'native-contract-control.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify({ typeDiagnostics, outcomes: results.browsers.map(b => ({ engine: b.engine, outcomes: b.outcomes, events: b.events })) }, null, 2));
