import {chromium,firefox,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {recordMotion} from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import {analyzeSpatialConstraints} from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const out=fileURLToPath(new URL('./',import.meta.url));
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-field/harness-v2.html';
const result={startedAt:new Date().toISOString(),cases:[],console:[]};
const save=(name,data)=>writeFile(`${out}/${name}`,JSON.stringify(data,null,2));
const check=async(id,fn)=>{try{const data=await fn();result.cases.push({id,status:'PASS',data});}catch(error){result.cases.push({id,status:'FAIL',error:error.stack});}await save('followup.json',result);};
const gate=async(p,q='')=>{await p.goto(base+q,{waitUntil:'networkidle'});await p.locator('[data-harness-version="date-field-harness-v2"]').waitFor();assert.equal(await p.locator('vite-error-overlay').count(),0);await p.evaluate(()=>document.fonts.ready);return p.evaluate(()=>({version:document.querySelector('[data-harness-version]').dataset.harnessVersion,width:innerWidth,clientWidth:document.documentElement.clientWidth}));};
const snap=p=>p.evaluate(()=>({inputs:Object.fromEntries(['reset','bare'].map(id=>{const n=document.getElementById(id);return[id,{value:n.value,defaultValue:n.defaultValue}];})),form:Object.fromEntries(new FormData(document.getElementById('dates'))),events:window.qa.events}));
const adapter={outputDir:out,outputPath:name=>`${out}/${name}`,attach:async()=>{}};
for(const [name,type]of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 await mkdir('/private/tmp/react-md3e-qa-firefox-date-field',{recursive:true});
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-date-field'}}:{})});
 try{
 const ctx=await browser.newContext({viewport:{width:1000,height:600}}),p=await ctx.newPage();p.on('pageerror',e=>result.console.push({name,error:e.message}));
 for(const mode of ['none','capture','react'])await check(`reset-discrimination-${name}-${mode}`,async()=>{
  await gate(p,`?case=reset&cancel=${mode}`);await p.locator('#reset').fill('03/10/2024');await p.locator('#bare').fill('03/10/2024');await p.evaluate(()=>{window.qa.events=[];});const before=await snap(p);
  if(name==='chromium'&&mode==='capture')await p.screenshot({path:`${out}/reset-discrimination-before.png`,animations:'allow'});
  await p.locator('#reset-button').click();await p.waitForTimeout(100);const after=await snap(p);await save(`reset-discrimination-${name}-${mode}.json`,{before,after});
  if(name==='chromium'&&mode==='capture')await p.screenshot({path:`${out}/reset-discrimination-after.png`,animations:'allow'});
  assert.equal(after.events.find(e=>e.type==='finalReset').defaultPrevented,mode!=='none');
  assert.equal(after.inputs.bare.value,mode==='none'?'02/29/2024':'03/10/2024');
  assert.equal(after.inputs.reset.value,after.inputs.bare.value);return {before,after};
 });
 await check(`forced-colors-control-${name}`,async()=>{
  await gate(p,'?case=motion');await p.emulateMedia({forcedColors:'active'});await p.evaluate(()=>{for(const mode of ['auto','none']){const b=document.createElement('button');b.id='fc-'+mode;b.style.cssText=`background:rgb(0,128,0);color:rgb(255,0,0);forced-color-adjust:${mode}`;b.textContent=mode;document.body.append(b);}});
  const data=await p.evaluate(()=>({matches:matchMedia('(forced-colors:active)').matches,supports:CSS.supports('forced-color-adjust','auto'),controls:Object.fromEntries(['auto','none'].map(x=>{const s=getComputedStyle(document.querySelector('#fc-'+x));return[x,{background:s.backgroundColor,color:s.color}];})),fieldOutline:getComputedStyle(document.querySelector('fieldset')).borderColor}));
  await p.locator('#motion').click();if(name==='chromium')await p.screenshot({path:`${out}/forced-colors.png`,animations:'allow'});await p.emulateMedia({forcedColors:'none'});return data;
 });
 if(name==='chromium'){
  await check('nested-integration-rerun',async()=>{
   await gate(p,'?case=nested&scheme=dark&brand=forest');await p.getByRole('button',{name:'Open dialog'}).click();await p.locator('#nested').fill('03/10/2024');await p.getByRole('button',{name:'Details',exact:true}).click();await p.locator('#popover-date').click();await p.locator('#popover-date').pressSequentially('02292024');assert.equal(await p.locator('#popover-date').inputValue(),'02/29/2024');await p.screenshot({path:`${out}/nested-popover.png`,animations:'allow'});await p.keyboard.press('Escape');await p.getByRole('button',{name:'Close dialog'}).click();return{closed:await p.getByRole('button',{name:'Open dialog'}).isVisible()};
  });
  await check('native-submit-clear-keyboard-controlled-reset',async()=>{
   await gate(p);await p.getByRole('button',{name:'Submit',exact:true}).click();assert.equal(await p.evaluate(()=>window.qa.events.filter(e=>e.type==='submit').length),0);
   await p.locator('#required').fill('02/29/2024');await p.getByRole('button',{name:'Submit',exact:true}).click();assert.equal(await p.evaluate(()=>window.qa.events.filter(e=>e.type==='submit').length),1);
   await p.locator('#entry').click();await p.locator('#entry').pressSequentially('02292024');await p.keyboard.press('Tab');await p.keyboard.press('Space');assert.equal(await p.locator('#entry').inputValue(),'mm/dd/yyyy');assert.equal(await p.evaluate(()=>document.activeElement.id),'entry');
   const clear=await p.evaluate(()=>window.qa.events.filter(e=>e.id==='entry'&&e.type==='change').at(-1));assert.equal(clear.context.source,'clear');
   await p.locator('#echo').fill('03/10/2024');await p.locator('#reset-button').click();assert.equal(await p.locator('#echo').inputValue(),'03/10/2024');return {clear,echo:await p.locator('#echo').inputValue()};
  });
  await check('shared-TextField-presentation-controls',async()=>{
   await gate(p);const hidden=await p.evaluate(()=>Object.fromEntries(['hidden-date','hidden-native'].map(id=>{const n=document.getElementById(id),r=n.getBoundingClientRect();return[id,{hidden:n.hidden,display:getComputedStyle(n).display,rect:{width:r.width,height:r.height},rendered:n.getClientRects().length}];})));
   await p.locator('#bounded').fill('02/31/2024');const colors=async()=>p.locator('#bounded').evaluate(n=>{const c=n.closest('[data-md3-text-field]');return{invalid:n.getAttribute('aria-invalid'),focused:n===document.activeElement,error:c.dataset.error,label:getComputedStyle(c.querySelector('label')).color,outline:getComputedStyle(c.querySelector('fieldset')).borderColor};});const focused=await colors();await p.locator('#before').click();await p.waitForTimeout(500);const blurred=await colors();await p.locator('#bounded').click();await p.waitForTimeout(500);const focusedSettled=await colors();await p.locator('#bounded').locator('..').screenshot({path:`${out}/focused-invalid-palette.png`,animations:'allow'});
   await gate(p,'?case=narrow&dir=rtl&scheme=light&scale=2');await p.setViewportSize({width:320,height:568});await p.locator('#narrow').click();const narrow=await p.evaluate(()=>{const n=document.querySelector('#narrow'),c=n.closest('[data-md3-field-container]');const r=n=>{const b=n.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom};};return{input:r(n),label:r(c.querySelector('label')),leading:r(c.querySelector('[data-md3-field-leading]')),trailing:r(c.querySelector('[data-md3-field-trailing]')),container:r(c),font:getComputedStyle(n).fontSize};});await p.screenshot({path:`${out}/narrow-overlap-controls.png`,animations:'allow'});
   await save('shared-presentation-controls.json',{hidden,focused,blurred,focusedSettled,narrow});return {hidden,focused,blurred,focusedSettled,narrow};
  });
  await check('RSC-framework-response',async()=>{
   const r=await p.request.get('http://127.0.0.1:3100/date-pickers',{headers:{RSC:'1'}});const text=await r.text();const data={status:r.status(),contentType:r.headers()['content-type'],hasServerDate:text.includes('Server date'),hasDateFieldClientReference:text.includes('DateField'),clientReferenceExcerpt:text.match(/.{0,120}DateField.{0,120}/)?.[0]};await save('rsc-response-metadata.json',data);assert.ok(data.contentType.includes('text/x-component'));assert.equal(data.hasServerDate,true);return data;
  });
 }
 await ctx.close();
 if(name==='chromium'){
  const mctx=await browser.newContext({viewport:{width:800,height:500},reducedMotion:'reduce',recordVideo:{dir:out,size:{width:800,height:500}}}),mp=await mctx.newPage();
  await check('reduced-motion-cadence-control',async()=>{
   await gate(mp,'?case=motion');await mp.locator('#before').click();await mp.waitForTimeout(150);const recorder=await recordMotion(mp,{container:'[data-md3-field-container]',label:'[data-md3-field-label]',neighbor:'#neighbor'});await mp.locator('#motion').click();await mp.waitForTimeout(400);await mp.locator('#after').click();await mp.waitForTimeout(400);const d=await recorder.stop(adapter,'reduced-motion-control');const i=d.frames[0].elements;const rules=[{id:'container',kind:'range',target:'container',metric:'y',min:i.container.y,max:i.container.y},{id:'label',kind:'relative',target:'label',other:'container',metric:'y',min:-12,max:28},{id:'neighbor',kind:'relative',target:'neighbor',other:'container',metric:'y',min:i.neighbor.y-i.container.y,max:i.neighbor.y-i.container.y}];const analysis=analyzeSpatialConstraints(d,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});await save('reduced-motion-control-analysis.json',analysis);assert.equal(analysis.samplingAdequate,true);assert.equal(analysis.violations.length,0);return analysis;
  });const video=mp.video();await mp.close();await mctx.close();await video.saveAs(`${out}/reduced-motion-control.webm`);await video.delete();
 }
 }finally{await browser.close();}
}
result.finishedAt=new Date().toISOString();await save('followup.json',result);console.log(JSON.stringify({cases:result.cases.map(({id,status,error})=>({id,status,error:error?.split('\n')[0]})),console:result.console},null,2));
