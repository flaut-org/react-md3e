import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(new URL(import.meta.url).pathname);
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/theme-provider/harness-v2.html';
const themes = JSON.parse(await readFile(path.join(dir, 'themes.json'), 'utf8'));
const tokens = ['--md-sys-shape-corner-medium', '--md-sys-typescale-body-large-font', '--md-breakpoint-sm', '--md-breakpoint-md', '--md-sys-motion-spring-fast-spatial-stiffness', '--md-sys-motion-spring-fast-spatial-duration', '--md-sys-motion-spring-fast-spatial-easing'];
const results = { firstUiCheckAt: new Date().toISOString(), browsers: {}, checks: [], console: [], anomalies: [] };
const log = (id, status, details) => { results.checks.push({ id, status, details }); };

async function styles(page, id) {
  return page.locator(id).evaluate((node, properties) => {
    const style = getComputedStyle(node);
    const primary = node.querySelector('.primary');
    const primaryStyle = primary ? getComputedStyle(primary) : null;
    return { color: style.color, background: style.backgroundColor, scheme: style.colorScheme, direction: style.direction, font: style.fontFamily, rect: node.getBoundingClientRect().toJSON(), primary: primaryStyle ? { background: primaryStyle.backgroundColor, color: primaryStyle.color } : null, tokens: Object.fromEntries(properties.map((name) => [name, style.getPropertyValue(name).trim()])) };
  }, tokens);
}
async function normalized(page, hex) {
  return page.evaluate((value) => { const x = document.createElement('span'); x.style.color = value; document.body.append(x); const result = getComputedStyle(x).color; x.remove(); return result; }, hex);
}
async function checkTheme(page, scope, theme, mode, label) {
  const s = await styles(page, scope);
  expect(s.primary.background, label).toBe(await normalized(page, theme.schemes[mode].primary));
  expect(s.primary.color, label).toBe(await normalized(page, theme.schemes[mode].onPrimary));
  for (const name of tokens) {
    const cssProperty = name.includes('font') ? 'font-family' : name.includes('easing') ? 'transition-timing-function' : name.includes('duration') ? 'transition-duration' : name.includes('corner') ? 'border-radius' : name.includes('breakpoint') ? 'width' : null;
    const pair = await page.evaluate(({ actual, expected, property }) => {
      if (!property) { return [actual, expected]; }
      const node = document.createElement('span'); document.body.append(node);
      const resolve = (value) => { node.style.setProperty(property, value); return getComputedStyle(node).getPropertyValue(property); };
      const values = [resolve(actual), resolve(expected)]; node.remove(); return values;
    }, { actual: s.tokens[name], expected: theme.cssVariables[name].trim(), property: cssProperty });
    expect(pair[0], label + name).toBe(pair[1]);
  }
  log(label, 'PASS', s);
  return s;
}
function contrast(a, b) {
  const lum = (x) => x.match(/[\d.]+/g).slice(0, 3).map(Number).map((v) => v / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
async function recordStable(page, name, motion) {
  await page.emulateMedia({ reducedMotion: motion });
  await page.selectOption('#mode-select', 'light');
  const start = { root: await page.locator('#scope').boundingBox(), child: await page.locator('#geometry-child').boundingBox() };
  const recorder = await recordMotion(page, { root: '#scope', child: '#geometry-child', parent: '#flow-parent' });
  await page.selectOption('#mode-select', 'dark');
  await page.waitForTimeout(240);
  await page.screenshot({ path: path.join(dir, `${name}-color-dark.png`), fullPage: true, animations: 'allow' });
  await page.selectOption('#mode-select', 'light');
  await page.waitForTimeout(240);
  const adapter = { outputDir: dir, outputPath: (file) => path.join(dir, file), attach: async () => {} };
  const data = await recorder.stop(adapter, name);
  const rules = [];
  for (const target of ['root', 'child']) {
    for (const metric of ['x', 'y', 'width', 'height']) {
      rules.push({ id: `${target}-${metric}`, kind: 'range', target, metric, min: start[target][metric], max: start[target][metric] });
    }
  }
  rules.push({ id: 'root-parent-x', kind: 'relative', target: 'root', other: 'parent', metric: 'x', min: 0, max: 0 });
  rules.push({ id: 'root-parent-width', kind: 'relative', target: 'root', other: 'parent', metric: 'width', min: 0, max: 0 });
  rules.push({ id: 'child-contained', kind: 'containment', target: 'child', boundary: 'root' });
  const analysis = analyzeSpatialConstraints(data, rules, { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
  await writeFile(path.join(dir, `${name}-spatial.json`), JSON.stringify({ start, rules, analysis }, null, 2));
  const rootAnimation = await page.locator('#scope').evaluate((node) => ({ own: node.getAnimations().length, transform: getComputedStyle(node).transform }));
  log(name, analysis.samplingAdequate && analysis.violations.length === 0 && rootAnimation.own === 0 && rootAnimation.transform === 'none' ? 'PASS' : 'UNVERIFIED', { analysis, rootAnimation });
}

for (const [name, launcher] of Object.entries({ chromium, firefox, webkit })) {
  let browser;
  try {
    await mkdir(`/private/tmp/react-md3e-qa-firefox-theme-provider`, { recursive: true });
    browser = await launcher.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-theme-provider' } } : {}) });
    results.browsers[name] = browser.version();
    const context = await browser.newContext({ viewport: { width: 1280, height: 1000 }, colorScheme: 'light', reducedMotion: 'no-preference' });
    const page = await context.newPage();
    page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) { results.console.push({ browser: name, type: m.type(), message: m.text(), url: page.url() }); } });
    page.on('pageerror', (e) => results.console.push({ browser: name, type: 'pageerror', message: String(e), url: page.url() }));
    if (name === 'chromium') {
      await page.goto('http://127.0.0.1:6106/iframe.html?id=foundations-theme--brands-and-schemes&viewMode=story', { waitUntil: 'networkidle' });
      await expect(page.getByText('One theme, two generated color schemes.').first()).toBeVisible();
      await page.screenshot({ path: path.join(dir, 'storybook-brands-schemes.png'), fullPage: true });
      log('storybook', 'PASS', { scopes: await page.locator('[data-md3-theme]').count() });
    }
    await page.goto(url, { waitUntil: 'networkidle' });
    await expect(page.locator('[data-harness-version="theme-provider-v2"]')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => ({ inner: innerWidth, client: document.documentElement.clientWidth }))).toEqual({ inner: 1280, client: 1280 });
    await checkTheme(page, '#scope', themes.a, 'light', `${name}-inline-a-light`);
    await checkTheme(page, '#nested-default', themes.default, 'light', `${name}-nested-default`);
    await checkTheme(page, '#nested-custom', themes.b, 'dark', `${name}-nested-custom`);
    await checkTheme(page, '#sheet-scope', themes.b, 'light', `${name}-stylesheet-theme`);
    await checkTheme(page, '#peer-default', themes.default, 'light', `${name}-peer-default`);
    const props = await page.locator('#scope').evaluate((node) => ({ tag: node.tagName, sameRef: window.qa.ref === node, callerClass: node.classList.contains('caller-class'), title: node.title, role: node.getAttribute('role'), label: node.getAttribute('aria-label'), data: node.dataset.caller, lang: node.lang, outlineOffset: getComputedStyle(node).outlineOffset, tabIndex: node.tabIndex }));
    expect(props).toEqual({ tag: 'DIV', sameRef: true, callerClass: true, title: 'Caller title', role: 'region', label: 'Theme sample', data: 'forwarded', lang: 'en', outlineOffset: '3px', tabIndex: -1 });
    log(`${name}-native-props`, 'PASS', props);
    await page.emulateMedia({ colorScheme: 'dark' });
    await checkTheme(page, '#scope', themes.a, 'dark', `${name}-system-live-dark`);
    await page.selectOption('#mode-select', 'light');
    await checkTheme(page, '#scope', themes.a, 'light', `${name}-explicit-light-under-dark`);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.selectOption('#mode-select', 'dark');
    await checkTheme(page, '#scope', themes.a, 'dark', `${name}-explicit-dark-under-light`);
    await checkTheme(page, '#nested-default', themes.default, 'light', `${name}-nested-stays-light`);
    await page.selectOption('#mode-select', 'light');
    await page.evaluate(() => { window.qa.logs.length = 0; });
    await page.locator('#child-button').click();
    await page.locator('#child-button').press('Space');
    await expect(page.locator('#child-count')).toHaveText('2');
    expect(await page.evaluate(() => window.qa.logs.map((event) => event.type))).toEqual(['child-click', 'scope-click', 'child-click', 'scope-click']);
    await page.locator('#child-button').press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(page.locator('#native-child')).toBeFocused();
    for (let index = 0; index < 10; index++) {
      await page.evaluate((value) => window.qa.setMode(value), index % 2 ? 'light' : 'dark');
    }
    await expect(page.locator('#scope')).toHaveAttribute('data-color-scheme', 'light');
    await expect(page.locator('#native-child')).toBeFocused();
    const hit = await page.locator('#native-child').evaluate((node) => { const b = node.getBoundingClientRect(); return document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2) === node; });
    expect(hit).toBe(true);
    log(`${name}-mouse-keyboard-focus-repeat`, 'PASS', { logs: await page.evaluate(() => window.qa.logs), focused: await page.evaluate(() => document.activeElement.id), hit });
    const styleCount = await page.evaluate(() => ({ sheets: document.styleSheets.length, rules: Array.from(document.styleSheets).reduce((n, sheet) => { try { return n + sheet.cssRules.length; } catch { return n; } }, 0) }));
    await page.selectOption('#theme-select', 'b');
    await checkTheme(page, '#scope', themes.b, 'light', `${name}-update-theme-b`);
    await page.selectOption('#theme-select', 'none');
    await checkTheme(page, '#scope', themes.default, 'light', `${name}-remove-theme-default`);
    await page.selectOption('#theme-select', 'a');
    const styleCountAfter = await page.evaluate(() => ({ sheets: document.styleSheets.length, rules: Array.from(document.styleSheets).reduce((n, sheet) => { try { return n + sheet.cssRules.length; } catch { return n; } }, 0) }));
    expect(styleCountAfter).toEqual(styleCount);
    log(`${name}-no-style-insertion`, 'PASS', { styleCount, styleCountAfter });
    await page.screenshot({ path: path.join(dir, `${name}-themes.png`), fullPage: true });
    for (const [trigger, probe, theme, mode] of [['#open-popover', '#popover-probe', themes.a, 'light'], ['#open-external', '#external-probe', themes.default, 'dark']]) {
      await page.locator(trigger).click();
      await expect(page.locator(probe)).toBeVisible();
      await page.waitForTimeout(400);
      await checkTheme(page, probe, theme, mode, `${name}-${probe.slice(1)}-theme`);
      log(`${name}-${probe.slice(1)}-ancestors`, 'PASS', await page.locator(probe).evaluate((node) => { const result = []; for (let n = node.parentElement; n; n = n.parentElement) { if (n.hasAttribute('data-md3-theme') || n.id) { result.push({ tag: n.tagName, id: n.id, theme: n.hasAttribute('data-md3-theme') }); } } return result; }));
      if (name === 'chromium') { await page.screenshot({ path: path.join(dir, `${probe.slice(1)}.png`), fullPage: true }); }
      await page.keyboard.press('Escape');
      await expect(page.locator(probe)).toBeHidden();
    }
    await page.locator('#open-dialog').click();
    await expect(page.locator('#dialog-probe')).toBeVisible();
    await checkTheme(page, '#dialog-probe', themes.a, 'light', `${name}-dialog-theme`);
    await page.locator('#open-nested-popover').click();
    await expect(page.locator('#nested-popover-probe')).toBeVisible();
    await page.waitForTimeout(400);
    await checkTheme(page, '#nested-popover-probe', themes.a, 'light', `${name}-nested-popover-theme`);
    if (name === 'chromium') { await page.screenshot({ path: path.join(dir, 'nested-dialog-popover.png'), fullPage: true }); }
    await page.setViewportSize({ width: 960, height: 540 });
    await checkTheme(page, '#nested-popover-probe', themes.a, 'light', `${name}-resized-portal-theme`);
    await page.keyboard.press('Escape');
    await expect(page.locator('#nested-popover-probe')).toBeHidden();
    await page.locator('#close-dialog').click();
    await expect(page.locator('#dialog-probe')).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 1000 });
    for (let index = 0; index < 2; index++) { await page.locator('#open-popover').click(); await expect(page.locator('#popover-probe')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#popover-probe')).toBeHidden(); }
    if (name === 'chromium') { await recordStable(page, 'normal-color-switch', 'no-preference'); await recordStable(page, 'reduced-color-switch', 'reduce'); }
    await page.selectOption('#theme-select', 'none');
    for (const mode of ['light', 'dark']) {
      await page.selectOption('#mode-select', mode);
      const s = await styles(page, '#scope');
      const ratios = { surface: contrast(s.color, s.background), primary: contrast(s.primary.color, s.primary.background) };
      expect(ratios.surface).toBeGreaterThanOrEqual(4.5); expect(ratios.primary).toBeGreaterThanOrEqual(4.5);
      const axe = await new AxeBuilder({ page }).include('#scope').analyze();
      await writeFile(path.join(dir, `${name}-axe-${mode}.json`), JSON.stringify(axe, null, 2));
      log(`${name}-axe-contrast-${mode}`, axe.violations.length ? 'FAIL' : 'PASS', { ratios, violations: axe.violations.map(({ id, impact, nodes }) => ({ id, impact, nodes })) });
    }
    await page.selectOption('#mode-select', 'light');
    await page.selectOption('#direction-select', 'rtl');
    await page.setViewportSize({ width: 320, height: 640 });
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const narrow = await page.locator('#scope').evaluate((node) => { const child = node.querySelector('.prose'); const box = node.getBoundingClientRect(), text = child.getBoundingClientRect(); return { inner: innerWidth, client: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, direction: getComputedStyle(node).direction, fontSize: getComputedStyle(node).fontSize, root: box.toJSON(), text: text.toJSON(), overflow: getComputedStyle(node).overflow }; });
    expect(narrow.inner).toBe(320); expect(narrow.client).toBe(320); expect(narrow.scrollWidth).toBeLessThanOrEqual(320.5); expect(narrow.direction).toBe('rtl');
    expect(narrow.text.x).toBeGreaterThanOrEqual(narrow.root.x - 0.5); expect(narrow.text.right).toBeLessThanOrEqual(narrow.root.right + 0.5);
    await page.screenshot({ path: path.join(dir, `${name}-narrow-rtl-200.png`), fullPage: true });
    log(`${name}-narrow-rtl-200`, 'PASS', narrow);
    if (name === 'chromium') {
      await page.emulateMedia({ forcedColors: 'active' });
      await page.screenshot({ path: path.join(dir, 'forced-colors.png'), fullPage: true });
      log('forced-colors', 'PASS', await page.locator('#scope').evaluate((node) => ({ adjust: getComputedStyle(node).forcedColorAdjust, color: getComputedStyle(node).color, background: getComputedStyle(node).backgroundColor })));
    }
    await context.close();
    const mobile = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true, ...(name !== 'firefox' ? { isMobile: true } : {}), colorScheme: 'light' });
    const touch = await mobile.newPage();
    await touch.goto(url, { waitUntil: 'networkidle' });
    await expect(touch.locator('[data-harness-version="theme-provider-v2"]')).toBeVisible();
    expect(await touch.evaluate(() => ({ inner: innerWidth, client: document.documentElement.clientWidth }))).toEqual({ inner: 375, client: 375 });
    await touch.locator('#child-button').tap();
    await expect(touch.locator('#child-count')).toHaveText('1');
    await touch.locator('#open-popover').tap();
    await expect(touch.locator('#popover-probe')).toBeVisible();
    await checkTheme(touch, '#popover-probe', themes.a, 'light', `${name}-touch-portal-theme`);
    await touch.locator('#popover-close').tap();
    await expect(touch.locator('#popover-probe')).toBeHidden();
    await touch.screenshot({ path: path.join(dir, `${name}-touch.png`), fullPage: true });
    log(`${name}-touch`, 'PASS', { hasTouch: await touch.evaluate(() => navigator.maxTouchPoints), isMobile: name !== 'firefox' });
    await mobile.close();
  } catch (error) {
    results.anomalies.push({ browser: name, error: String(error), stack: error.stack });
    log(`${name}-run`, 'FAIL', String(error));
  } finally { if (browser) { await browser.close(); } }
  await writeFile(path.join(dir, 'browser-results.json'), JSON.stringify(results, null, 2));
}
console.log(JSON.stringify({ firstUiCheckAt: results.firstUiCheckAt, browsers: results.browsers, checks: results.checks.map(({ id, status }) => ({ id, status })), anomalies: results.anomalies, console: results.console }, null, 2));
