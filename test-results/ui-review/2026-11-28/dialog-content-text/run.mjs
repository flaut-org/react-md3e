import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const base = new URL('./', import.meta.url).pathname;
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content-text/harness.html';
await mkdir(`${base}images`, {recursive: true});
const results = { startedAt: new Date().toISOString(), browsers: [], cases: [], console: [], errors: [], infrastructure: [] };
const save = () => writeFile(`${base}raw/run.json`, JSON.stringify(results, null, 2));
const timeline = JSON.parse(await readFile(`${base}raw/timeline.json`, 'utf8'));
timeline.firstUiCheckAt = new Date().toISOString();
await writeFile(`${base}raw/timeline.json`, JSON.stringify(timeline, null, 2));

async function test(name, fn) {
  try {
    const data = await fn();
    results.cases.push({name, status: 'PASS', at: new Date().toISOString(), data});
  } catch (error) {
    results.cases.push({name, status: 'FAIL', at: new Date().toISOString(), error: String(error), stack: error.stack});
  }
  await save();
  console.log(`${results.cases.at(-1).status} ${name}`);
}
async function state(page, values) {
  await page.evaluate((next) => window.qa.set(next), values);
  await page.waitForFunction((next) => Object.entries(next).every(([key, value]) => window.qa.getState()[key] === value), values);
}
async function fresh(context, values = {}) {
  const page = await context.newPage();
  page.on('pageerror', (error) => results.errors.push({url: page.url(), error: String(error)}));
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      results.console.push({url: page.url(), type: message.type(), text: message.text()});
    }
  });
  await page.goto(url, {waitUntil: 'domcontentloaded'});
  await page.locator('[data-harness-version="dct-v1"]').waitFor();
  await page.waitForFunction(() => Boolean(window.qa));
  await page.evaluate(() => document.fonts.ready);
  await state(page, values);
  return page;
}
async function metrics(page) {
  return page.evaluate(() => {
    const p = document.querySelector('[data-testid="description"]');
    const content = document.querySelector('[data-testid="content"]');
    const popup = document.querySelector('[data-testid="popup"]');
    const style = p && getComputedStyle(p);
    const rect = (node) => node ? Object.fromEntries(['x','y','width','height','top','right','bottom','left'].map(key => [key, node.getBoundingClientRect()[key]])) : null;
    const range = document.createRange();
    let last = null;
    if (p?.firstChild?.nodeType === Node.TEXT_NODE && p.firstChild.textContent.length) {
      range.setStart(p.firstChild, p.firstChild.textContent.length - 1);
      range.setEnd(p.firstChild, p.firstChild.textContent.length);
      last = rect({ getBoundingClientRect: () => range.getBoundingClientRect() });
    }
    const describedby = popup?.getAttribute('aria-describedby');
    return {
      p: rect(p), content: rect(content), popup: rect(popup), last,
      font: style && {size: style.fontSize, height: style.lineHeight, weight: style.fontWeight, tracking: style.letterSpacing, family: style.fontFamily, color: style.color, margin: style.margin, direction: style.direction, display: style.display, fontStyle: style.fontStyle, background: getComputedStyle(popup).backgroundColor},
      overflow: {innerWidth, clientWidth: document.documentElement.clientWidth, documentWidth: document.documentElement.scrollWidth, pClient: p?.clientWidth, pScroll: p?.scrollWidth, contentClient: content?.clientWidth, contentScroll: content?.scrollWidth, contentHeight: content?.clientHeight, contentScrollHeight: content?.scrollHeight, scrollTop: content?.scrollTop},
      id: p?.id, tag: p?.tagName, describedby, describedText: describedby?.split(/\s+/).map(id => document.getElementById(id)?.textContent ?? 'DANGLING').join(' '),
      attrs: p && {title: p.title, lang: p.lang, dir: p.dir, tabIndex: p.getAttribute('tabindex'), data: p.getAttribute('data-forwarded'), className: p.className},
      ref: window.qa.ref(), exportsEqual: window.qa.exportsEqual,
      controls: [...document.querySelectorAll('#native-control,#native-wrap-control')].map(node => ({id: node.id, display: getComputedStyle(node).display, client: node.clientWidth, scroll: node.scrollWidth, rect: rect(node)})),
    };
  });
}

const referenceBrowser = await chromium.launch({headless: true});
await test('built-storybook-default', async () => {
  const page = await referenceBrowser.newPage({viewport: {width: 1000, height: 720}, reducedMotion: 'reduce'});
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-dialog--playground&viewMode=story', {waitUntil: 'domcontentloaded'});
  await page.getByRole('button', {name: 'Open dialog', exact: true}).click();
  const popup = page.getByRole('alertdialog');
  await expect(popup).toHaveAccessibleDescription('Keep your favorite journeys together so you can find them later.');
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path: `${base}images/storybook-default.png`});
  const data = await popup.evaluate(node => ({html: node.outerHTML.slice(0, 500), describedby: node.getAttribute('aria-describedby')}));
  await page.close();
  return data;
});
await referenceBrowser.close();

for (const [name, engine] of Object.entries({chromium, firefox, webkit})) {
  const launch = {headless: true};
  if (name === 'firefox') {
    const profile = '/private/tmp/react-md3e-qa-firefox-dialog-content-text';
    await mkdir(profile, {recursive: true});
    launch.env = {...process.env, CFFIXED_USER_HOME: profile};
    results.infrastructure.push({browser: name, control: 'CFFIXED_USER_HOME isolated browser app data per orchestration brief', path: profile});
  }
  let browser;
  try {
    browser = await engine.launch(launch);
  } catch (error) {
    results.browsers.push({name, launchError: String(error)});
    await save();
    continue;
  }
  results.browsers.push({name, version: browser.version()});
  const context = await browser.newContext({viewport: {width: 1000, height: 720}, reducedMotion: 'reduce', locale: 'en-US'});
  let page;
  await test(`${name}-native-description-props`, async () => {
    page = await fresh(context);
    await page.locator('#opener').click();
    const p = page.getByTestId('description');
    await expect(page.getByTestId('popup')).toHaveAccessibleName('Save this collection?');
    await expect(page.getByTestId('popup')).toHaveAccessibleDescription(await page.evaluate(() => window.qa.shortText));
    const data = await metrics(page);
    expect(data.tag).toBe('P');
    expect(data.ref).toEqual({tag: 'P', id: 'qa-description', paragraph: true});
    expect(data.attrs).toMatchObject({title: 'Supporting prompt', lang: 'en', dir: 'ltr', tabIndex: null, data: 'native-value'});
    expect(data.attrs.className).toContain('qa-description');
    expect(data.font).toMatchObject({size: '14px', height: '20px', weight: '400', tracking: '0.2px', margin: '0px'});
    expect(data.exportsEqual).toBe(true);
    await p.click();
    expect(await page.evaluate(() => window.qa.events.filter(event => event.type === 'description-click').length)).toBe(1);
    await state(page, {customStyle: true, focusable: true});
    await page.evaluate(() => window.qa.focus());
    await expect(p).toBeFocused();
    expect((await metrics(page)).font.fontStyle).toBe('italic');
    await state(page, {customStyle: false, focusable: false});
    await page.screenshot({path: `${base}images/${name}-default.png`});
    return data;
  });
  if (page) {
    await test(`${name}-registration-update-remount-hidden`, async () => {
      await state(page, {text: 'Updated collection prompt.', id: ''});
      await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Updated collection prompt.');
      const autoId = await page.getByTestId('description').getAttribute('id');
      expect(autoId).toBeTruthy();
      await state(page, {text: 'Current prompt after another update.'});
      expect(await page.getByTestId('description').getAttribute('id')).toBe(autoId);
      await state(page, {show: false});
      await expect(page.getByTestId('description')).toHaveCount(0);
      expect((await metrics(page)).describedText ?? '').not.toContain('DANGLING');
      await state(page, {show: true, id: 'qa-description', subpath: true, nativeControl: true, hidden: true});
      await expect(page.getByTestId('description')).toBeHidden();
      const hidden = await metrics(page);
      expect(hidden.font.display).toBe('none');
      expect(hidden.controls.find(control => control.id === 'native-control').display).toBe('none');
      await state(page, {hidden: false, nativeControl: false, explicitDescription: true});
      await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Explicit alternate description.');
      await state(page, {explicitDescription: false, text: 'Parent description remains here.'});
      await page.locator('#child-opener').click();
      await expect(page.getByTestId('child-popup')).toHaveAccessibleDescription('The collection has unsaved changes.');
      await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Parent description remains here.');
      const nested = await page.evaluate(() => ({ids: [...document.querySelectorAll('[id]')].map(node => node.id), parent: document.querySelector('[data-testid="popup"]').getAttribute('aria-describedby'), child: document.querySelector('[data-testid="child-popup"]').getAttribute('aria-describedby')}));
      expect(new Set(nested.ids).size).toBe(nested.ids.length);
      await page.locator('#child-close').click();
      await expect(page.getByTestId('child-popup')).toHaveCount(0);
      await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Parent description remains here.');
      for (let index = 0; index < 5; index += 1) {
        await state(page, {text: `Rapid current prompt ${index}.`});
      }
      await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Rapid current prompt 4.');
      for (let index = 0; index < 3; index += 1) {
        await page.locator('#close').click();
        await page.locator('#opener').click();
        await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Rapid current prompt 4.');
      }
      return {autoId, hidden, nested, final: await metrics(page)};
    });
    await test(`${name}-keyboard-first-phrasing-link`, async () => {
      const keyboard = await fresh(context, {link: true});
      await keyboard.keyboard.press('Tab');
      await expect(keyboard.locator('#opener')).toBeFocused();
      await keyboard.keyboard.press('Enter');
      await expect(keyboard.locator('#description-link')).toBeFocused();
      await keyboard.keyboard.press('Enter');
      expect(await keyboard.evaluate(() => window.qa.events.filter(event => event.type === 'link-activate').length)).toBe(1);
      const focus = [];
      for (const key of ['Tab', 'Tab', 'Shift+Tab']) {
        await keyboard.keyboard.press(key);
        focus.push(await keyboard.evaluate(() => document.activeElement.id));
      }
      expect(focus).toEqual(['child-opener', 'close', 'child-opener']);
      await keyboard.keyboard.press('Escape');
      await expect(keyboard.locator('#opener')).toBeFocused();
      await keyboard.locator('#opener').click();
      await keyboard.locator('#description-link').click();
      expect(await keyboard.evaluate(() => window.qa.events.filter(event => event.type === 'link-activate').length)).toBe(2);
      await keyboard.close();
      return {focus};
    });
    await test(`${name}-long-prose-320-and-resize`, async () => {
      const text = ('Збережіть улюблені подорожі разом, щоб легко знайти їх пізніше. Ihre Lieblingsreisen bleiben sicher gespeichert. ').repeat(18) + 'FINAL READABLE SENTENCE.';
      await state(page, {text, scheme: 'light', brand: 'material', subpath: false, scale: 1});
      const sizes = [];
      for (const width of [1000, 390, 320]) {
        await page.setViewportSize({width, height: 480});
        const sample = await metrics(page);
        expect(sample.overflow.documentWidth).toBeLessThanOrEqual(width + 0.5);
        expect(sample.overflow.pScroll).toBeLessThanOrEqual(sample.overflow.pClient + 0.5);
        expect(sample.overflow.contentScroll).toBeLessThanOrEqual(sample.overflow.contentClient + 0.5);
        sizes.push(sample);
      }
      await page.getByTestId('content').evaluate(node => {node.scrollTop = node.scrollHeight;});
      const end = await metrics(page);
      expect(end.last.bottom).toBeLessThanOrEqual(end.content.bottom + 0.5);
      expect(end.last.top).toBeGreaterThanOrEqual(end.content.top - 0.5);
      await page.screenshot({path: `${base}images/${name}-long-320-end.png`});
      return {sizes, end};
    });
    await test(`${name}-rtl-enlarged-theme-a11y`, async () => {
      const text = 'احفظ رحلاتك المفضلة معًا حتى تتمكن من العثور عليها لاحقًا. يمكنك تغيير التفاصيل قبل تأكيد حفظ المجموعة. '.repeat(4);
      await page.setViewportSize({width: 390, height: 700});
      await state(page, {text, dir: 'rtl', lang: 'ar', scale: 2, scheme: 'dark', brand: 'forest'});
      await page.getByTestId('content').evaluate(node => {node.scrollTop = 0;});
      const data = await metrics(page);
      expect(data.font.direction).toBe('rtl');
      expect(data.font.size).toBe('28px');
      expect(data.overflow.pScroll).toBeLessThanOrEqual(data.overflow.pClient + 0.5);
      expect(data.overflow.documentWidth).toBeLessThanOrEqual(390.5);
      const axe = await new AxeBuilder({page}).include('[data-testid="popup"]').analyze();
      await writeFile(`${base}raw/${name}-axe.json`, JSON.stringify(axe, null, 2));
      expect(axe.violations).toEqual([]);
      await page.screenshot({path: `${base}images/${name}-rtl-dark-enlarged.png`});
      return {data, axeViolationCount: axe.violations.length};
    });
    await test(`${name}-unbroken-token-exploration`, async () => {
      await page.setViewportSize({width: 320, height: 700});
      await state(page, {text: 'https://example.com/' + 'a'.repeat(160), dir: 'ltr', lang: 'en', scale: 1, nativeControl: true, scheme: 'light', brand: 'material'});
      await page.getByTestId('content').evaluate(node => {node.scrollTop = 0;});
      const data = await metrics(page);
      await page.screenshot({path: `${base}images/${name}-unbroken-token.png`});
      return {observationOnly: true, data};
    });
    await test(`${name}-forced-colors`, async () => {
      await state(page, {text: 'Readable supporting text in forced colors.', nativeControl: false});
      await page.emulateMedia({forcedColors: 'active'});
      const data = await metrics(page);
      await expect(page.getByTestId('description')).toBeVisible();
      if (name === 'chromium') {
        await page.screenshot({path: `${base}images/${name}-forced-colors.png`});
      }
      await page.emulateMedia({forcedColors: 'none'});
      return data;
    });
    await page.close();
  }
  await context.close();
  if (name === 'chromium') {
    await test('chromium-emulated-touch', async () => {
      const touchContext = await browser.newContext({viewport: {width: 390, height: 700}, isMobile: true, hasTouch: true, reducedMotion: 'reduce'});
      const touch = await fresh(touchContext, {link: true});
      await touch.locator('#opener').tap();
      const data = await metrics(touch);
      expect(data.overflow.innerWidth).toBe(390);
      expect(data.overflow.clientWidth).toBe(390);
      await touch.locator('#description-link').tap();
      expect(await touch.evaluate(() => window.qa.events.filter(event => event.type === 'link-activate').length)).toBe(1);
      await touch.screenshot({path: `${base}images/chromium-touch.png`});
      await touch.locator('#close').tap();
      await expect(touch.getByTestId('popup')).toHaveCount(0);
      await touchContext.close();
      return data;
    });
    await test('production-next-dialog-composition', async () => {
      const next = await browser.newPage({viewport: {width: 1000, height: 720}, reducedMotion: 'reduce'});
      const console = [];
      next.on('pageerror', error => console.push(String(error)));
      const response = await next.goto('http://127.0.0.1:3100/dialog', {waitUntil: 'domcontentloaded'});
      await next.getByRole('button', {name: 'Open dark scoped dialog', exact: true}).click();
      const popup = next.getByTestId('scoped-dialog');
      await expect(popup).toHaveAccessibleDescription('The portal inherits the enclosing server-created theme.');
      const data = await popup.evaluate(node => ({describedby: node.getAttribute('aria-describedby'), text: node.textContent, descriptionColor: getComputedStyle(node.querySelector('p')).color, font: getComputedStyle(node.querySelector('p')).fontFamily}));
      await next.screenshot({path: `${base}images/production-next-dark.png`});
      await next.close();
      expect(console).toEqual([]);
      return {status: response.status(), console, ...data, limit: 'Server page composes an initially-closed server-authored DCT; opened scoped DCT is client-authored. Streamed DCT not executed.'};
    });
  }
  await browser.close();
  await save();
}
results.finishedAt = new Date().toISOString();
await save();
console.log(JSON.stringify({browsers: results.browsers, cases: results.cases.map(({name,status}) => ({name,status})), console: results.console, errors: results.errors}, null, 2));
