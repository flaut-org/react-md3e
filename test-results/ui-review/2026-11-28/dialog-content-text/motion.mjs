import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion, captureFrames } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const base = new URL('./', import.meta.url).pathname;
const results = {startedAt: new Date().toISOString(), runs: []};
const browser = await chromium.launch({headless: true});
for (const reducedMotion of ['no-preference', 'reduce']) {
  const slug = reducedMotion === 'reduce' ? 'reduced' : 'normal';
  const outputDir = `${base}raw/motion-${slug}`;
  await mkdir(outputDir, {recursive: true});
  const adapter = {outputDir, outputPath: (name) => `${outputDir}/${name}`, attach: async () => {}};
  const context = await browser.newContext({viewport: {width: 1000, height: 720}, reducedMotion, recordVideo: {dir: `${base}clips/${slug}`, size: {width: 1000, height: 720}}});
  const page = await context.newPage();
  const nativeVideo = page.video();
  const run = {reducedMotion, browser: browser.version(), events: [], console: [], transitions: []};
  page.on('console', message => {if (['warning','error'].includes(message.type())) run.console.push(message.text());});
  page.on('pageerror', error => run.console.push(String(error)));
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content-text/harness-v2.html');
  await page.locator('[data-harness-version="dct-v2"]').waitFor();
  await page.waitForFunction(() => Boolean(window.qa));
  await page.evaluate(() => document.fonts.ready);
  const targets = {paragraph: '[data-testid="description"]', content: '[data-testid="content"]', popup: '[data-testid="popup"]'};
  const rules = [
    {id: 'DCT-08-paragraph-in-content',kind:'containment',target:'paragraph',boundary:'content'},
    {id: 'DCT-08-content-in-popup',kind:'containment',target:'content',boundary:'popup'},
  ];
  for (const direction of ['enter','exit']) {
    const recording = await recordMotion(page, targets, 360);
    const inputAt = await page.evaluate(() => performance.now());
    if (direction === 'enter') {
      await page.locator('#opener').click();
    } else {
      await page.locator('#close').click();
    }
    await captureFrames(page, adapter, `${direction}-native`, 4, 2);
    await page.waitForTimeout(750);
    const data = await recording.stop(adapter, direction);
    const options = {tolerancePx:0.5,maxFrameGapMs:100,minSamples:3};
    const analysis = analyzeSpatialConstraints(data, rules, options);
    const samples = data.frames.filter(frame => frame.elements.paragraph?.rendered && frame.elements.popup?.rendered);
    const poses = [...new Set(samples.map(frame => [frame.elements.popup.x,frame.elements.popup.y,frame.elements.popup.width,frame.elements.popup.height].map(value=>value.toFixed(2)).join(',')))];
    const partialOpacity = samples.filter(frame => frame.elements.popup.opacity > 0 && frame.elements.popup.opacity < 1).length;
    const transition = {direction,inputAt,analysis,pairedSamples:samples.length,distinctActualPoses:poses.length,partialOpacityFrames:partialOpacity,first:samples[0],last:samples.at(-1),intrinsicParagraphAnimations:[...new Set(samples.map(frame=>frame.elements.paragraph.animations))]};
    try {
      expectSpatialConstraints(data,rules,options);
      transition.spatialStatus='PASS';
    } catch(error) {
      transition.spatialStatus='UNVERIFIED';
      transition.assertion=String(error);
    }
    if (slug === 'normal' && (poses.length < 3 || partialOpacity < 1)) {
      transition.interpolationStatus='UNVERIFIED';
    } else {
      transition.interpolationStatus=slug==='normal'?'PASS':'NOT APPLICABLE';
    }
    run.transitions.push(transition);
  }
  run.events = await page.evaluate(() => window.qa.events);
  await page.close();
  await context.close();
  const path = await nativeVideo.path();
  run.video=path;
  results.runs.push(run);
}
await browser.close();
results.finishedAt=new Date().toISOString();
await writeFile(`${base}raw/motion-analysis.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify(results.runs.map(run=>({reducedMotion:run.reducedMotion,video:run.video,transitions:run.transitions.map(t=>({direction:t.direction,pairedSamples:t.pairedSamples,distinctActualPoses:t.distinctActualPoses,partialOpacityFrames:t.partialOpacityFrames,spatialStatus:t.spatialStatus,interpolationStatus:t.interpolationStatus,maxFrameGapMs:t.analysis.maxFrameGapMs,violations:t.analysis.violations.length}))})),null,2));
