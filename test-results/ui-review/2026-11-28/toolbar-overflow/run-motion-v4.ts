import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir = path.dirname(new URL(import.meta.url).pathname);
const results: any[] = [];
const browser = await chromium.launch();
const testInfo: any = { outputDir: dir, outputPath: (name: string) => path.join(dir, name), attach: async () => {} };
for (const reducedMotion of ['reduce'] as const) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, reducedMotion, recordVideo: { dir: path.join(dir, 'native-video'), size: { width: 1000, height: 800 } } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/toolbar-overflow/harness-v2.html?width=300');
  await page.locator('[data-harness-version="toolbar-overflow-v2"]').waitFor();
  await page.evaluate(() => document.fonts.ready);await page.waitForTimeout(500);
  if (await page.locator('vite-error-overlay').count() || await page.evaluate(() => innerWidth) !== 1000) throw new Error('fixture precondition');
  const trigger = page.getByRole('button', { name: 'More commands', exact:true });
  await trigger.click();await page.waitForTimeout(500);const settled = await page.locator('[data-md3-menu]:has([data-md3-toolbar-overflow-menu-item])').boundingBox();await page.keyboard.press('Escape');await page.waitForTimeout(500);const initial = await trigger.boundingBox();const initialRoot = await page.locator('#overflow').boundingBox();
  const selectors = { root:'#overflow', trigger:'#overflow [data-md3-toolbar-overflow-trigger] > button', popup:'[data-md3-menu]:has([data-md3-toolbar-overflow-menu-item])', firstItem:'[data-md3-toolbar-overflow-menu-item]:first-child [role="menuitem"]' };
  const rules: any[] = [
    { id:'TO-07-popup-viewport',kind:'containment',target:'popup',boundary:'viewport' },
    { id:'TO-07-trigger-x',kind:'range',target:'trigger',metric:'x',min:initial!.x,max:initial!.x },
    { id:'TO-07-trigger-y',kind:'range',target:'trigger',metric:'y',min:initial!.y,max:initial!.y },
    { id:'TO-07-trigger-size',kind:'range',target:'trigger',metric:'width',min:48,max:48 },
    { id:'TO-07-item-vs-popup-x',kind:'relative',target:'firstItem',other:'popup',metric:'x',min:-0.05*settled!.width,max:1.05*settled!.width },
    { id:'TO-07-item-vs-popup-y',kind:'relative',target:'firstItem',other:'popup',metric:'y',min:-0.05*settled!.height,max:1.05*settled!.height },
    {id:'TO-07-trigger-root-x',kind:'relative',target:'trigger',other:'root',metric:'x',min:initial!.x-initialRoot!.x,max:initial!.x-initialRoot!.x},
    {id:'TO-07-trigger-root-y',kind:'relative',target:'trigger',other:'root',metric:'y',min:initial!.y-initialRoot!.y,max:initial!.y-initialRoot!.y},
  ];
  for (const direction of ['open','close','reopen','rapid-close','rapid-reopen']) {
    const recorder = await recordMotion(page, selectors);
    await page.evaluate(async()=>{for(let i=0;i<3;i++)await new Promise(requestAnimationFrame);});const actionAt = await page.evaluate(()=>performance.now());
    if (direction === 'open' || direction === 'reopen' || direction === 'rapid-reopen') await trigger.click();
    else await page.keyboard.press('Escape');
    await page.waitForTimeout(direction === 'rapid-close' ? 70 : direction === 'reopen' ? 70 : 650);
    const recording = await recorder.stop(testInfo,`motion-v4-${reducedMotion}-${direction}`);
    const analysis = analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,minSamples:3,maxFrameGapMs:50});
    const poses = recording.frames.filter(f=>f.elements.popup?.rendered&&f.elements.popup.visibility!=='hidden').map(f=>({time:f.time,x:f.elements.popup.x,y:f.elements.popup.y,width:f.elements.popup.width,height:f.elements.popup.height,opacity:f.elements.popup.opacity}));
    results.push({reducedMotion,direction,actionAt,settledReference:settled,analysis,poseCount:poses.length,distinctSizes:new Set(poses.map(p=>`${p.width.toFixed(2)},${p.height.toFixed(2)}`)).size,poseRange:{width:[Math.min(...poses.map(p=>p.width)),Math.max(...poses.map(p=>p.width))],height:[Math.min(...poses.map(p=>p.height)),Math.max(...poses.map(p=>p.height))]},state:await trigger.getAttribute('aria-expanded')});
  }
  await page.keyboard.press('Escape');await page.waitForTimeout(400);
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/toolbar-overflow/harness-v2.html?width=400&primary=1');
  await page.locator('[data-harness-version="toolbar-overflow-v2"]').waitFor();await page.waitForTimeout(500);
  for (const direction of ['collapse','expand']) {
    const recorder=await recordMotion(page,{stage:'#stage',surface:'[data-md3-toolbar-surface]',persistent:'[data-md3-toolbar-persistent]',overflow:'#overflow'});
    await page.getByRole('button',{name:'Toggle expanded',exact:true}).click();await page.waitForTimeout(700);
    const recording=await recorder.stop(testInfo,`parent-v4-${reducedMotion}-${direction}`);
    const analysis=analyzeSpatialConstraints(recording,[{id:'parent-viewport',kind:'containment',target:'surface',boundary:'viewport'},{id:'persistent-viewport',kind:'containment',target:'persistent',boundary:'viewport'}],{tolerancePx:0.5,minSamples:3,maxFrameGapMs:50});
    results.push({reducedMotion,direction,analysis,distinctWidths:new Set(recording.frames.map(f=>f.elements.surface?.width.toFixed(2))).size,expanded:await page.locator('[data-md3-toolbar-controls]').getAttribute('data-expanded')});
  }
  const video = page.video();await page.close();await context.close();results.push({reducedMotion,video:await video!.path()});
}
await browser.close();
await fs.writeFile(path.join(dir,'motion-v4-analysis.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results));
