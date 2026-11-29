import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir = new URL('.', import.meta.url);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-item/harness-v1.html?case=motion';
const output={startedAt:new Date().toISOString(),runs:[]};
await mkdir(new URL('motion-v2/',dir),{recursive:true});await mkdir(new URL('videos-v2/',dir),{recursive:true});
const info={outputDir:new URL('motion-v2/',dir).pathname,outputPath:name=>new URL(`motion-v2/${name}`,dir).pathname,attach:async()=>{}};
const targets={popup:'[data-testid="menu"]',row:'[data-testid="a"]',body:'[data-testid="a"] [data-md3-menu-item-body]',label:'[data-testid="a"] [data-md3-list-primary]',secondLabel:'[data-testid="b"] [data-md3-list-primary]',trigger:'[data-testid="trigger"]',title:'h1'};
for(const [name,engine] of Object.entries({chromium,firefox,webkit})) {
  const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-radio-item'}}:{})});
  try {
    for(const mode of name==='chromium'?['normal-expressive','reduce-expressive','normal-standard']:['normal-expressive','reduce-expressive']) {
      const run={browser:name,version:browser.version(),mode,console:[]};output.runs.push(run);
      const context=await browser.newContext({viewport:{width:1000,height:800},reducedMotion:mode.startsWith('reduce')?'reduce':'no-preference',recordVideo:{dir:new URL('videos-v2/',dir).pathname,size:{width:1000,height:800}}});
      const page=await context.newPage();const video=page.video();page.on('pageerror',e=>run.console.push(e.message));page.setDefaultTimeout(6000);
      await page.goto(base+(mode.endsWith('standard')?'&motion=standard':''));await page.locator('[data-harness-version="MRI-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(200);
      run.before=await page.evaluate(()=>({time:performance.now(),timeOrigin:performance.timeOrigin,innerWidth,innerHeight,harness:window.qaHarnessVersion,reduce:matchMedia('(prefers-reduced-motion:reduce)').matches}));
      const recorder=await recordMotion(page,targets,180);run.actionAt=await page.evaluate(()=>performance.now());await page.getByTestId('trigger').click();await page.waitForTimeout(750);const entry=await recorder.stop(info,`${name}-${mode}-entry`);
      const final=entry.frames.filter(f=>f.elements.popup?.rendered&&f.elements.popup.height>0).at(-1);run.reference=final.elements;
      const p=final.elements.popup;const label=final.elements.label;const body=final.elements.body;const trigger=final.elements.trigger;const title=final.elements.title;
      const rules=[
        {id:'popup-x',kind:'range',target:'popup',metric:'x',min:p.x,max:p.x},
        {id:'popup-anchor-gap',kind:'gap',target:'trigger',other:'popup',axis:'y',min:0,max:4*1.05},
        {id:'popup-width',kind:'range',target:'popup',metric:'width',min:p.width,max:p.width},
        {id:'popup-height-envelope',kind:'range',target:'popup',metric:'height',min:0,max:p.height*1.05},
        {id:'label-natural-height',kind:'range',target:'label',metric:'height',min:label.height-0.25,max:label.height+0.25},
        {id:'body-natural-height',kind:'range',target:'body',metric:'height',min:body.height-0.25,max:body.height+0.25},
        {id:'label-natural-width',kind:'range',target:'label',metric:'width',min:label.width-0.25,max:label.width+0.25},
        {id:'label-coupled-x',kind:'relative',target:'label',other:'popup',metric:'x',min:label.x-p.x,max:label.x-p.x},
        {id:'trigger-fixed-y',kind:'range',target:'trigger',metric:'y',min:trigger.y,max:trigger.y},
        {id:'title-fixed-y',kind:'range',target:'title',metric:'y',min:title.y,max:title.y},
      ];
      const options={tolerancePx:0.75,maxFrameGapMs:50,minSamples:2};run.rules=rules;run.options=options;
      run.entrySpatial=analyzeSpatialConstraints(entry,rules,options);try {expectSpatialConstraints(entry,rules,options);run.entrySpatialAssertion='PASS';}catch(e){run.entrySpatialAssertion='FAIL';run.entrySpatialError=e.message;}
      run.entry={frames:entry.frames.length,truncated:entry.truncated,distinctIntermediateHeights:[...new Set(entry.frames.map(f=>f.elements.popup?.height).filter(h=>h>p.height*0.05&&h<p.height*0.95).map(h=>Number(h.toFixed(2))))],animationsMax:Math.max(...entry.frames.map(f=>f.elements.popup?.animations||0)),firstTime:entry.frames[0].time,lastTime:entry.frames.at(-1).time,focus:entry.focus};
      const exitRecorder=await recordMotion(page,targets,180);run.closeActionAt=await page.evaluate(()=>performance.now());await page.keyboard.press('Escape');await page.waitForTimeout(650);const exit=await exitRecorder.stop(info,`${name}-${mode}-exit`);run.exitSpatial=analyzeSpatialConstraints(exit,rules,options);try{expectSpatialConstraints(exit,rules,options);run.exitSpatialAssertion='PASS';}catch(e){run.exitSpatialAssertion='FAIL';run.exitSpatialError=e.message;}
      run.exit={frames:exit.frames.length,truncated:exit.truncated,animationsMax:Math.max(...exit.frames.map(f=>f.elements.popup?.animations||0)),focus:exit.focus,visible:await page.getByTestId('menu').isVisible()};
      await context.close();const dest=new URL(`videos-v2/${name}-${mode}.webm`,dir);await video.saveAs(dest.pathname);run.video=`videos-v2/${name}-${mode}.webm`;
      await writeFile(new URL('motion-results-v2.json',dir),JSON.stringify(output,null,2));
    }
  }catch(e){output.error={browser:name,message:e.message,stack:e.stack};}finally{await browser.close();}
}
output.completedAt=new Date().toISOString();await writeFile(new URL('motion-results-v2.json',dir),JSON.stringify(output,null,2));console.log(JSON.stringify(output.runs.map(r=>({browser:r.browser,mode:r.mode,entry:r.entrySpatialAssertion,exit:r.exitSpatialAssertion,gap:r.entrySpatial?.maxFrameGapMs,poses:r.entry?.distinctIntermediateHeights.length,reduce:r.before?.reduce})),null,2));
