import {chromium} from 'playwright';
import {writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints,expectSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir='test-results/ui-review/2026-11-28/date-range-field';
const base='http://127.0.0.1:6206/'+dir+'/harness-v1.html';
await mkdir(`${dir}/videos`,{recursive:true});
const browser=await chromium.launch({headless:true});const results=[];
const adapter={outputDir:dir,outputPath:n=>join(dir,n),attach:async()=>{}};
for(const reducedMotion of ['no-preference','reduce']){
for(const variant of ['outlined','filled']){
const context=await browser.newContext({viewport:{width:1000,height:650},reducedMotion,recordVideo:{dir:`${dir}/videos`,size:{width:1000,height:650}}});
const pageCreatedAt=Date.now();const page=await context.newPage();const consoleErrors=[];page.on('pageerror',e=>consoleErrors.push(e.message));
const name=`motion-${variant}-${reducedMotion}`;let result={name,reducedMotion,variant};
try{
await page.goto(base+`?mode=motion&variant=${variant}`);await page.locator('[data-harness-version="drf-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);
const gate=await page.evaluate(()=>({marker:qa.version,width:innerWidth,overlay:!!document.querySelector('vite-error-overlay')}));if(gate.marker!=='drf-v1'||gate.width!==1000||gate.overlay){throw Error('Invalid harness gate');}
await page.waitForTimeout(500);
const selectors={host:'[data-motion-host]',field:'[data-qa-field="motion"] [data-md3-date-entry]',container:'[data-qa-field="motion"] [data-md3-field-container]',input:'[data-qa-field="motion"] input[type=text]',label:'[data-qa-field="motion"] label',clear:'[data-qa-field="motion"] button'};
const initial=await page.evaluate(sel=>Object.fromEntries(Object.entries(sel).map(([k,v])=>{const r=document.querySelector(v).getBoundingClientRect();return[k,{x:r.x,y:r.y,width:r.width,height:r.height}];})),selectors);
const inputY=initial.input.y-initial.container.y;
const rules=[{id:'field-in-host',kind:'containment',target:'field',boundary:'host'},{id:'input-in-field',kind:'containment',target:'input',boundary:'field'},{id:'clear-in-field',kind:'containment',target:'clear',boundary:'field'},{id:'label-x-left',kind:'relative',target:'label',other:'container',metric:'x',min:0,max:560},{id:'label-x-right',kind:'relative',target:'label',other:'container',metric:'right',min:-560,max:0},{id:'label-y-envelope',kind:'relative',target:'label',other:'container',metric:'y',min:-24,max:56},{id:'input-stable-y',kind:'relative',target:'input',other:'container',metric:'y',min:inputY,max:inputY},{id:'label-clear-gap',kind:'gap',target:'label',other:'clear',axis:'x',min:0,max:560}];
const recorder=await recordMotion(page,selectors,360);
const focusAt={nodeMs:Date.now(),videoOffsetGuess:(Date.now()-pageCreatedAt)/1000,browserMs:await page.evaluate(()=>performance.now())};
await page.locator(selectors.input).click();await page.waitForTimeout(650);const blurAt={videoOffsetGuess:(Date.now()-pageCreatedAt)/1000,browserMs:await page.evaluate(()=>performance.now())};await page.getByLabel('After sentinel').click();await page.waitForTimeout(650);
// A second entry is interrupted through real input before settling.
await page.locator(selectors.input).click();await page.waitForTimeout(60);await page.getByLabel('After sentinel').click();await page.waitForTimeout(650);
const recording=await recorder.stop(adapter,name);const analysis=analyzeSpatialConstraints(recording,rules,{tolerancePx:0.5,minSamples:2,maxFrameGapMs:50});let assertion='PASS';try{expectSpatialConstraints(recording,rules,{tolerancePx:0.5,minSamples:2,maxFrameGapMs:50});}catch(e){assertion=e.message;}
const labelFrames=recording.frames.filter(f=>f.elements.label?.rendered).map(f=>({time:f.time,x:f.elements.label.x,y:f.elements.label.y,width:f.elements.label.width,height:f.elements.label.height,animations:f.elements.label.animations}));
const distinctPoses=[...new Set(labelFrames.map(f=>[f.x,f.y,f.width,f.height].map(v=>v.toFixed(2)).join(',')))];
result={...result,gate,initial,rules,focusAt,blurAt,analysis,assertion,distinctPoses:distinctPoses.length,labelFrames,consoleErrors};
await page.screenshot({path:`${dir}/${name}-final.png`});
}catch(e){result.error=e.stack;}
const video=page.video();await context.close();result.video=await video.path();results.push(result);
}
}
await browser.close();await writeFile(`${dir}/motion-analysis-v1.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results.map(({name,analysis,assertion,distinctPoses,video,error,focusAt})=>({name,analysis,assertion,distinctPoses,video,error,focusAt})),null,2));
