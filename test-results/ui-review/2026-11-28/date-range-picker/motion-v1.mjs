import { chromium } from 'playwright';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
import fs from 'node:fs/promises';
import path from 'node:path';
const dir='test-results/ui-review/2026-11-28/date-range-picker';
const browser=await chromium.launch({headless:true});
const summaries=[];
const targets={surface:'[data-picker-modal]',header:'[data-picker-header]',actions:'[data-picker-actions]',accept:'[data-picker-actions] button:last-child',label:'#picker-host label',content:'[data-picker-content]'};
const rules=[{id:'DRP10-surface-in-viewport',kind:'containment',target:'surface',boundary:'viewport'},{id:'DRP10-header-in-surface',kind:'containment',target:'header',boundary:'surface'},{id:'DRP10-actions-in-surface',kind:'containment',target:'actions',boundary:'surface'},{id:'DRP10-accept-in-actions',kind:'containment',target:'accept',boundary:'actions'}];
const adapter={outputDir:dir,outputPath:name=>path.join(dir,name),attach:async()=>{}};
for(const reducedMotion of ['no-preference','reduce']){
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion,recordVideo:{dir:`${dir}/video`,size:{width:1440,height:1000}}});
 const page=await context.newPage();
 await page.goto(`http://127.0.0.1:6206/${dir}/harness.html?variant=modal&empty`,{waitUntil:'networkidle'});
 const version=await page.locator('[data-harness-version]').getAttribute('data-harness-version');
 if(version!=='drp-v1'||await page.locator('vite-error-overlay').count())throw Error('invalid harness');
 async function capture(name,action,customRules=rules){
   const recorder=await recordMotion(page,targets,300);await page.waitForTimeout(40);await action();await page.waitForTimeout(1000);
   const data=await recorder.stop(adapter,`${reducedMotion}-${name}-motion`);
   const analysis=analyzeSpatialConstraints(data,customRules,{tolerancePx:0.5,maxFrameGapMs:100,minSamples:2});
   const poses={};for(const key of Object.keys(targets)){const es=data.frames.map(f=>f.elements[key]).filter(e=>e?.rendered);poses[key]={samples:es.length,geometryPoses:new Set(es.map(e=>[e.x,e.y,e.width,e.height].map(v=>v.toFixed(3)).join(','))).size,opacityPoses:new Set(es.map(e=>e.opacity.toFixed(3))).size,runningSamples:es.filter(e=>e.animations>0).length};}
   summaries.push({reducedMotion,name,frames:data.frames.length,truncated:data.truncated,analysis,poses});
 }
 const label=await page.locator('#picker-host label').boundingBox();
 await capture('modal-open',()=>page.getByRole('button',{name:/Choose date range/}).click(),[...rules,{id:'DRP10-label-stable',kind:'range',target:'label',metric:'y',min:label.y,max:label.y}]);
 await page.screenshot({path:`${dir}/${reducedMotion}-motion-open-endpoint.png`});
 await capture('mode-input',()=>page.getByRole('button',{name:'Switch to text input'}).click());
 await capture('mode-calendar',()=>page.getByRole('button',{name:'Switch to calendar'}).click());
 await capture('next-window',()=>page.getByRole('button',{name:'Next months'}).click());
 await capture('modal-close',()=>page.getByRole('button',{name:'Cancel',exact:true}).click());
 await page.goto(`http://127.0.0.1:6206/${dir}/harness.html?variant=docked&empty&confirm`,{waitUntil:'networkidle'});
 await capture('docked-open',()=>page.getByRole('button',{name:/Choose date range/}).click(),rules.filter(r=>!r.id.includes('header')));
 await capture('docked-close',()=>page.keyboard.press('Escape'),rules.filter(r=>!r.id.includes('header')));
 const video=page.video();await context.close();await video.saveAs(`${dir}/${reducedMotion}-native-motion.webm`);
}
await browser.close();await fs.writeFile(`${dir}/motion-summary.json`,JSON.stringify(summaries,null,2));console.log(JSON.stringify(summaries.map(s=>({mode:s.reducedMotion,name:s.name,frames:s.frames,adequate:s.analysis.samplingAdequate,maxGap:s.analysis.maxFrameGapMs,violations:s.analysis.violations.length,poses:s.poses.surface})),null,2));
