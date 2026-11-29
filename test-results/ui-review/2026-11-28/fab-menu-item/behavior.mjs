import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/harness-v1.html';
const results = { at: new Date().toISOString(), browsers: {}, cases: [], errors: [], screenshots: [] };
await mkdir(path.join(dir, 'images'), { recursive: true });
const viewport = { width: 1024, height: 768 };
const active = (page) => page.evaluate(() => ({ id: document.activeElement?.id, testid: document.activeElement?.getAttribute('data-testid'), role: document.activeElement?.getAttribute('role'), text: document.activeElement?.textContent }));
const events = (page) => page.evaluate(() => window.audit.events);
const clear = (page) => page.evaluate(() => window.audit.reset());
const pause = (page) => page.waitForTimeout(1000);
const shot = async (page, name) => { const p = `images/${name}.png`; await page.screenshot({ path: path.join(dir, p), animations: 'allow' }); results.screenshots.push(p); return p; };
const geom = (page) => page.evaluate(() => {
  const rect = (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom }; };
  return {
    viewport: { innerWidth, clientWidth: document.documentElement.clientWidth, innerHeight },
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 0.75,
    popup: document.querySelector('[data-testid=popup]') ? rect(document.querySelector('[data-testid=popup]')) : null,
    items: [...document.querySelectorAll('[data-md3-fab-menu-item]')].map((e) => {
      const body = e.querySelector('[data-md3-menu-item-body]'); const label = e.querySelector('[data-md3-list-primary]'); const icon = e.querySelector('[data-leading-kind]'); const s = getComputedStyle(e); const b = getComputedStyle(body); const l = getComputedStyle(label);
      const range = document.createRange(); range.selectNodeContents(label);
      return { id: e.id, tag: e.tagName, rect: rect(e), body: rect(body), label: rect(label), lines: [...range.getClientRects()].map((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height, right: r.right, bottom: r.bottom })), icon: icon ? { rect: rect(icon), ariaHidden: icon.getAttribute('aria-hidden'), svgAria: icon.querySelector('svg')?.getAttribute('aria-label') } : null,
        display: s.display, visibility: s.visibility, hidden: e.hidden, role: e.getAttribute('role'), ariaDisabled: e.getAttribute('aria-disabled'), tabindex: e.tabIndex, bg: s.backgroundColor, fg: l.color, radius: s.borderRadius, font: { size: l.fontSize, lineHeight: l.lineHeight, weight: l.fontWeight }, padding: b.padding, gap: b.gap, scrollWidth: e.scrollWidth, clientWidth: e.clientWidth, hit: document.elementFromPoint(e.getBoundingClientRect().x+e.getBoundingClientRect().width/2,e.getBoundingClientRect().y+e.getBoundingClientRect().height/2)?.closest('[data-md3-fab-menu-item]')?.id };
    }),
    ref: { id: window.audit.ref?.id, tag: window.audit.ref?.tagName, isConnected: window.audit.ref?.isConnected },
    nativeHidden: { rect: rect(document.querySelector('#native-hidden')), display: getComputedStyle(document.querySelector('#native-hidden')).display },
  };
});
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-fab-menu-item' } } : {}) });
  results.browsers[name] = browser.version();
  const make = async (query = '', options = {}) => {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1, locale: 'en-US', ...options });
    const page = await context.newPage();
    page.on('pageerror', (e) => results.errors.push({ browser: name, query, kind: 'pageerror', text: String(e) }));
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') { results.errors.push({ browser: name, query, kind: m.type(), text: m.text() }); } });
    await page.goto(`${base}?${query}`); await page.waitForSelector('[data-harness-version="fab-menu-item-v1"]'); await page.evaluate(() => document.fonts.ready);
    return { context, page };
  };
  const run = async (label, operation) => {
    const row = { browser: name, label, started: new Date().toISOString() }; results.cases.push(row);
    try { await operation(row); row.finished = new Date().toISOString(); } catch (e) { row.error = String(e); }
    await writeFile(path.join(dir, 'behavior.json'), JSON.stringify(results, null, 2));
    console.log(JSON.stringify({ browser: name, label, error: row.error || null }));
  };
  if (name === 'chromium') {
    await run('built-storybook', async (r) => {
      const c = await browser.newContext({ viewport }); const p = await c.newPage();
      const timing = JSON.parse(await readFile(path.join(dir, 'discovery-timing.json'))); timing.firstUiCheckAt = new Date().toISOString(); await writeFile(path.join(dir, 'discovery-timing.json'), JSON.stringify(timing, null, 2));
      const res = await p.goto('http://127.0.0.1:6106/iframe.html?id=components-fabmenu--playground&viewMode=story');
      await p.getByRole('button', { name: 'Create', exact: true }).click(); await pause(p);
      r.status = res.status(); r.names = await p.getByRole('menuitem').allTextContents(); r.image = await shot(p, 'storybook-chromium'); await c.close();
    });
  }
  await run('pointer-first-and-geometry', async (r) => {
    const { context, page } = await make('mode=two'); await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page);
    r.focus = await active(page); r.geometry = await geom(page); r.aria = await page.getByRole('menu').first().ariaSnapshot();
    r.image = await shot(page, `${name}-two-pointer`);
    await clear(page); await page.locator('#item-one').click(); await pause(page); r.events = await events(page); r.afterFocus = await active(page); r.expanded = await page.getByRole('button', { name: 'Create actions', exact: true }).getAttribute('aria-expanded');
    await context.close();
  });
  await run('keyboard-first-navigation-and-cancellation', async (r) => {
    const { context, page } = await make('mode=basic'); r.focusSteps = [];
    await page.keyboard.press('Tab'); r.focusSteps.push(await active(page)); await page.keyboard.press('Tab'); r.focusSteps.push(await active(page));
    await page.keyboard.press('ArrowDown'); await pause(page); r.focusSteps.push(await active(page));
    await page.keyboard.press('ArrowDown'); r.focusSteps.push(await active(page)); await page.keyboard.press('ArrowDown'); r.focusSteps.push(await active(page));
    await clear(page); await page.keyboard.press('Enter'); await pause(page); r.disabledEvents = await events(page); r.disabledFocus = await active(page);
    await page.keyboard.press('ArrowDown'); await clear(page); await page.keyboard.press('Enter'); await pause(page); r.falseEvents = await events(page); r.falseFocus = await active(page);
    await page.keyboard.press('ArrowDown'); await clear(page); await page.keyboard.press('Space'); await pause(page); r.preventEvents = await events(page); r.preventFocus = await active(page);
    await page.keyboard.press('Home'); r.home = await active(page); await page.keyboard.press('End'); r.end = await active(page);
    await page.keyboard.press('f'); r.typeahead = await active(page); r.image = await shot(page, `${name}-keyboard-focus`);
    await page.keyboard.press('Escape'); await pause(page); r.escapeFocus = await active(page);
    await context.close();
  });
  await run('fresh-tab-exit-and-shift-tab', async (r) => {
    r.exits = [];
    for (const key of ['Tab', 'Shift+Tab']) {
      const { context, page } = await make('mode=two'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); await pause(page);
      const before = await active(page); await clear(page); await page.keyboard.press(key); await pause(page); r.exits.push({ key, before, after: await active(page), events: await events(page), menuVisible: await page.getByRole('menu', { name: 'Create actions' }).isVisible() }); await context.close();
    }
  });
  await run('disabled-pointer-and-rapid-actions', async (r) => {
    const { context, page } = await make('mode=basic'); await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page); await clear(page);
    const b = await page.locator('#item-disabled').boundingBox(); await page.mouse.click(b.x+b.width/2,b.y+b.height/2); await pause(page); r.disabledEvents = await events(page); r.disabledAria = await page.locator('#item-disabled').getAttribute('aria-disabled');
    await page.locator('#item-cancel').dblclick(); await pause(page); r.cancelTwiceEvents = await events(page); r.menuVisible = await page.getByRole('menu', { name: 'Create actions' }).isVisible(); await context.close();
  });
  await run('controlled-host-retains-open', async (r) => {
    const { context, page } = await make('mode=controlled'); await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page); await clear(page);
    await page.locator('#item-one').click(); await pause(page); r.events = await events(page); r.open = await page.getByRole('menu', { name: 'Create actions' }).isVisible(); r.focus = await active(page); await context.close();
  });
  await run('native-links-and-props', async (r) => {
    const { context, page } = await make('mode=links'); await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page);
    r.props = await page.locator('#item-one').evaluate((e) => ({ tag: e.tagName, href: e.getAttribute('href'), target: e.getAttribute('target'), rel: e.getAttribute('rel'), title: e.title, forwarded: e.dataset.forwarded, download: e.getAttribute('download') })); r.ref = (await geom(page)).ref;
    await clear(page); await page.locator('#item-cancel').click(); await pause(page); r.canceled = { events: await events(page), hash: new URL(page.url()).hash, visible: await page.getByRole('menu', { name: 'Create actions' }).isVisible() };
    const b = await page.locator('#item-disabled').boundingBox(); await clear(page); await page.mouse.click(b.x+b.width/2,b.y+b.height/2); await pause(page); r.disabled = { events: await events(page), hash: new URL(page.url()).hash, href: await page.locator('#item-disabled').getAttribute('href') };
    await clear(page); await page.locator('#item-one').click(); await pause(page); r.enabled = { events: await events(page), hash: new URL(page.url()).hash };
    await page.locator('#native-link').click(); r.nativeHash = new URL(page.url()).hash; await context.close();
  });
  await run('native-hidden-boundary', async (r) => {
    const { context, page } = await make('mode=hidden'); await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page);
    r.geometry = await geom(page); r.snapshot = await page.getByRole('menu', { name: 'Create actions' }).ariaSnapshot(); r.image = await shot(page, `${name}-hidden`);
    await clear(page); const b = await page.locator('#item-hidden').boundingBox(); if (b?.width > 0 && b?.height > 0) { await page.mouse.click(b.x+b.width/2,b.y+b.height/2); await pause(page); } r.events = await events(page); await context.close();
  });
  await run('long-enlarged-rtl-dark-320', async (r) => {
    const { context, page } = await make('mode=long&scale=2&dir=rtl&dark=1&color=secondary', { viewport: { width: 320, height: 640 } });
    await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page); r.geometry = await geom(page); r.image = await shot(page, `${name}-long-200-rtl-320`);
    await page.setViewportSize({ width: 640, height: 320 }); await pause(page); r.landscape = await geom(page); await page.keyboard.press('End'); await pause(page); r.endFocus = await active(page); r.landscapeImage = await shot(page, `${name}-landscape`); await context.close();
  });
  await run('themes-and-axe-forced-colors', async (r) => {
    r.themes = [];
    for (const query of ['mode=two&color=primary', 'mode=two&color=secondary&dark=1&brand=forest', 'mode=two&color=tertiary&dark=1&brand=expressive']) {
      const { context, page } = await make(query); await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page); const geometry = await geom(page);
      const ax = await new AxeBuilder({ page }).include('[data-testid="popup"]').analyze();
      r.themes.push({ query, geometry, violations: ax.violations, image: await shot(page, `${name}-theme-${r.themes.length}`) });
      if (r.themes.length === 1) { await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' }); await page.keyboard.press('Home'); await pause(page); r.forced = { geometry: await geom(page), image: await shot(page, `${name}-forced`) }; }
      await context.close();
    }
  });
  await run('constrained-and-nested-integration', async (r) => {
    r.scenarios = [];
    for (const mode of ['constrained', 'nested']) {
      const { context, page } = await make(`mode=${mode}`, { viewport: { width: 640, height: 480 } }); if (mode === 'nested') { await page.getByRole('button', { name: 'Open dialog' }).click(); await pause(page); }
      await page.getByRole('button', { name: 'Create actions', exact: true }).click(); await pause(page); const before = await geom(page); await page.keyboard.press('End'); await pause(page); const end = await active(page); await clear(page); await page.keyboard.press('Enter'); await pause(page);
      r.scenarios.push({ mode, geometry: before, end, events: await events(page), dialogVisible: mode === 'nested' ? await page.getByRole('alertdialog').isVisible() : null, image: await shot(page, `${name}-${mode}`) }); await context.close();
    }
  });
  await run('emulated-touch-actions', async (r) => {
    const { context, page } = await make('mode=basic', { hasTouch: true, isMobile: name !== 'firefox', viewport: { width: 390, height: 844 } });
    await page.getByRole('button', { name: 'Create actions', exact: true }).tap(); await pause(page); r.geometry = await geom(page); await clear(page);
    const b = await page.locator('#item-disabled').boundingBox(); await page.touchscreen.tap(b.x+b.width/2,b.y+b.height/2); await pause(page); r.disabledEvents = await events(page);
    await page.locator('#item-cancel').tap(); await pause(page); r.canceled = { events: await events(page), visible: await page.getByRole('menu', { name: 'Create actions' }).isVisible() };
    await clear(page); await page.locator('#item-one').tap(); await pause(page); r.accepted = { events: await events(page), focus: await active(page) }; await context.close();
  });
  if (name === 'chromium') {
    await run('production-next-ssr-composition', async (r) => {
      const c = await browser.newContext({ viewport }); const p = await c.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); } });
      const res = await p.goto('http://127.0.0.1:3100/fabs'); r.status = res.status(); const html = await res.text(); r.serverDocumentContainsLabel = html.includes('Server document'); r.serverDocumentHasRscRecords = html.includes('self.__next_f'); await p.getByRole('button', { name: 'Server create actions', exact: true }).click(); await pause(p); r.names = await p.getByRole('menuitem').allTextContents(); r.snapshot = await p.getByRole('menu', { name: 'Server create actions' }).ariaSnapshot(); r.errors = errors; r.image = await shot(p, 'production-server-composition'); await c.close();
    });
  }
  await browser.close();
}
await writeFile(path.join(dir, 'behavior.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify({ complete: true, browsers: results.browsers, cases: results.cases.length, failedCases: results.cases.filter((x) => x.error).map((x) => [x.browser, x.label, x.error]), errors: results.errors }));
