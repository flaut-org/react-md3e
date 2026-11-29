import {chromium} from 'playwright';
import {writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const out=fileURLToPath(new URL('./',import.meta.url));
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-field/harness-v2.html';
const data={startedAt:new Date().toISOString(),cases:[]};
const save=(n,d)=>writeFile(`${out}/${n}`,JSON.stringify(d,null,2));
const check=async(id,fn)=>{try{data.cases.push({id,status:'PASS',data:await fn()});}catch(e){data.cases.push({id,status:'FAIL',error:e.stack});}await save('final-checks.json',data);};
const gate=async(p,q)=>{await p.goto(base+q,{waitUntil:'networkidle'});await p.locator('[data-harness-version="date-field-harness-v2"]').waitFor();assert.equal(await p.locator('vite-error-overlay').count(),0);await p.evaluate(()=>document.fonts.ready);};
const rects=p=>p.locator('#narrow').evaluate(n=>{const c=n.closest('[data-md3-field-container]');const r=n=>{const b=n.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom};};return{input:r(n),label:r(c.querySelector('label')),leading:r(c.querySelector('[data-md3-field-leading]')),trailing:r(c.querySelector('[data-md3-field-trailing]')),container:r(c),font:getComputedStyle(n).fontSize,focused:document.activeElement===n,value:n.value};});
const browser=await chromium.launch({headless:true});
try{
 const context=await browser.newContext({viewport:{width:320,height:568}}),page=await context.newPage();
 await check('narrow-settled-discrimination',async()=>{
  await gate(page,'?case=narrow&dir=rtl&scale=2');await page.waitForTimeout(650);const resting=await rects(page);await page.screenshot({path:`${out}/narrow-resting-settled.png`,animations:'allow'});
  await page.locator('#narrow').click();await page.waitForTimeout(650);const focused=await rects(page);await page.screenshot({path:`${out}/narrow-focused-settled.png`,animations:'allow'});
  await page.setViewportSize({width:600,height:320});await page.waitForTimeout(100);const resized=await rects(page);await page.locator('#narrow').pressSequentially('29022024');const value=await page.locator('#narrow').inputValue();assert.equal(value,'29.02.2024');await page.locator('#narrow').locator('..').getByRole('button',{name:'Clear',exact:true}).click();assert.equal(await page.locator('#narrow').inputValue(),'dd/mm/yyyy'.replaceAll('/','.'));
  await save('narrow-settled-discrimination.json',{resting,focused,resized,value});return {resting,focused,resized,value};
 });
 await check('forced-colors-settled',async()=>{
  await page.setViewportSize({width:800,height:500});await gate(page,'?case=motion');await page.emulateMedia({forcedColors:'active'});await page.locator('#motion').click();await page.waitForTimeout(650);await page.screenshot({path:`${out}/forced-colors-settled.png`,animations:'allow'});return{forced:await page.evaluate(()=>matchMedia('(forced-colors:active)').matches)};
 });
 await check('hidden-control-discrimination',async()=>{
  await page.emulateMedia({forcedColors:'none'});await page.setViewportSize({width:1000,height:760});await gate(page,'');const hidden=page.locator('#hidden-date');await hidden.scrollIntoViewIfNeeded();await page.waitForTimeout(400);await hidden.locator('..').screenshot({path:`${out}/native-hidden-rendered.png`,animations:'allow'});await hidden.click();const active=await page.evaluate(()=>document.activeElement.id);return{active,visible:await hidden.isVisible(),nativeVisible:await page.locator('#hidden-native').isVisible()};
 });
 await context.close();
 for(const reducedMotion of ['no-preference','reduce']){
  const c=await browser.newContext({viewport:{width:800,height:500},reducedMotion,recordVideo:{dir:out,size:{width:800,height:500}}}),p=await c.newPage();
  await check(`filled-motion-${reducedMotion}`,async()=>{
   await gate(p,'?case=motion&variant=filled');await p.locator('#before').click();await p.waitForTimeout(150);const r=await recordMotion(p,{container:'[data-md3-field-container]',label:'[data-md3-field-label]',neighbor:'#neighbor'});await p.locator('#motion').click();await p.waitForTimeout(600);await p.locator('#after').click();await p.waitForTimeout(600);const d=await r.stop({outputDir:out,outputPath:n=>`${out}/${n}`,attach:async()=>{}},`filled-motion-${reducedMotion}`);const i=d.frames[0].elements;
   const rules=[{id:'DF09-filled-label-contained',kind:'containment',target:'label',boundary:'container'},{id:'DF09-filled-container',kind:'range',target:'container',metric:'y',min:i.container.y,max:i.container.y},{id:'DF09-filled-neighbor',kind:'relative',target:'neighbor',other:'container',metric:'y',min:i.neighbor.y-i.container.y,max:i.neighbor.y-i.container.y}];
   const analysis=analyzeSpatialConstraints(d,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:3});const poses=[...new Set(d.frames.map(f=>f.elements.label.y.toFixed(2)))];await save(`filled-motion-analysis-${reducedMotion}.json`,{analysis,poses});assert.equal(analysis.samplingAdequate,true);assert.equal(analysis.violations.length,0);if(reducedMotion==='no-preference')assert.ok(poses.length>2);return{analysis,poses};
  });const v=p.video();await p.close();await c.close();await v.saveAs(`${out}/filled-native-${reducedMotion}.webm`);await v.delete();
 }
}finally{await browser.close();}
for(const name of ['motion-no-preference','motion-reduce','reduced-motion-control']){
 const d=JSON.parse(await readFile(`${out}/${name}.json`,'utf8'));const c=d.frames[0].elements.container;const rules=[{id:'label-inline-start',kind:'range',target:'label',metric:'x',min:c.x+8,max:c.x+c.width-8},{id:'label-inline-end',kind:'range',target:'label',metric:'right',min:c.x+8,max:c.x+c.width-8},{id:'label-block',kind:'relative',target:'label',other:'container',metric:'y',min:-12,max:28},{id:'container-width',kind:'range',target:'container',metric:'width',min:c.width,max:c.width}];const spatial=analyzeSpatialConstraints(d,rules,{tolerancePx:0.5,maxFrameGapMs:50,minSamples:3});const fonts=d.frames.map(f=>Number.parseFloat(f.elements.label.fontSize));await save(`${name}-expanded-analysis.json`,{spatial,fontRange:[Math.min(...fonts),Math.max(...fonts)],fontBoundsSatisfied:fonts.every(f=>f>=10&&f<=18)});
}
data.finishedAt=new Date().toISOString();await save('final-checks.json',data);console.log(JSON.stringify(data.cases.map(({id,status,error})=>({id,status,error:error?.split('\n')[0]})),null,2));
