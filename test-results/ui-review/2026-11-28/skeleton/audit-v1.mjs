import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const out = resolve('test-results/ui-review/2026-11-28/skeleton');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/skeleton/harness.html';
const results = { startedAt: new Date().toISOString(), firstUiCheckAt: null, browsers: [], errors: [] };
await mkdir(`${out}/raw`, { recursive: true });
await mkdir(`${out}/images`, { recursive: true });
await mkdir(`${out}/video`, { recursive: true });

async function save(name, value) {
  await writeFile(`${out}/raw/${name}.json`, JSON.stringify(value, null, 2));
}

const adapter = (name) => ({ outputDir: `${out}/raw`, outputPath: (file) => `${out}/raw/${name}-${file}`, attach: async () => {} });

async function metrics(page) {
  return page.evaluate(() => {
    const ids = ['variant-text', 'variant-rectangular', 'variant-rounded', 'variant-circular', 'square-circle', 'subpath', 'pulse', 'wave', 'static', 'plain-text', 'wrapped-text', 'interactive', 'long-plain-text', 'native-hidden', 'bare-hidden', 'native-visible', 'native-marker', 'constrained', 'percent-size', 'calc-size', 'zero-size', 'replacement-parent', 'replacement-marker', 'nested-skeleton'];
    const elements = Object.fromEntries(ids.map((id) => {
      const node = document.getElementById(id);
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return [id, { rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }, clientRects: node.getClientRects().length, display: style.display, visibility: style.visibility, color: style.color, backgroundColor: style.backgroundColor, radius: style.borderRadius, outline: style.outline, opacity: style.opacity, animation: style.animationName, pseudoAnimation: getComputedStyle(node, '::after').animationName, hidden: node.hidden, ariaHidden: node.getAttribute('aria-hidden'), inert: node.inert, tagName: node.tagName, textContent: node.textContent, children: [...node.children].map((child) => ({ tag: child.tagName, visibility: getComputedStyle(child).visibility })) }];
    }));
    return { version: document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'), viewport: { innerWidth, clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, devicePixelRatio }, reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, forcedColors: matchMedia('(forced-colors: active)').matches, refTag: window.qa.refTag, events: window.qa.events, active: document.activeElement?.id, elements };
  });
}

async function spatialRun(page, browserName, mode) {
  const initial = await metrics(page);
  const recorder = await recordMotion(page, { pulse: '#pulse', wave: '#wave', pulseParent: '#pulse-parent', waveParent: '#wave-parent', pulseMarker: '#pulse-marker', waveMarker: '#wave-marker', static: '#static' }, 360);
  const start = Date.now();
  const nativeFrames = [];
  for (let index = 0; index < (mode === 'normal' ? 5 : 2); index += 1) {
    await page.waitForTimeout(mode === 'normal' ? 400 : 350);
    const pose = await page.evaluate(() => ({ now: performance.now(), pulse: getComputedStyle(document.querySelector('#pulse')).opacity, waveTransform: getComputedStyle(document.querySelector('#wave'), '::after').transform, animations: document.querySelector('#wave').getAnimations({ subtree: true }).map((a) => ({ time: a.currentTime, state: a.playState })) }));
    const file = `images/${browserName}-${mode}-native-${index}.png`;
    await page.locator('#motion-zone').screenshot({ path: `${out}/${file}`, animations: 'allow' });
    nativeFrames.push({ file, pose });
  }
  const duration = mode === 'normal' ? 2500 : 1250;
  if (Date.now() - start < duration) {
    await page.waitForTimeout(duration - (Date.now() - start));
  }
  const recording = await recorder.stop(adapter(browserName), `${mode}-motion`);
  const rules = ['pulse', 'wave'].flatMap((target) => [
    { id: `SK-04-${target}-contain`, kind: 'containment', target, boundary: `${target}Parent` },
    ...['x', 'y', 'width', 'height'].map((metric) => ({ id: `SK-04-${target}-${metric}`, kind: 'range', target, metric, min: initial.elements[target].rect[metric], max: initial.elements[target].rect[metric] })),
    { id: `SK-04-${target}-marker-gap`, kind: 'gap', target, other: `${target}Marker`, axis: 'y', min: 0, max: 0 },
  ]);
  const options = { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: mode === 'normal' ? 60 : 30 };
  const analysis = analyzeSpatialConstraints(recording, rules, options);
  let assertion = 'PASS';
  try {
    expectSpatialConstraints(recording, rules, options);
  } catch (error) {
    assertion = error.message;
  }
  const pulseOpacities = recording.frames.map((frame) => frame.elements.pulse?.opacity).filter((value) => value !== undefined);
  return { analysis, assertion, frameCount: recording.frames.length, firstTime: recording.frames[0]?.time, lastTime: recording.frames.at(-1)?.time, pulseRange: [Math.min(...pulseOpacities), Math.max(...pulseOpacities)], nativeFrames };
}

for (const [name, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  const row = { name, console: [], pageErrors: [], checks: {}, screenshots: [] };
  let browser;
  try {
    const launch = { headless: true };
    if (name === 'firefox') {
      const firefoxAppData = '/private/tmp/react-md3e-qa-firefox-skeleton';
      await mkdir(firefoxAppData, { recursive: true });
      launch.env = { ...process.env, CFFIXED_USER_HOME: firefoxAppData };
      row.environmentWorkaround = `CFFIXED_USER_HOME=${firefoxAppData}`;
    }
    browser = await engine.launch(launch);
    row.version = browser.version();
    const context = await browser.newContext({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'UTC', reducedMotion: 'no-preference', ...(name === 'chromium' ? { recordVideo: { dir: `${out}/video`, size: { width: 1000, height: 1000 } } } : {}) });
    const page = await context.newPage();
    page.on('console', (message) => row.console.push({ type: message.type(), text: message.text() }));
    page.on('pageerror', (error) => row.pageErrors.push(error.message));
    if (!results.firstUiCheckAt) {
      results.firstUiCheckAt = new Date().toISOString();
    }
    if (name === 'chromium') {
      row.story = {};
      for (const id of ['playground', 'wave', 'text', 'circular', 'static']) {
        await page.goto(`http://127.0.0.1:6106/iframe.html?id=components-skeleton--${id}&viewMode=story`);
        await page.locator('[data-md3-skeleton]').waitFor();
        await page.evaluate(() => document.fonts.ready);
        row.story[id] = await page.locator('[data-md3-skeleton]').evaluate((node) => ({ variant: node.dataset.variant, animation: node.dataset.animation, width: getComputedStyle(node).width, height: getComputedStyle(node).height }));
        if (id === 'wave' || id === 'text') {
          await page.screenshot({ path: `${out}/images/story-${id}.png`, animations: 'allow' });
          row.screenshots.push(`images/story-${id}.png`);
        }
      }
    }
    await page.goto(base);
    await page.locator('[data-harness-version="skeleton-v1"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    row.initial = await metrics(page);
    expect(row.initial.version).toBe('skeleton-v1');
    expect(row.initial.refTag).toBe('SPAN');
    await page.screenshot({ path: `${out}/images/${name}-initial.png`, fullPage: true, animations: 'allow' });
    row.screenshots.push(`images/${name}-initial.png`);
    for (const variant of ['rectangular', 'rounded', 'circular']) {
      const box = row.initial.elements[`variant-${variant}`].rect;
      row.checks[`size-${variant}`] = Math.abs(box.width - 160) <= 0.5 && Math.abs(box.height - 40) <= 0.5;
    }
    row.checks.hiddenMatchesBare = row.initial.elements['native-hidden'].clientRects === 0 && row.initial.elements['bare-hidden'].clientRects === 0;
    row.checks.zeroSize = row.initial.elements['zero-size'].rect.width === 0 && row.initial.elements['zero-size'].rect.height === 0;
    row.aria = await page.locator('main').ariaSnapshot();
    const axe = await new AxeBuilder({ page }).include('main').analyze();
    row.axe = { violations: axe.violations, incomplete: axe.incomplete.map((v) => ({ id: v.id, impact: v.impact, description: v.description })), passes: axe.passes.length };

    await page.locator('#before').focus();
    row.tabOrder = [];
    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press('Tab');
      row.tabOrder.push(await page.evaluate(() => document.activeElement?.id ?? ''));
    }
    await page.locator('#after').focus();
    await page.locator('#child-button').evaluate((node) => node.focus());
    row.focusAfterHiddenAttempt = await page.evaluate(() => document.activeElement?.id);
    const childRect = await page.locator('#interactive').boundingBox();
    await page.mouse.click(childRect.x + 8, childRect.y + Math.min(8, childRect.height / 2));
    row.eventsAfterHiddenClick = await page.evaluate(() => [...window.qa.events]);
    row.hiddenHit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.id, { x: childRect.x + 8, y: childRect.y + 8 });
    await page.evaluate(() => scrollTo(0, 0));
    row.normalMotion = await spatialRun(page, name, 'normal');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    row.reduced = await metrics(page);
    row.reducedMotion = await spatialRun(page, name, 'reduced');

    const replacementInitial = await page.locator('#replacement-marker').boundingBox();
    const replacement = await recordMotion(page, { marker: '#replacement-marker', parent: '#replacement-parent', placeholder: '#replacement', loaded: '#loaded' }, 360);
    for (let index = 0; index < 10; index += 1) {
      await page.evaluate((value) => window.qa.setLoaded(value), index % 2 === 0);
      await page.waitForTimeout(65);
    }
    await page.waitForTimeout(600);
    const replacementRecording = await replacement.stop(adapter(name), 'replacement-motion');
    row.replacement = analyzeSpatialConstraints(replacementRecording, [{ id: 'SK-08-marker-y', kind: 'range', target: 'marker', metric: 'y', min: replacementInitial.y, max: replacementInitial.y }, { id: 'SK-08-placeholder-parent', kind: 'containment', target: 'placeholder', boundary: 'parent' }, { id: 'SK-08-loaded-parent', kind: 'containment', target: 'loaded', boundary: 'parent' }], { tolerancePx: 0.5, maxFrameGapMs: 100, minSamples: 2 });
    await page.locator('#change-animation').click();
    row.animationAfterCycle = await page.locator('#replacement').getAttribute('data-animation');
    await page.emulateMedia({ forcedColors: 'active' });
    row.forced = await metrics(page);
    await page.screenshot({ path: `${out}/images/${name}-forced.png`, fullPage: true, animations: 'allow' });
    row.screenshots.push(`images/${name}-forced.png`);
    await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' });

    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(`${base}?dir=rtl&theme=dark&large=true`);
    await page.locator('[data-harness-version="skeleton-v1"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    row.narrow = await metrics(page);
    await page.screenshot({ path: `${out}/images/${name}-narrow-rtl-dark-large.png`, fullPage: true, animations: 'allow' });
    row.screenshots.push(`images/${name}-narrow-rtl-dark-large.png`);
    await page.setViewportSize({ width: 1200, height: 1000 });
    row.resized = await metrics(page);

    if (name === 'chromium') {
      const touch = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      const touchPage = await touch.newPage();
      await touchPage.goto(base);
      await touchPage.locator('[data-harness-version="skeleton-v1"]').waitFor();
      const box = await touchPage.locator('#interactive').boundingBox();
      await touchPage.touchscreen.tap(box.x + 5, box.y + 5);
      await touchPage.locator('#before').tap();
      row.touch = await metrics(touchPage);
      await touchPage.screenshot({ path: `${out}/images/touch.png`, fullPage: true, animations: 'allow' });
      row.screenshots.push('images/touch.png');
      await touch.close();
      const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1000, height: 1000 } });
      const server = await noJs.newPage();
      await server.goto('http://127.0.0.1:3100/essentials');
      const ssr = server.locator('[data-testid="skeletons"] [data-md3-skeleton]');
      row.ssr = await ssr.evaluateAll((nodes) => nodes.map((node) => ({ tag: node.tagName, variant: node.dataset.variant, width: getComputedStyle(node).width, height: getComputedStyle(node).height, background: getComputedStyle(node).backgroundColor, inert: node.inert, ariaHidden: node.getAttribute('aria-hidden') })));
      await server.screenshot({ path: `${out}/images/production-nojs.png`, fullPage: true, animations: 'allow' });
      row.screenshots.push('images/production-nojs.png');
      await noJs.close();
      await page.goto('http://127.0.0.1:3100/essentials');
      await page.locator('[data-testid="skeletons"] [data-md3-skeleton]').first().waitFor();
      await page.waitForTimeout(500);
      row.hydratedCount = await page.locator('[data-testid="skeletons"] [data-md3-skeleton]').count();
    }
    await context.close();
    if (name === 'chromium') {
      row.video = await page.video()?.path();
    }
  } catch (error) {
    row.error = error.stack ?? error.message;
    results.errors.push({ name, error: row.error });
  } finally {
    await browser?.close();
    results.browsers.push(row);
    await save(`${name}-results`, row);
    await save('audit-results', results);
    console.log(JSON.stringify({ browser: name, version: row.version, error: row.error, checks: row.checks, motion: row.normalMotion?.analysis, reduced: row.reducedMotion?.analysis, consoleErrors: row.pageErrors.length, axeViolations: row.axe?.violations.length }));
  }
}
results.finishedAt = new Date().toISOString();
await save('audit-results', results);
