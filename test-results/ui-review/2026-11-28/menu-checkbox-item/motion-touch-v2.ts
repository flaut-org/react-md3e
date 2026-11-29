import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root=new URL('./',import.meta.url);
const dir=new URL('artifacts/',root).pathname;
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-checkbox-item/harness.html';
const info={outputDir:dir,outputPath:(n)=>dir+n,attach:async()=>{}};
const result:any={startedAt:new Date().toISOString(),records:[]};
const browser=await chromium.launch();
try{
 for(const reducedMotion of ['no-preference','reduce'] as const){
  const context=await browser.newContext({viewport:{width:1000,height:900},reducedMotion,recordVideo:{dir,size:{width:1000,height:900}}});
  const page=await context.newPage();const video=page.video();const clockStart=Date.now();
  await page.goto(`${url}?mode=compact`);await page.locator('[data-harness-version="menu-checkbox-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
  await page.locator('#opener').click();await page.waitForTimeout(650);
  const settled=await page.evaluate(()=>{const r=(id)=>document.querySelector(id).getBoundingClientRect().toJSON();return {popup:r('#audit-menu'),item:r('#basic'),text:r('#primary-basic'),trigger:r('#opener')};});
  await page.keyboard.press('Escape');await page.waitForTimeout(600);
  const rules:any=[
    {id:'MCI-09-popup-envelope',kind:'range',target:'popup',metric:'height',min:0.001*settled.popup.height,max:1.05*settled.popup.height},
    {id:'MCI-09-popup-width',kind:'range',target:'popup',metric:'width',min:settled.popup.width,max:settled.popup.width},
    {id:'MCI-09-item-x',kind:'range',target:'item',metric:'x',min:settled.item.x,max:settled.item.x},
    {id:'MCI-09-item-width',kind:'range',target:'item',metric:'width',min:settled.item.width,max:settled.item.width},
    {id:'MCI-09-text-height',kind:'range',target:'text',metric:'height',min:settled.text.height,max:settled.text.height},
    {id:'MCI-09-text-width',kind:'range',target:'text',metric:'width',min:settled.text.width,max:settled.text.width},
    {id:'MCI-09-text-y',kind:'range',target:'text',metric:'y',min:settled.trigger.bottom-0.05*settled.popup.height-settled.text.height/2,max:settled.text.y+0.05*settled.popup.height},
    {id:'MCI-09-popup-viewport',kind:'containment',target:'popup',boundary:'viewport'}
  ];
  for(const phase of ['opening','closing','interrupted']){
   if(phase==='interrupted'){await page.waitForTimeout(550);}
   const recorder=await recordMotion(page,{popup:'#audit-menu',item:'#basic',text:'#primary-basic',other:'#initial',trigger:'#opener'},180);
   const actionVideoMs=Date.now()-clockStart;const actionPerformance=await page.evaluate(()=>performance.now());
   if(phase==='closing')await page.keyboard.press('Escape');else await page.locator('#opener').click();
   if(phase==='interrupted'){await page.waitForTimeout(65);await page.keyboard.press('Escape');}
   await page.waitForTimeout(750);
   const name=`motion-v2-${reducedMotion}-${phase}`;const data=await recorder.stop(info as any,name);const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.75,minSamples:2,maxFrameGapMs:50});
   const poses=[...new Set(data.frames.filter(f=>f.elements.popup?.rendered&&f.elements.popup?.opacity>0.01&&f.elements.popup.height<settled.popup.height-0.75).map(f=>f.elements.popup.height.toFixed(2)))];
   result.records.push({reducedMotion,phase,actionVideoMs,actionPerformance,settled,rules,spatial,frameCount:data.frames.length,intermediatePoses:poses.length,poses,videoPending:true});
  }
  await context.close();const videoPath=new URL(`artifacts/native-v2-${reducedMotion}.webm`,root).pathname;await video!.saveAs(videoPath);for(const r of result.records.filter(r=>r.reducedMotion===reducedMotion)){r.video=videoPath;r.videoPending=false;}
 }
 const mobile=await browser.newContext({viewport:{width:320,height:480},isMobile:true,hasTouch:true,deviceScaleFactor:1});const p=await mobile.newPage();await p.goto(`${url}?mode=compact&density=-3`);await p.locator('[data-harness-version="menu-checkbox-v1"]').waitFor();await p.locator('#opener').tap();await p.waitForTimeout(650);await p.locator('#basic').tap();await p.waitForTimeout(300);result.touch=await p.evaluate(()=>({viewport:innerWidth,clientWidth:document.documentElement.clientWidth,coarse:matchMedia('(pointer: coarse)').matches,checked:document.querySelector('#basic').getAttribute('aria-checked'),height:document.querySelector('#initial').getBoundingClientRect().height,events:window.qaEvents}));await p.screenshot({path:new URL('artifacts/touch-v2.png',root).pathname});await mobile.close();
 const forced=await browser.newContext({forcedColors:'active'});const fp=await forced.newPage();await fp.goto(`${url}?mode=compact`);await fp.locator('#opener').focus();await fp.keyboard.press('ArrowDown');await fp.waitForTimeout(650);result.forcedColors=await fp.evaluate(()=>({active:matchMedia('(forced-colors: active)').matches,support:CSS.supports('forced-color-adjust','none'),checkboxColor:getComputedStyle(document.querySelector('#initial')).color,background:getComputedStyle(document.querySelector('#initial')).backgroundColor,outline:getComputedStyle(document.querySelector('#basic')).outline}));await fp.screenshot({path:new URL('artifacts/forced-colors-v2.png',root).pathname});await forced.close();
}finally{await browser.close();await writeFile(new URL('motion-touch-v2-results.json',root),JSON.stringify(result,null,2));}
console.log(JSON.stringify(result.records.map(r=>({motion:r.reducedMotion,phase:r.phase,frames:r.frameCount,poses:r.intermediatePoses,spatial:r.spatial})),null,2));console.log(JSON.stringify({touch:result.touch,forcedColors:result.forcedColors},null,2));
