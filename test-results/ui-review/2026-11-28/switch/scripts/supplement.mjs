import { chromium,firefox,webkit } from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {recordMotion} from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const base='test-results/ui-review/2026-11-28/switch',url='http://127.0.0.1:6206/'+base+'/harness.html',q=id=>`[data-qa="${id}"]`;
const out={startedAt:new Date().toISOString(),cases:[],motion:[],validation:[]};
const adapter=name=>({outputDir:path.resolve(base+'/raw'),outputPath:f=>path.resolve(base+'/raw/'+name+'-'+f),attach:async()=>{}});
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-switch',{recursive:true});
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-switch'}}:{})});
 const context=await browser.newContext({viewport:{width:1280,height:1000},recordVideo:{dir:path.resolve(base+'/videos/supplement-'+engine),size:{width:1280,height:1000}}});const page=await context.newPage();page.setDefaultTimeout(6000);
 const load=async()=>{await page.goto(url);await page.waitForFunction(()=>window.qa?.version==='switch-v1');await page.evaluate(()=>document.fonts.ready);};
 for(const blur of [false,true]){
  await load();const root=page.locator(q('plain'));const b=await root.boundingBox();const x=b.x+26,y=b.y+24;
  const recorder=await recordMotion(page,{root:q('plain'),track:q('plain')+' [data-md3-switch-track]',handle:q('plain')+' [data-md3-switch-handle]'});
  await page.mouse.move(x,y);await page.mouse.down();await page.waitForTimeout(100);await page.mouse.move(x+4,y,{steps:4});await page.waitForTimeout(100);
  const during=await root.evaluate(n=>({dragging:n.hasAttribute('data-dragging'),offset:n.style.getPropertyValue('--_switch-drag-offset'),checked:window.qa.inputs.plain.checked}));
  if(blur){await page.keyboard.press('Tab');}
  const beforeRelease=await root.evaluate(n=>({dragging:n.hasAttribute('data-dragging'),active:document.activeElement?.getAttribute('data-qa'),checked:window.qa.inputs.plain.checked}));
  await page.mouse.up();await page.waitForTimeout(600);const recording=await recorder.stop(adapter(engine+'-small-'+blur),'drag');
  const analysis=analyzeSpatialConstraints(recording,[{id:'SW03-small-contained',target:'handle',kind:'containment',boundary:'track'},{id:'SW03-small-root-x',target:'root',kind:'range',metric:'x',min:b.x,max:b.x}],{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});
  const after=await root.evaluate(n=>({checked:window.qa.inputs.plain.checked,logs:[...window.qa.logs],active:document.activeElement?.getAttribute('data-qa')}));
  out.cases.push({engine,blur,dx:4,during,beforeRelease,after,analysis});
  await root.screenshot({path:base+'/images/'+engine+'-small-drag-blur-'+blur+'.png'});
 }
 for(const reduced of [false,true]){
  await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});await load();const root=page.locator(q('plain'));await root.focus();
  const recorder=await recordMotion(page,{root:q('plain'),track:q('plain')+' [data-md3-switch-track]',handle:q('plain')+' [data-md3-switch-handle]'});
  await page.keyboard.press('Space');await page.waitForTimeout(650);const recording=await recorder.stop(adapter(engine+'-'+reduced),'toggle');
  const analysis=analyzeSpatialConstraints(recording,[{id:'SW03-cross-contained',target:'handle',kind:'containment',boundary:'track'}],{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});
  const first=recording.frames[0].elements.root;const centers=recording.frames.map(f=>f.elements.handle.x+f.elements.handle.width/2-first.x);
  out.motion.push({engine,reduced,analysis,frames:recording.frames.length,intermediate:centers.filter(x=>x>16.5&&x<35.5).length,centers});
 }
 await page.emulateMedia({reducedMotion:'no-preference'});await load();await page.locator(q('submit')).click();
 out.validation.push({engine,active:await page.evaluate(()=>({tag:document.activeElement.tagName,qa:document.activeElement.getAttribute('data-qa'),id:document.activeElement.id,role:document.activeElement.getAttribute('role'),type:document.activeElement.type,checked:window.qa.inputs.required.checked,validity:window.qa.inputs.required.validity.valueMissing,rootFocused:document.activeElement===window.qa.roots.required,rootFocusVisible:window.qa.roots.required.matches(':focus-visible')}))});
 await page.locator(q('forms')).screenshot({path:base+'/images/'+engine+'-required-submit-focus.png'});
 await context.close();await browser.close();
}
await writeFile(base+'/raw/supplement-results.json',JSON.stringify(out,null,2));
console.log(JSON.stringify({cases:out.cases,motion:out.motion.map(({centers,...x})=>x),validation:out.validation},null,2));
