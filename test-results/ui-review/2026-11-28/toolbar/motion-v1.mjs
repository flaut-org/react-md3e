import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const root='test-results/ui-review/2026-11-28/toolbar';
const browser=await chromium.launch();
const results=[];
const adapter={outputDir:path.resolve(root),outputPath:name=>path.resolve(root,name),attach:async()=>{}};
const url='http://127.0.0.1:6206/'+root+'/harness-v1.html?';
const selector={pane:'[data-testid="pane"]',root:'[data-testid="subject"]',controls:'[data-md3-toolbar-controls]',surface:'[data-md3-toolbar-surface]',fab:'[data-testid="fab"]',primary:'[data-testid="primary"]',sentinel:'[data-testid="sentinel"]'};
async function ready(page,q){await page.goto(url+q,{waitUntil:'networkidle'});await page.waitForSelector('[data-harness-version="toolbar-v1"]');assert.equal(await page.locator('vite-error-overlay').count(),0);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(200);}
async function record(page,name,action,rules){const before=await page.evaluate(()=>({time:performance.now(),real:Date.now()}));const rec=await recordMotion(page,selector);await action();await page.waitForTimeout(650);const data=await rec.stop(adapter,name);const spatial=analyzeSpatialConstraints(data,rules,{tolerancePx:0.5,maxFrameGapMs:100,minSamples:2});const poses=[...new Set(data.frames.map(f=>f.elements.fab?.width??f.elements.surface?.width).filter(Number.isFinite).map(v=>Number(v.toFixed(2))))];const out={name,before,spatial,frames:data.frames.length,truncated:data.truncated,distinctPoses:poses,first:data.frames[0],last:data.frames.at(-1),focus:data.focus};results.push(out);await fs.writeFile(root+'/motion-v1-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify({name,frames:data.frames.length,gap:spatial.maxFrameGapMs,violations:spatial.violations.length,distinctPoses:poses.length}));return data;}
try{
 for(const config of [{name:'embedded-expressive',q:'scene=motion',reducedMotion:'no-preference'},{name:'fab-expressive',q:'scene=motion&fab=1',reducedMotion:'no-preference'},{name:'vertical-fab-expressive',q:'scene=motion&fab=1&vertical=1',reducedMotion:'no-preference'},{name:'fab-standard',q:'scene=motion&fab=1&scheme=standard',reducedMotion:'no-preference'},{name:'fab-reduced',q:'scene=motion&fab=1',reducedMotion:'reduce'}]){
  const context=await browser.newContext({viewport:{width:1000,height:800},deviceScaleFactor:1,reducedMotion:config.reducedMotion,recordVideo:{dir:root+'/videos',size:{width:1000,height:800}}});
  const page=await context.newPage();await ready(page,config.q);
  const sentinel=await page.locator('[data-testid="sentinel"]').boundingBox();const vertical=config.q.includes('vertical=1');
  const rules=[{id:'surface-pane',kind:'containment',target:'surface',boundary:'pane'},{id:'root-pane',kind:'containment',target:'root',boundary:'pane'},{id:'sentinel-cross-axis',kind:'range',target:'sentinel',metric:vertical?'x':'y',min:vertical?sentinel.x:sentinel.y,max:vertical?sentinel.x:sentinel.y}];
  if(config.q.includes('fab=1'))rules.push({id:'fab-root',kind:'containment',target:'fab',boundary:'root'},{id:'surface-fab-gap',kind:'gap',target:'surface',other:'fab',axis:vertical?'y':'x',min:0,max:8});
  else rules.push({id:'primary-root',kind:'containment',target:'primary',boundary:'root'});
  await record(page,config.name+'-collapse',()=>page.getByRole('button',{name:'Toggle toolbar'}).click(),rules);
  await record(page,config.name+'-expand',()=>page.getByRole('button',{name:'Toggle toolbar'}).click(),rules);
  await record(page,config.name+'-interrupt',async()=>{await page.getByRole('button',{name:'Toggle toolbar'}).click();await page.waitForTimeout(85);await page.getByRole('button',{name:'Toggle toolbar'}).click();},rules);
  const image=`${root}/${config.name}-resting.png`;await page.screenshot({path:image,animations:'allow'});
  const video=page.video();await page.close();await context.close();await video.saveAs(root+'/'+config.name+'.webm');
 }
 for(const placement of ['top','bottom','start','end']){
  const context=await browser.newContext({viewport:{width:1000,height:800},recordVideo:{dir:root+'/videos',size:{width:1000,height:800}}});const page=await context.newPage();await ready(page,'scene=scroll&behavior=hide&placement='+placement+'&width=500');const box=await page.locator('[data-md3-toolbar-controls]').boundingBox();const primaryAxis=['top','bottom'].includes(placement)?'y':'x';const base=box[primaryAxis];const extent=box[primaryAxis==='y'?'height':'width'];const isStart=['top','start'].includes(placement);const rules=[{id:'outward-envelope',kind:'range',target:'controls',metric:primaryAxis,min:isStart?base-extent-16:base-16,max:isStart?base+16:base+extent+16}];
  await record(page,'hide-'+placement+'-out',()=>page.getByTestId('scroller').evaluate(e=>e.scrollTop=100),rules);
  await record(page,'hide-'+placement+'-in',()=>page.getByTestId('scroller').evaluate(e=>e.scrollTop=0),rules);
  const video=page.video();await page.close();await context.close();await video.saveAs(root+'/hide-'+placement+'.webm');
 }
}finally{await browser.close();}
