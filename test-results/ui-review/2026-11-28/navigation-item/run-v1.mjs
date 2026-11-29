import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = 'test-results/ui-review/2026-11-28/navigation-item';
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-item/harness-v1.html';
const results = { runStartedAt: new Date().toISOString(), browsers: [], checks: [], observations: [], errors: [] };
const timing = JSON.parse(await readFile(`${root}/discovery-timing.json`, 'utf8'));
timing.firstUiCheckAt ??= new Date().toISOString();
await writeFile(`${root}/discovery-timing.json`, JSON.stringify(timing, null, 2));
const check = (engine, name, pass, evidence) => results.checks.push({ engine, name, pass, evidence });
const events = (page) => page.evaluate(() => window.qaEvents);
const current = (page) => page.locator('[data-md3-navigation-item][aria-current="page"]').evaluateAll((nodes) => nodes.map((node) => node.dataset.testid));
async function state(page) {
  return page.locator('[data-md3-navigation-item]').evaluateAll((nodes) => nodes.map((node) => {
    const r = node.getBoundingClientRect(); const icon = node.querySelector('[data-md3-navigation-icon]'); const pill = node.querySelector('[data-md3-navigation-surface]'); const text = node.querySelector('[data-md3-navigation-inline-label]>span'); const sr = getComputedStyle(node);
    const box = (element) => element ? Object.fromEntries(['x','y','width','height'].map((key) => [key, element.getBoundingClientRect()[key]])) : null;
    return { id: node.dataset.testid, tag: node.tagName, role: node.getAttribute('role'), tabIndex: node.tabIndex, href: node.getAttribute('href'), current: node.getAttribute('aria-current'), ariaDisabled: node.getAttribute('aria-disabled'), disabled: node.matches(':disabled'), type: node.getAttribute('type'), display: sr.display, fontSize: sr.fontSize, color: sr.color, box: box(node), icon: box(icon), surface: box(pill), label: box(text), text: node.textContent, glyph: icon?.querySelector('svg')?.getAttribute('data-glyph') };
  }));
}
async function keyWalk(page, key, count) {
  const focused = [];
  for (let i = 0; i < count; i++) { await page.keyboard.press(key); focused.push(await page.evaluate(() => document.activeElement?.getAttribute('data-testid') ?? document.activeElement?.tagName)); }
  return focused;
}
for (const [name, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  let browser;
  let context;
  try {
    browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-navigation-item' } } : {}) });
    results.browsers.push({ name, version: browser.version(), platform: process.platform });
    context = await browser.newContext({ viewport: { width: 960, height: 720 } });
    const page = await context.newPage();
    page.on('console', (message) => { if (['warning','error'].includes(message.type())) { results.errors.push({ engine: name, url: page.url(), type: message.type(), text: message.text() }); } });
    page.on('pageerror', (error) => results.errors.push({ engine: name, url: page.url(), type: 'pageerror', text: error.message }));
    async function goto(params = {}) {
      const url = `${base}?${new URLSearchParams(params)}`;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.locator('[data-harness-version="navigation-item-v1"]').waitFor();
      await page.evaluate(() => document.fonts.ready);
      check(name, `fixture ${new URLSearchParams(params)}`, await page.locator('vite-error-overlay').count() === 0, await page.evaluate(() => ({ marker: document.querySelector('[data-harness-version]').getAttribute('data-harness-version'), width: innerWidth, clientWidth: document.documentElement.clientWidth, ready: document.querySelector('[data-testid="ready"]').textContent })));
    }
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-navigationbar--flexible&viewMode=story', { waitUntil: 'networkidle' });
    await page.locator('[data-md3-navigation-item]').first().waitFor();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    check(name, 'built Storybook selection', await page.getByRole('button', { name: 'Explore', exact: true }).getAttribute('aria-current') === 'page', await page.locator('main').ariaSnapshot());
    await page.screenshot({ path: `${root}/artifacts/${name}-storybook.png` });

    await goto({ family: 'bar' });
    let before = await state(page);
    await page.getByTestId('saved').click();
    await page.getByTestId('saved').click();
    check(name, 'selection exactly once repeated-current no event', JSON.stringify(await current(page)) === '["saved"]' && (await events(page)).filter((e) => e.type === 'change').length === 1, await events(page));
    check(name, 'selected icon and default button type', (await state(page)).find((s) => s.id === 'saved').glyph === 'filled' && before.every((s) => s.type === 'button'), await state(page));
    check(name, 'single accessible label and decorative icon', await page.getByRole('button', { name: 'Home', exact: true }).count() === 1 && await page.getByRole('button', { name: 'Saved 7 unread', exact: true }).count() === 1, await page.locator('nav').ariaSnapshot());
    const axe = await new AxeBuilder({ page }).include('nav').analyze();
    results.observations.push({ engine: name, name: 'axe basic navigation', violations: axe.violations });
    check(name, 'axe basic navigation', axe.violations.length === 0, axe.violations);
    await page.getByTestId('before').click();
    const tabs = await keyWalk(page, name === 'webkit' ? 'Alt+Tab' : 'Tab', 4);
    check(name, 'per-item sequential entry and disabled skip', tabs.join(',') === 'home,saved,account,expand', tabs);
    await page.getByTestId('account').focus();
    await page.keyboard.press('Space');
    check(name, 'Space activates button', (await current(page))[0] === 'account', await events(page));
    await page.getByTestId('home').focus();
    await page.keyboard.press('Enter');
    check(name, 'Enter activates button', (await current(page))[0] === 'home', await events(page));
    await page.screenshot({ path: `${root}/artifacts/${name}-focus.png` });

    await goto({ family: 'rail', controlled: 'frozen' });
    await page.getByTestId('saved').click();
    check(name, 'controlled frozen selection remains home', (await current(page))[0] === 'home' && (await events(page)).filter((e) => e.type === 'change').length === 1, await events(page));
    for (const cancel of ['item', 'false', 'native']) {
      await goto({ mode: 'links', family: 'bar', cancel });
      await page.getByTestId('saved').click();
      check(name, `link cancellation ${cancel}`, !page.url().includes('#saved') && (await current(page))[0] === 'home', { url: page.url(), events: await events(page) });
    }
    await goto({ mode: 'links', family: 'bar' });
    await page.getByTestId('saved').click();
    check(name, 'ordinary link navigates/selects', page.url().endsWith('#saved') && (await current(page))[0] === 'saved', { url: page.url(), state: await state(page) });
    await page.getByTestId('router').focus(); await page.keyboard.press('Enter');
    check(name, 'router native link Enter', page.url().endsWith('#router') && (await current(page))[0] === 'router', { url: page.url(), state: await state(page) });
    const old = await current(page);
    const popup = context.waitForEvent('page', { timeout: 3000 }).catch(() => null);
    await page.getByTestId('newtab').click();
    const newPage = await popup;
    check(name, 'target blank keeps current original page', JSON.stringify(await current(page)) === JSON.stringify(old), { popup: Boolean(newPage), current: await current(page) });
    await newPage?.close();
    const modified = context.waitForEvent('page', { timeout: 1500 }).catch(() => null);
    await page.getByTestId('saved').click({ modifiers: ['Meta'] });
    const modPage = await modified;
    check(name, 'modified click keeps current original page', JSON.stringify(await current(page)) === JSON.stringify(old), { popup: Boolean(modPage), current: await current(page) });
    await modPage?.close();
    const download = page.waitForEvent('download', { timeout: 3000 }).catch(() => null);
    await page.getByTestId('download').click();
    const downloaded = await download;
    check(name, 'download keeps current original page', JSON.stringify(await current(page)) === JSON.stringify(old) && Boolean(downloaded), { downloaded: downloaded?.suggestedFilename(), current: await current(page) });
    const disabled = (await state(page)).find((s) => s.id === 'disabled');
    check(name, 'disabled link semantics', disabled.href === null && disabled.tabIndex === -1 && disabled.ariaDisabled === 'true', disabled);

    for (const entry of ['pointer', 'keyboard']) {
      await goto({ family: 'rail' });
      if (entry === 'pointer') { await page.getByTestId('home').click(); } else { await page.getByTestId('before').click(); await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab'); }
      const start = await current(page);
      const focus = await keyWalk(page, 'ArrowDown', 3);
      await page.keyboard.press('End'); const end = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
      await page.keyboard.press('Home'); const home = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
      await page.keyboard.press(name === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab'); const exit = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
      check(name, `${entry}-first rail arrow focus wraps no select and exits`, focus.join(',') === 'saved,account,home' && end === 'account' && home === 'home' && exit === 'before' && JSON.stringify(await current(page)) === JSON.stringify(start), { focus, end, home, exit, events: await events(page) });
    }

    await goto({ mode: 'poly', family: 'bar' });
    const polyBefore = await state(page);
    await page.getByTestId('before').click(); const polyTabs = await keyWalk(page, name === 'webkit' ? 'Alt+Tab' : 'Tab', 8);
    await page.getByTestId('intrinsic').focus(); await page.keyboard.press('Space');
    const intrinsicEvents = (await events(page)).filter((e) => e.type === 'change' && e.value === 'intrinsic').length;
    await page.getByTestId('function').focus(); await page.keyboard.press('Space'); await page.keyboard.press('Enter');
    const functionEvents = (await events(page)).filter((e) => e.type === 'change' && e.value === 'function').length;
    const functionBox = await page.getByTestId('function').boundingBox(); await page.mouse.click(functionBox.x + functionBox.width / 2, functionBox.y + functionBox.height / 2);
    const afterPointer = await current(page);
    const polyAxe = await new AxeBuilder({ page }).include('nav').analyze();
    check(name, 'function div semantic equivalence', polyBefore.find((s) => s.id === 'function').role === 'button' && polyBefore.find((s) => s.id === 'function').tabIndex === 0 && functionEvents > 0, { states: polyBefore, polyTabs, intrinsicEvents, functionEvents, afterPointer, refs: await page.evaluate(() => window.qaRefs), axe: polyAxe.violations, events: await events(page) });
    check(name, 'intrinsic div keyboard and hidden/native forwarding control', intrinsicEvents === 1 && polyBefore.find((s) => s.id === 'hidden').display === 'none' && await page.getByTestId('nativeHidden').isHidden() && await page.getByTestId('props').getAttribute('data-native-probe') === 'yes', polyBefore);
    await page.screenshot({ path: `${root}/artifacts/${name}-polymorphic.png` });

    await goto({ mode: 'fieldset', family: 'bar' });
    const fieldState = await state(page);
    for (const id of ['home', 'saved', 'bareFieldset', 'legendButton']) { const b = await page.getByTestId(id).boundingBox(); if (b) { await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); } }
    check(name, 'native disabled fieldset and legend comparison', fieldState.filter((s) => ['home','saved'].includes(s.id)).every((s) => s.disabled) && (await events(page)).filter((e) => e.type === 'change' || e.type === 'bareFieldset' || e.type === 'submit').length === 0 && (await events(page)).some((e) => e.type === 'legend'), { state: fieldState, events: await events(page) });
    await page.getByTestId('toggleFieldset').click(); await page.getByTestId('saved').click();
    check(name, 'navigation button never submits form', (await events(page)).filter((e) => e.type === 'submit').length === 0 && (await current(page))[0] === 'saved', await events(page));

    await goto({ family: 'rail', expanded: 'true' });
    const navBox = await page.getByTestId('nav').boundingBox(); const itemBox = await page.getByTestId('saved').boundingBox();
    const point = { x: navBox.x + navBox.width - 25, y: itemBox.y + itemBox.height / 2 };
    const hit = await page.evaluate(({x,y}) => { const el = document.elementFromPoint(x,y); return { tag: el?.tagName, item: el?.closest('[data-md3-navigation-item]')?.getAttribute('data-testid') }; }, point);
    await page.mouse.click(point.x, point.y);
    check(name, 'official full-row expanded target', (await current(page))[0] === 'saved', { navBox, itemBox, point, hit, current: await current(page), events: await events(page) });
    await page.getByTestId('saved').click();
    check(name, 'expanded content pill control activates', (await current(page))[0] === 'saved', { state: await state(page), events: await events(page) });
    await page.screenshot({ path: `${root}/artifacts/${name}-expanded.png` });

    await goto({ mode: 'boundary', family: 'rail', large: 'true', dir: 'rtl', color: 'dark' });
    await page.waitForTimeout(650);
    const boundaryState = await state(page);
    const labels = await page.locator('[data-md3-navigation-inline-label]>span').evaluateAll((nodes) => nodes.map((n) => ({ text: n.textContent, scrollWidth: n.scrollWidth, clientWidth: n.clientWidth, scrollHeight: n.scrollHeight, clientHeight: n.clientHeight, whiteSpace: getComputedStyle(n).whiteSpace, fontSize: getComputedStyle(n).fontSize })));
    check(name, '2x expanded rail labels wrap completely', labels.every((l) => l.scrollHeight <= l.clientHeight + .5 && l.scrollWidth <= l.clientWidth + .5) && boundaryState.find((s) => s.id === 'long').fontSize === '28px', { labels, state: boundaryState });
    await page.screenshot({ path: `${root}/artifacts/${name}-boundary-dark-rtl.png` });
    await page.setViewportSize({ width: 320, height: 480 });
    await goto({ mode: 'boundary', family: 'bar', width: '320', dir: 'rtl' });
    results.observations.push({ engine: name, name: 'long bar boundary (parent layout ownership)', state: await state(page), nav: await page.getByTestId('nav').evaluate((n) => ({ clientWidth: n.clientWidth, scrollWidth: n.scrollWidth, scrollLeft: n.scrollLeft })) });
    await page.screenshot({ path: `${root}/artifacts/${name}-boundary-bar.png` });
    await page.setViewportSize({ width: 960, height: 720 });

    await goto({ mode: 'scroll', family: 'rail' });
    const scrollBefore = await page.evaluate(() => ({ windowY: scrollY, outer: document.querySelector('[data-testid="outerScroll"]').scrollTop }));
    await page.getByTestId('route0').click(); await page.keyboard.press('End');
    const scrollAfter = await page.evaluate(() => ({ windowY: scrollY, outer: document.querySelector('[data-testid="outerScroll"]').scrollTop, nav: document.querySelector('nav').scrollTop, focus: document.activeElement.getAttribute('data-testid') }));
    check(name, 'arrow reveal scrolls owning nav only', scrollBefore.windowY === scrollAfter.windowY && scrollBefore.outer === scrollAfter.outer && scrollAfter.focus === 'route8' && scrollAfter.nav > 0, { scrollBefore, scrollAfter });

    await goto({ mode: 'modal', family: 'drawer' });
    await page.getByTestId('openDialog').click(); await page.getByTestId('openDrawer').click(); await page.getByTestId('saved').click();
    check(name, 'nested dialog drawer item activation', (await current(page))[0] === 'saved' && (await events(page)).filter((e) => e.type === 'change').length === 1, { events: await events(page), focused: await page.evaluate(() => document.activeElement.getAttribute('data-testid')) });
    await page.screenshot({ path: `${root}/artifacts/${name}-nested.png` });
    await page.getByTestId('closeDrawer').click(); await page.waitForTimeout(600); await page.getByTestId('openDrawer').click();
    check(name, 'selection survives nested drawer unmount', (await current(page))[0] === 'saved', await events(page));
    await page.keyboard.press('Escape'); await page.waitForTimeout(600); await page.getByTestId('closeDialog').click();

    await goto({ family: 'drawer', color: 'dark', dir: 'rtl', brand: 'forest' });
    await page.getByTestId('account').focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(550);
    check(name, 'drawer active dimensions and disableRipple keyboard focus', (await state(page)).every((s) => Math.abs(s.icon.width - 24) < .5 && Math.abs(s.surface.width - 336) < .5 && Math.abs(s.surface.height - 56) < .5) && await page.getByTestId('account').evaluate((n) => n.matches(':focus-visible')), await state(page));
    await page.screenshot({ path: `${root}/artifacts/${name}-drawer-dark-brand-rtl.png` });

    await page.emulateMedia({ forcedColors: 'active' });
    await goto({ family: 'bar' });
    await page.getByTestId('home').focus();
    results.observations.push({ engine: name, name: 'forced colors support control', state: await state(page), support: await page.evaluate(() => ({ matched: matchMedia('(forced-colors: active)').matches, supports: CSS.supports('forced-color-adjust', 'auto') })) });
    await page.screenshot({ path: `${root}/artifacts/${name}-forced-colors.png` });
    await page.emulateMedia({ forcedColors: 'none' });

    await page.goto('http://127.0.0.1:3100/navigation', { waitUntil: 'networkidle' });
    await page.getByTestId('streamed-navigation-item').waitFor();
    const server = page.getByTestId('server-navigation');
    await server.getByRole('button', { name: 'Explore', exact: true }).click();
    check(name, 'production Next hydrated server composition and streamed item', await server.getByRole('button', { name: 'Explore', exact: true }).getAttribute('aria-current') === 'page' && await page.getByTestId('streamed-navigation-item').count() === 1, { snapshot: await server.ariaSnapshot() });

    const mobileContext = await browser.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, ...(name !== 'firefox' ? { isMobile: true } : {}) });
    const mobile = await mobileContext.newPage();
    await mobile.goto(`${base}?family=bar`, { waitUntil: 'networkidle' }); await mobile.getByTestId('ready').waitFor();
    await mobile.getByTestId('saved').tap();
    check(name, 'emulated touch tap correct viewport', (await current(mobile))[0] === 'saved' && await mobile.evaluate(() => innerWidth === 360 && document.documentElement.clientWidth === 360), { current: await current(mobile), viewport: await mobile.evaluate(() => ({ innerWidth, client: document.documentElement.clientWidth, maxTouchPoints: navigator.maxTouchPoints })) });
    await mobile.screenshot({ path: `${root}/artifacts/${name}-touch.png` }); await mobileContext.close();
    console.log(`${name} complete ${results.checks.filter((c) => c.engine === name).length} checks`);
  } catch (error) {
    results.errors.push({ engine: name, type: 'runner', text: error.stack });
    console.log(`${name} runner error ${error.message}`);
  } finally {
    await context?.close(); await browser?.close();
    await writeFile(`${root}/run-v1-results.json`, JSON.stringify(results, null, 2));
  }
}
results.runCompletedAt = new Date().toISOString();
await writeFile(`${root}/run-v1-results.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify({ browsers: results.browsers, checks: results.checks.length, failed: results.checks.filter((c) => !c.pass).map((c) => ({ engine: c.engine, name: c.name })), errors: results.errors }));
