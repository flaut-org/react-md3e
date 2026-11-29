import { chromium, firefox, webkit, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints, expectSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root=path.resolve('test-results/ui-review/2026-11-28/tooltip/motion-control');await mkdir(root,{recursive:true});
const results=[];
for(const [engineName,engine] of Object.entries({chromium})) {
 await mkdir('/private/tmp/react-md3e-qa-firefox-tooltip',{recursive:true});
 const browser=await engine.launch({headless:true,...(engineName==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tooltip'}}:{})});
 for(const reduced of [false,true])for(const scheme of ['expressive','standard'])for(const variant of ['plain','rich']){
  const name=engineName+'-'+variant+'-'+scheme+'-'+(reduced?'reduced':'normal');if(!['chromium-rich-expressive-normal','chromium-plain-standard-normal','chromium-rich-standard-normal','chromium-rich-expressive-reduced','chromium-rich-standard-reduced'].includes(name))continue;const dir=path.join(root,name);await mkdir(dir,{recursive:true});
  const context=await browser.newContext({viewport:{width:640,height:480},reducedMotion:reduced?'reduce':'no-preference'});const page=await context.newPage();
  const row={name,engine:engineName,version:browser.version(),reduced,scheme,variant};results.push(row);
  try {
   await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tooltip/harness-v2.html?variant='+variant+'&motion='+scheme);await expect(page.locator('[data-harness-version]')).toHaveAttribute('data-harness-version','tooltip-v2');await page.evaluate(()=>document.fonts.ready);
   const trigger=await page.locator('#trigger').boundingBox();const adapter={outputDir:dir,outputPath:(f)=>path.join(dir,f),attach:async()=>{}};
   const recorder=await recordMotion(page,{popup:'[data-testid="tip"]',positioner:'div[data-side]:has(> [data-testid="tip"])',trigger:'#trigger',headline:'[data-md3-tooltip-headline]',body:'[data-md3-tooltip-body]',action:'#action-one'});
   await page.locator('#trigger').hover();await page.waitForTimeout(1450);row.exitStart=await page.evaluate(()=>performance.now());await page.locator('#outside').hover();await page.waitForTimeout(950);
   const recording=await recorder.stop(adapter,'entry-exit');
   const rules=[{id:'TT-13-viewport',kind:'containment',target:'popup',boundary:'viewport'},{id:'TT-13-left-gutter',kind:'range',target:'popup',metric:'x',min:8,max:632},{id:'TT-13-right-gutter',kind:'range',target:'popup',metric:'right',min:8,max:632},{id:'TT-13-top-gutter',kind:'range',target:'popup',metric:'y',min:8,max:472},{id:'TT-13-bottom-gutter',kind:'range',target:'popup',metric:'bottom',min:8,max:472},{id:'TT-13-anchor-x',kind:'range',target:'trigger',metric:'x',min:trigger.x-0.5,max:trigger.x+0.5},{id:'TT-13-anchor-y',kind:'range',target:'trigger',metric:'y',min:trigger.y-0.5,max:trigger.y+0.5},variant==='plain'?{id:'TT-13-gap',kind:'gap',target:'popup',other:'trigger',axis:'y',min:3,max:1000}:{id:'TT-13-gap',kind:'gap',target:'trigger',other:'popup',axis:'y',min:3,max:1000}];
   if(variant==='rich'){rules.push({id:'TT-13-action-contained',kind:'containment',target:'action',boundary:'popup'},{id:'TT-13-headline-contained',kind:'containment',target:'headline',boundary:'popup'},{id:'TT-13-body-contained',kind:'containment',target:'body',boundary:'popup'});}
   const options={tolerancePx:1,maxFrameGapMs:50,minSamples:5};row.spatial=analyzeSpatialConstraints(recording,rules,options);await writeFile(path.join(dir,'spatial.json'),JSON.stringify({rules,options,result:row.spatial},null,2));
   try{expectSpatialConstraints(recording,rules,options);row.spatialAssertion='PASS';}catch(e){row.spatialAssertion='FAIL';row.spatialError=String(e.stack);}
   const frames=recording.frames.filter(f=>f.elements.popup?.rendered && f.elements.popup.visibility!=='hidden');const poses=frames.filter(f=>f.elements.popup.opacity>0&&f.elements.popup.opacity<1);const scales=frames.map(f=>({time:f.time,width:f.elements.popup.width,height:f.elements.popup.height,opacity:f.elements.popup.opacity,animations:f.elements.popup.animations,transform:f.elements.popup.transform}));row.entryIntermediate=poses.filter(f=>f.time<row.exitStart).length;row.exitIntermediate=poses.filter(f=>f.time>=row.exitStart).length;row.triggerMaxDelta=Math.max(...recording.frames.map(f=>Math.max(Math.abs(f.elements.trigger.x-trigger.x),Math.abs(f.elements.trigger.y-trigger.y))));row.frames=recording.frames.length;row.visibleSamples=frames.length;row.intermediateOpacitySamples=poses.length;row.uniqueWidths=[...new Set(frames.filter(f=>f.elements.popup.opacity>0).map(f=>f.elements.popup.width.toFixed(2)))];row.runningSamples=frames.filter(f=>f.elements.popup.animations>0).length;row.finalPopupCount=await page.locator('[data-testid="tip"]').count();await writeFile(path.join(dir,'poses.json'),JSON.stringify(scales,null,2));
   row.interpolation=reduced?(row.runningSamples===0?'PASS':'FAIL'):(row.uniqueWidths.length>=3&&row.entryIntermediate>=3&&row.exitIntermediate>=3?'PASS':'UNVERIFIED');
  }catch(e){row.error=String(e.stack);}
  await context.close();await writeFile(path.join(root,'results.json'),JSON.stringify(results,null,2));console.log(name+' '+row.spatialAssertion+' interpolation='+row.interpolation);
 }
 await browser.close();
}
