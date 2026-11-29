import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.dirname(new URL(import.meta.url).pathname);
const output=path.join(dir,'raw');
const summary=[];
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tabs'}}:{})});
  for(const scheme of engine==='chromium'?['expressive','standard']:['expressive']){
    for(const reducedMotion of ['no-preference','reduce']){
      const name=`${engine}-${scheme}-${reducedMotion}`;
      const context=await browser.newContext({viewport:{width:800,height:460},reducedMotion,recordVideo:{dir:path.join(dir,'videos'),size:{width:800,height:460}}});
      const page=await context.newPage();
      const url=`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tabs/harness.html?case=motion&motion=${scheme}`;
      await page.goto(url);await page.locator('[data-harness-version=tabs-v1]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(600);
      const targets={list:'[data-testid=motion-list]',indicator:'[data-testid=motion] [data-md3-tab-indicator]',tab0:'[data-testid=motion-tab-0]',tab2:'[data-testid=motion-tab-2]',label0:'[data-testid=motion-tab-0] [data-md3-tab-label]',label2:'[data-testid=motion-tab-2] [data-md3-tab-label]'};
      const baseline=await page.evaluate(sel=>Object.fromEntries(Object.entries(sel).map(([k,s])=>[k,document.querySelector(s).getBoundingClientRect().toJSON()])),targets);
      const recorder=await recordMotion(page,targets,360);
      const nativeStart=await page.evaluate(()=>performance.now());
      await page.getByTestId('motion-tab-2').click();await page.waitForTimeout(600);
      const firstEnd=await page.evaluate(()=>performance.now());
      await page.getByTestId('motion-tab-0').click();await page.waitForTimeout(70);await page.getByTestId('motion-tab-1').click();await page.waitForTimeout(70);await page.getByTestId('motion-tab-2').click();await page.waitForTimeout(650);
      const data=await recorder.stop({outputDir:output,outputPath:n=>path.join(output,n),attach:async()=>{}},`${name}-motion`);
      const rules=[{id:'baseline',kind:'attachment',target:'indicator',boundary:'list',edge:'bottom'},
        {id:'height',kind:'range',target:'indicator',metric:'height',min:3,max:3},
        {id:'x-envelope',kind:'range',target:'indicator',metric:'x',min:baseline.list.x-baseline.tab0.width,max:baseline.list.right+baseline.tab0.width},
        {id:'right-envelope',kind:'range',target:'indicator',metric:'right',min:baseline.list.x-baseline.tab0.width,max:baseline.list.right+baseline.tab0.width},
        ...['list','tab0','tab2','label0','label2'].flatMap(target=>['x','y','width','height'].map(metric=>({id:`stable-${target}-${metric}`,kind:'range',target,metric,min:baseline[target][metric],max:baseline[target][metric]})))];
      const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,minSamples:10,maxFrameGapMs:50});
      const firstFrames=data.frames.filter(f=>f.time>=nativeStart&&f.time<=firstEnd&&f.elements.indicator);
      const xs=firstFrames.map(f=>f.elements.indicator.x);const start=baseline.indicator.x,end=xs.at(-1);
      const intermediates=new Set(xs.filter(x=>Math.abs(x-start)>0.5&&Math.abs(x-end)>0.5).map(x=>Math.round(x*10)/10));
      const details=await page.evaluate(()=>({selected:document.querySelector('[aria-selected=true]')?.textContent,indicatorTransition:getComputedStyle(document.querySelector('[data-md3-tab-indicator]')).transition,scheme:getComputedStyle(document.querySelector('[data-harness-version]')).getPropertyValue('--md-sys-motion-spring-fast-spatial-damping'),running:document.getAnimations().filter(a=>a.playState==='running').length,events:window.__events}));
      const screenshot=path.join(dir,`images/${name}-endpoint.png`);await page.screenshot({path:screenshot,animations:'allow'});
      const video=page.video();await context.close();const videoPath=path.join(dir,'videos',`${name}.webm`);await video.saveAs(videoPath);await video.delete();
      const row={engine,version:browser.version(),scheme,reducedMotion,nativeStart,firstEnd,baseline,spatial,frameCount:data.frames.length,intermediatePoses:intermediates.size,firstMinX:Math.min(...xs),firstMaxX:Math.max(...xs),details,video:path.relative(dir,videoPath)};
      summary.push(row);await writeFile(path.join(dir,'raw/motion-summary.json'),JSON.stringify(summary,null,2));console.log(`${name}: ${data.frames.length} frames; maxGap ${spatial.maxFrameGapMs.toFixed(1)}ms; violations ${spatial.violations.length}; intermediate poses ${intermediates.size}`);
    }
  }
  await browser.close();
}
