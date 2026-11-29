import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile, mkdir, readFile } from 'node:fs/promises';
const dir = new URL('../', import.meta.url).pathname;
const result = { http: [], browsers: [], emitted: {} };
for (const path of ['/chips', '/chips/server']) {
  for (const rsc of [false, true]) {
    const response = await fetch('http://127.0.0.1:3100' + path, { headers: rsc ? { RSC: '1' } : {} });
    const body = await response.text(); const file = `production-${path.replaceAll('/', '-').slice(1)}-${rsc ? 'flight' : 'html'}.txt`;
    await writeFile(dir + 'raw/' + file, body);
    result.http.push({ path, rsc, status: response.status, contentType: response.headers.get('content-type'), size: body.length, moduleReferences: body.split('\n').filter(line => /^\w+:I\[/.test(line)), file: 'raw/' + file });
  }
}
for (const file of ['chip/chip.component.js', 'chip/chip-interactive/chip-interactive.component.js', 'chip/chip-delete/chip-delete.component.js', 'chip/chip-content/chip-content.component.js']) {
  const source = await readFile('packages/react-md3e/dist/components/' + file, 'utf8');
  result.emitted[file] = { clientDirective: /^['"]use client['"]/.test(source), imports: source.split('\n').filter(l => l.startsWith('import ')), source };
}
for (const [engine, type] of Object.entries({ chromium, firefox, webkit })) {
  await mkdir('/private/tmp/react-md3e-qa-firefox-chip', { recursive: true });
  const browser = await type.launch(engine === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-chip' } } : {});
  const row = { engine, version: browser.version(), noJs: [], hydrationErrors: [] };
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
  const page = await noJs.newPage();
  for (const route of ['/chips/server', '/chips']) {
    await page.goto('http://127.0.0.1:3100' + route);
    row.noJs.push({ route, chips: await page.locator('[data-md3-chip]').count(), passive: await page.locator('[data-md3-chip]').first().evaluate(el => ({ height: el.getBoundingClientRect().height, font: getComputedStyle(el).fontSize })), buttons: await page.locator('[data-md3-chip] button').count() });
  }
  await noJs.close();
  const c = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const p = await c.newPage();
  p.on('console', m => { if (m.type() === 'error') row.hydrationErrors.push(m.text()); }); p.on('pageerror', error => row.hydrationErrors.push(String(error)));
  await p.goto('http://127.0.0.1:3100/chips');
  await p.getByRole('button', { name: 'Include baggage', exact: true }).click();
  row.selected = await p.getByRole('button', { name: 'Include baggage', exact: true }).getAttribute('aria-pressed');
  row.changes = await p.getByTestId('chip-changes').innerText();
  await p.screenshot({ path: dir + `images/${engine}-production.png`, fullPage: true });
  await c.close(); await browser.close(); result.browsers.push(row);console.log(engine, row.selected, row.changes);
}
await writeFile(dir + 'raw/production-results.json', JSON.stringify(result, null, 2));
