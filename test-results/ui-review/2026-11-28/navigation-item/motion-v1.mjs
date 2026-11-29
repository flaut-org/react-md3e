import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const root = 'test-results/ui-review/2026-11-28/navigation-item';
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/navigation-item/harness-v1.html';
const results = { startedAt: new Date().toISOString(), cases: [], errors: [] };
const adapter = { outputDir: path.resolve(`${root}/artifacts`), outputPath: (name) => path.resolve(`${root}/artifacts/${name}`), attach: async () => {} };
await mkdir(`${root}/artifacts/videos`, { recursive: true });
for (const [engineName, engine] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  const browser = await engine.launch({ headless: true, ...(engineName === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-navigation-item' } } : {}) });
  const cases = [{ scheme: 'expressive', reduced: false, dir: 'ltr' }, { scheme: 'expressive', reduced: true, dir: 'rtl' }, ...(engineName === 'chromium' ? [{ scheme: 'standard', reduced: false, dir: 'ltr' }] : [])];
  for (const config of cases) {
    const slug = `${engineName}-${config.scheme}-${config.reduced?'reduced':'normal'}-${config.dir}`;
    const context = await browser.newContext({ viewport: { width: 640, height: 560 }, reducedMotion: config.reduced?'reduce':'no-preference', recordVideo: { dir: `${root}/artifacts/videos`, size: { width: 640, height: 560 } } });
    const startedWall = Date.now(); const page = await context.newPage(); const video = page.video();
    const item = { ...config, engine: engineName, slug, videoStartedWall: startedWall };
    try {
      await page.goto(`${base}?${new URLSearchParams({family:'rail',motion:config.scheme,dir:config.dir})}`,{waitUntil:'networkidle'});
      await page.locator('[data-harness-version="navigation-item-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(650);
      item.fixture=await page.evaluate(()=>({marker:document.querySelector('[data-harness-version]').getAttribute('data-harness-version'),width:innerWidth,clientWidth:document.documentElement.clientWidth,errorOverlay:Boolean(document.querySelector('vite-error-overlay')),reduced:matchMedia('(prefers-reduced-motion:reduce)').matches}));
      const before=await page.getByTestId('saved').boundingBox();
      const selection=await recordMotion(page,{item:'[data-testid="saved"]',neighbor:'[data-testid="account"]',icon:'[data-testid="saved"] [data-md3-navigation-icon]',indicator:'[data-testid="saved"] [data-md3-navigation-indicator]',parent:'[data-testid="nav"]'});
      await page.waitForTimeout(100);item.selectionWallOffset=Date.now()-startedWall;
      const saved=await page.getByTestId('saved').boundingBox();await page.mouse.click(saved.x+saved.width/2,saved.y+saved.height/2);await page.waitForTimeout(700);
      const selectionData=await selection.stop(adapter,`${slug}-selection`);
      const fixedRules=['x','y','width','height'].map(metric=>({id:`NI-10-item-${metric}`,kind:'range',target:'item',metric,min:before[metric],max:before[metric]}));
      const selectionRules=[...fixedRules,{id:'NI-10-indicator-contained',kind:'containment',target:'indicator',boundary:'item'},{id:'NI-10-icon-width',kind:'range',target:'icon',metric:'width',min:24,max:24},{id:'NI-10-icon-height',kind:'range',target:'icon',metric:'height',min:24,max:24}];
      item.selectionSpatial=analyzeSpatialConstraints(selectionData,selectionRules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});
      try{expectSpatialConstraints(selectionData,selectionRules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});item.selectionAssertion='PASS';}catch(error){item.selectionAssertion='FAIL';item.selectionFailure=error.message;}
      const selectedFrames=selectionData.frames.filter(f=>f.elements.indicator);
      item.selectionIntermediateWidths=selectedFrames.map(f=>f.elements.indicator.width).filter(w=>w>.5&&w<55.5);
      item.selectionMaximumIndicatorWidth=Math.max(...selectedFrames.map(f=>f.elements.indicator.width));
      item.selectionFrameCount=selectionData.frames.length;
      const expansion=await recordMotion(page,{item:'[data-testid="saved"]',icon:'[data-testid="saved"] [data-md3-navigation-icon]',parent:'[data-testid="nav"]',label:'[data-testid="saved"] [data-md3-navigation-inline-label]',badge:'[data-testid="saved"] [data-md3-navigation-badge]'});
      await page.getByTestId('saved').focus();const handle=await page.getByTestId('saved').elementHandle();
      const toggle=await page.getByTestId('expand').boundingBox();item.expansionWallOffset=Date.now()-startedWall;await page.mouse.click(toggle.x+toggle.width/2,toggle.y+toggle.height/2);await page.waitForTimeout(750);
      const expansionData=await expansion.stop(adapter,`${slug}-expansion`);
      const expansionRules=[{id:'NI-12-item-parent',kind:'containment',target:'item',boundary:'parent'},{id:'NI-12-icon-parent',kind:'containment',target:'icon',boundary:'parent'},{id:'NI-12-icon-width',kind:'range',target:'icon',metric:'width',min:24,max:24},{id:'NI-12-icon-height',kind:'range',target:'icon',metric:'height',min:24,max:24}];
      item.expansionSpatial=analyzeSpatialConstraints(expansionData,expansionRules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});
      try{expectSpatialConstraints(expansionData,expansionRules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});item.expansionAssertion='PASS';}catch(error){item.expansionAssertion='FAIL';item.expansionFailure=error.message;}
      const widths=expansionData.frames.filter(f=>f.elements.parent).map(f=>f.elements.parent.width);
      item.parentWidths={min:Math.min(...widths),max:Math.max(...widths),initial:widths[0],final:widths.at(-1),distinct:new Set(widths.map(w=>w.toFixed(2))).size,intermediate:widths.filter(w=>w>96.5&&w<219.5).length};
      item.identityRetained=await handle.evaluate(n=>n===document.querySelector('[data-testid="saved"]'));
      item.currentRetained=await page.getByTestId('saved').getAttribute('aria-current')==='page';
      const reverse=await recordMotion(page,{item:'[data-testid="saved"]',icon:'[data-testid="saved"] [data-md3-navigation-icon]',parent:'[data-testid="nav"]'});
      item.reverseWallOffset=Date.now()-startedWall;
      await page.getByTestId('expand').click();await page.waitForTimeout(80);await page.getByTestId('expand').click();await page.waitForTimeout(750);
      const reverseData=await reverse.stop(adapter,`${slug}-reverse`);
      item.reverseSpatial=analyzeSpatialConstraints(reverseData,expansionRules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});
      try{expectSpatialConstraints(reverseData,expansionRules,{tolerancePx:.5,maxFrameGapMs:100,minSamples:2});item.reverseAssertion='PASS';}catch(error){item.reverseAssertion='FAIL';item.reverseFailure=error.message;}
      await page.getByTestId('account').click();await page.getByTestId('home').click();await page.getByTestId('saved').click();
      item.rapidCurrent=await page.locator('[data-md3-navigation-item][aria-current="page"]').getAttribute('data-testid');item.events=await page.evaluate(()=>window.qaEvents);
      item.completedWallOffset=Date.now()-startedWall;
    }catch(error){item.runnerError=error.stack;results.errors.push({slug,error:error.stack});}
    finally{await context.close();await video.saveAs(`${root}/artifacts/videos/${slug}.webm`);await video.delete();results.cases.push(item);await writeFile(`${root}/motion-v1-results.json`,JSON.stringify(results,null,2));}
    console.log(`${slug}: selection ${item.selectionAssertion}; expansion ${item.expansionAssertion}; reverse ${item.reverseAssertion}; intermediates ${item.selectionIntermediateWidths?.length}/${item.parentWidths?.intermediate}`);
  }
  await browser.close();
}
results.completedAt=new Date().toISOString();await writeFile(`${root}/motion-v1-results.json`,JSON.stringify(results,null,2));
