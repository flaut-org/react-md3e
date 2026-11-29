import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir=path.resolve('test-results/ui-review/2026-11-28/collapsible');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/collapsible/harness.html';
await mkdir(path.join(dir,'raw'),{recursive:true});await mkdir(path.join(dir,'videos'),{recursive:true});
const out={startedAt:new Date().toISOString(),runs:[],errors:[]};
const adapter={outputDir:path.join(dir,'raw'),outputPath:(name)=>path.join(dir,'raw',name),attach:async()=>{}};
const selectors={root:'#main-root',trigger:'#main-root > button',panel:'#main-panel',content:'#main-panel > div',after:'#after-main',reference:'#natural-reference'};
for(const [engine,launcher] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
  await mkdir('/private/tmp/react-md3e-qa-firefox-collapsible',{recursive:true});
  const browser=await launcher.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-collapsible'}}:{})});
  for(const scheme of ['expressive','standard']){
    const context=await browser.newContext({viewport:{width:1000,height:800},deviceScaleFactor:1,recordVideo:{dir:path.join(dir,'videos'),size:{width:1000,height:800}},reducedMotion:'no-preference'});
    const createdAt=Date.now();const page=await context.newPage();const video=page.video();
    try{
      await page.goto(`${base}?scheme=${scheme}`);await page.locator('[data-harness-version="collapsible-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(180);
      const H=await page.locator('#natural-reference').evaluate((n)=>n.getBoundingClientRect().height);
      const triggerBox=await page.locator('#main-root > button').boundingBox();
      const rules=[
        {id:'C-G1-panel-x',kind:'relative',target:'panel',other:'root',metric:'x',min:0,max:0},
        {id:'C-G1-panel-width',kind:'relative',target:'panel',other:'root',metric:'width',min:0,max:0},
        {id:'C-G1-panel-top',kind:'gap',target:'trigger',other:'panel',axis:'y',min:0,max:0},
        {id:'C-G1-following-flow',kind:'gap',target:'panel',other:'after',axis:'y',min:0,max:0},
        {id:'C-M1-height-envelope',kind:'range',target:'panel',metric:'height',min:0,max:H*1.10},
        {id:'C-G1-trigger-anchor',kind:'range',target:'trigger',metric:'y',min:triggerBox.y,max:triggerBox.y},
      ];
      for(const direction of ['open','close','interrupt']){
        const name=`${engine}-${scheme}-${direction}`;
        const recorder=await recordMotion(page,selectors,240);
        const actionAt=await page.evaluate(()=>performance.now());const actionVideoOffset=(Date.now()-createdAt)/1000;
        await page.getByTestId('main-trigger').click();
        if(direction==='interrupt'){
          await page.waitForTimeout(80);await page.getByTestId('main-trigger').click();await page.waitForTimeout(80);await page.getByTestId('main-trigger').click();
        }
        await page.waitForTimeout(800);
        const data=await recorder.stop(adapter,`motion-${name}`);
        const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:1,maxFrameGapMs:50,minSamples:8});
        const visible=data.frames.filter((f)=>f.elements.panel?.rendered&&f.elements.panel.visibility!=='hidden');
        const intermediate=visible.filter((f)=>f.elements.panel.height>1&&f.elements.panel.height<H-1);
        const distinct=[...new Set(intermediate.map((f)=>Math.round(f.elements.panel.height*10)/10))];
        const endpoint=await page.locator('#main-panel').evaluate((n)=>({height:n.getBoundingClientRect().height,hidden:n.hidden,expanded:n.parentElement.querySelector('[aria-expanded]').getAttribute('aria-expanded'),transition:getComputedStyle(n).transition,animations:n.getAnimations({subtree:true}).map((a)=>({state:a.playState,currentTime:a.currentTime}))}));
        const opacity=visible.map((f)=>f.elements.panel.opacity);
        const result={engine,version:browser.version(),scheme,direction,H,rules,actionAt,actionVideoOffset,recording:`raw/motion-${name}.json`,frames:data.frames.length,visibleSamples:visible.length,intermediateSamples:intermediate.length,distinctIntermediateHeights:distinct.length,heightRange:[Math.min(...visible.map((f)=>f.elements.panel.height)),Math.max(...visible.map((f)=>f.elements.panel.height))],opacityRange:[Math.min(...opacity),Math.max(...opacity)],spatial,endpoint,normalInterpolationAdequate:distinct.length>=3,endpointOk:direction==='close'?endpoint.height===0:Math.abs(endpoint.height-H)<=1};
        out.runs.push(result);console.log(JSON.stringify({...result,rules:undefined,spatial:{...spatial,violations:spatial.violations.slice(0,4)}}));
      }
    }catch(error){out.errors.push({engine,scheme,error:String(error),stack:error.stack});}
    const vp=await video.path();await context.close();
    const named=path.join(dir,'videos',`${engine}-${scheme}.webm`);await video.saveAs(named);
    out.runs.filter((x)=>x.engine===engine&&x.scheme===scheme).forEach((x)=>x.video=`videos/${engine}-${scheme}.webm`);
    await writeFile(path.join(dir,'raw','motion-summary.json'),JSON.stringify(out,null,2));
  }
  const context=await browser.newContext({viewport:{width:1000,height:800},deviceScaleFactor:1,reducedMotion:'reduce'});const page=await context.newPage();
  await page.goto(base);await page.locator('[data-harness-version="collapsible-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
  for(const direction of ['open','close']){
    const recorder=await recordMotion(page,selectors,120);await page.getByTestId('main-trigger').click();await page.waitForTimeout(220);const data=await recorder.stop(adapter,`motion-${engine}-reduced-${direction}`);
    const css=await page.locator('#main-panel').evaluate((n)=>({height:n.getBoundingClientRect().height,transition:getComputedStyle(n).transition,hidden:n.hidden,animations:n.getAnimations().length}));
    out.runs.push({engine,scheme:'expressive',reduced:true,direction,frames:data.frames.length,css,recording:`raw/motion-${engine}-reduced-${direction}.json`,truncated:data.truncated,maxGap:Math.max(...data.frames.slice(1).map((f,i)=>f.time-data.frames[i].time))});
  }
  await context.close();await browser.close();
}
out.finishedAt=new Date().toISOString();await writeFile(path.join(dir,'raw','motion-summary.json'),JSON.stringify(out,null,2));console.log(JSON.stringify({finishedAt:out.finishedAt,errors:out.errors}));
