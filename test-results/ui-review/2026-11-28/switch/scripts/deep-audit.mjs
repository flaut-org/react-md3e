import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const base = 'test-results/ui-review/2026-11-28/switch';
const url = 'http://127.0.0.1:6206/' + base + '/harness.html';
const qa = id => `[data-qa="${id}"]`;
const out = { startedAt:new Date().toISOString(), checks:[], console:[], motion:[], videos:[] };
const save=()=>writeFile(base+'/raw/deep-results.json',JSON.stringify(out,null,2));
const run=async(name,fn)=>{try{out.checks.push({name,status:'EXECUTED',value:await fn()});}catch(e){out.checks.push({name,status:'ERROR',error:String(e),stack:e.stack});}await save();};
const adapter = name => ({ outputDir:path.resolve(base+'/raw'),outputPath:f=>path.resolve(base+'/raw/'+name+'-'+f),attach:async()=>{} });
const snapshot = page=>page.evaluate(()=>({ ...window.qa.snapshot(),form:[...new FormData(document.getElementById('audit-form'))],native:Object.fromEntries(['fieldset-native','fieldset-required-native','legend-native'].map(id=>{const n=document.querySelector(`[data-qa="${id}"]`);return[id,{checked:n.checked,disabled:n.matches(':disabled'),willValidate:n.willValidate,valueMissing:n.validity.valueMissing}];})),active:document.activeElement?.getAttribute('data-qa')}));
async function load(page,suffix=''){await page.goto(url+suffix);await page.waitForFunction(()=>window.qa?.version==='switch-v1');await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(100);}
async function mouseClick(page,id){const n=page.locator(qa(id));await n.scrollIntoViewIfNeeded();const b=await n.boundingBox();await page.mouse.click(b.x+b.width/2,b.y+b.height/2);await page.waitForTimeout(30);}
async function picture(page,name,selector){await(selector?page.locator(selector):page).screenshot({path:base+'/images/'+name+'.png',animations:'allow'});}

for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 await run(engine+':fieldset-coordinate-control',async()=>{
  await mkdir('/private/tmp/react-md3e-qa-firefox-switch',{recursive:true});
  const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-switch'}}:{})});
  const context=await browser.newContext({viewport:{width:1280,height:1000}});const page=await context.newPage();page.setDefaultTimeout(6000);
  await load(page);
  const initial=await snapshot(page);
  await mouseClick(page,'fieldset-switch');const pointer=await snapshot(page);
  await page.locator(qa('fieldset-switch')).focus();await page.keyboard.press('Space');const keyboard=await snapshot(page);
  await page.locator(qa('fieldset-native')).evaluate(n=>n.click());
  await mouseClick(page,'legend-switch');await mouseClick(page,'legend-native');const legends=await snapshot(page);
  await mouseClick(page,'fieldset-switch');
  await picture(page,engine+'-fieldset-pointer-mutated',qa('forms'));
  await page.locator(qa('toggle-fieldset')).click();const reenabled=await snapshot(page);
  await picture(page,engine+'-fieldset-reenabled',qa('forms'));
  await page.locator(qa('required')).click();
  await page.locator(qa('fieldset-required')).click();
  await page.locator(qa('fieldset-required-native')).check();
  const valid=await page.evaluate(()=>({valid:document.getElementById('audit-form').checkValidity(),state:window.qa.snapshot(),form:[...new FormData(document.getElementById('audit-form'))]}));
  await page.locator(qa('reset')).click();const reset=await snapshot(page);
  // Actual sequential focus after a normal outside control, rather than programmatic .focus alone.
  await load(page);await page.locator(qa('required')).focus();const tabStops=[];
  for(let i=0;i<5;i++){await page.keyboard.press('Tab');tabStops.push(await page.evaluate(()=>document.activeElement?.getAttribute('data-qa')));}
  await context.close();await browser.close();return{initial,pointer,keyboard,legends,reenabled,valid,reset,tabStops};
 });
}

await run('chromium:finite-motion',async()=>{
 const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:1280,height:1000},deviceScaleFactor:1,recordVideo:{dir:path.resolve(base+'/videos/motion'),size:{width:1280,height:1000}}});
 const page=await context.newPage();page.setDefaultTimeout(6000);
 for(const scheme of ['expressive','standard'])for(const rtl of [false,true]){
  await load(page,`?scheme=${scheme}&rtl=${rtl?'1':'0'}`);await page.locator(qa('plain')).focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
  for(const direction of ['on','off']){
   const name=`${scheme}-${rtl?'rtl':'ltr'}-${direction}`;
   const b=await page.locator(qa('plain')).boundingBox();
   const recorder=await recordMotion(page,{root:qa('plain'),track:qa('plain')+' [data-md3-switch-track]',handle:qa('plain')+' [data-md3-switch-handle]',layer:qa('plain')+' [data-md3-switch-position]',neighbor:qa('selected')});
   await page.keyboard.press('Space');await page.waitForTimeout(650);const recording=await recorder.stop(adapter(name),name);
   const paired={...recording,frames:recording.frames.map(f=>({...f,elements:{...f.elements,handleCenter:f.elements.handle?{x:f.elements.handle.x+f.elements.handle.width/2,y:f.elements.handle.y+f.elements.handle.height/2,width:0,height:0}:undefined,layerCenter:f.elements.layer?{x:f.elements.layer.x+f.elements.layer.width/2,y:f.elements.layer.y+f.elements.layer.height/2,width:0,height:0}:undefined}}))};
   const rules=[{id:'SW03-handle-containment',kind:'containment',target:'handle',boundary:'track'},{id:'SW03-root-x',kind:'range',target:'root',metric:'x',min:b.x,max:b.x},{id:'SW03-root-y',kind:'range',target:'root',metric:'y',min:b.y,max:b.y},{id:'SW03-track-x',kind:'relative',target:'track',other:'root',metric:'x',min:0,max:0},{id:'SW03-track-y',kind:'relative',target:'track',other:'root',metric:'y',min:8,max:8},{id:'SW03-center-x-coupled',kind:'relative',target:'handleCenter',other:'layerCenter',metric:'x',min:0,max:0},{id:'SW03-center-y-coupled',kind:'relative',target:'handleCenter',other:'layerCenter',metric:'y',min:0,max:0},{id:'SW03-layer-size',kind:'range',target:'layer',metric:'width',min:40,max:40}];
   const analysis=analyzeSpatialConstraints(paired,rules,{tolerancePx:.5,maxFrameGapMs:50,minSamples:3});
   const centers=recording.frames.filter(f=>f.elements.handle).map(f=>({time:f.time,x:f.elements.handle.x+f.elements.handle.width/2-b.x,width:f.elements.handle.width}));
   const intermediate=centers.filter(f=>f.x>16.5&&f.x<35.5);
   const summary={name,analysis,frames:recording.frames.length,intermediate:intermediate.length,minCenter:Math.min(...centers.map(f=>f.x)),maxCenter:Math.max(...centers.map(f=>f.x)),minWidth:Math.min(...centers.map(f=>f.width)),maxWidth:Math.max(...centers.map(f=>f.width)),centers};
   out.motion.push(summary);await save();
  }
 }
 // Rapid real input checks interruption/count and spatial bounds, with before-input arming.
 await load(page);await page.locator(qa('plain')).focus();
 const recorder=await recordMotion(page,{root:qa('plain'),track:qa('plain')+' [data-md3-switch-track]',handle:qa('plain')+' [data-md3-switch-handle]'});
 for(let i=0;i<6;i++){await page.keyboard.press('Space');await page.waitForTimeout(45);}
 await page.waitForTimeout(650);const rapid=await recorder.stop(adapter('rapid'),'rapid');
 out.motion.push({name:'rapid',analysis:analyzeSpatialConstraints(rapid,[{id:'SW03-rapid-contained',kind:'containment',target:'handle',boundary:'track'}],{tolerancePx:.5,maxFrameGapMs:50,minSamples:3}),state:await snapshot(page)});
 // Native intermediate images are a separate capture run; they do not contaminate cadence measurements.
 await load(page);await page.locator(qa('plain')).focus();await page.keyboard.press('Space');
 for(let i=0;i<5;i++){await page.waitForTimeout(i===0?30:40);await picture(page,`native-motion-${i}`,qa('core'));}
 // Press, direct drag and blur cancellation.
 await load(page);const root=page.locator(qa('plain'));const b=await root.boundingBox();await page.mouse.move(b.x+16,b.y+24);await page.mouse.down();await page.waitForTimeout(500);
 const press=await root.locator('[data-md3-switch-handle]').boundingBox();await picture(page,'press-handle',qa('core'));
 await page.mouse.move(b.x+26,b.y+24,{steps:4});await page.waitForTimeout(80);const direct=await root.locator('[data-md3-switch-handle]').boundingBox();const beforeRelease=await snapshot(page);
 await page.locator(qa('before')).focus();await page.mouse.up();await page.waitForTimeout(650);const blur=await snapshot(page);
 out.videos.push({motion:await page.video().path()});await context.close();await browser.close();return{press,direct,beforeRelease,blur};
});

await run('chromium:emulated-touch',async()=>{
 const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:390,height:740},isMobile:true,hasTouch:true,deviceScaleFactor:1,recordVideo:{dir:path.resolve(base+'/videos/touch'),size:{width:390,height:740}}});const page=await context.newPage();page.setDefaultTimeout(6000);await load(page);
 const viewport=await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,meta:document.querySelector('meta[name="viewport"]')?.content}));
 const root=page.locator(qa('plain'));await root.tap();const tap=await snapshot(page);
 await root.scrollIntoViewIfNeeded();let b=await root.boundingBox();const session=await context.newCDPSession(page);const x=b.x+26,y=b.y+24;
 const touch=async(type,points)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:points});
 await touch('touchStart',[{x,y}]);await touch('touchMove',[{x:x-20,y}]);const dragging=await root.evaluate(n=>({dragging:n.hasAttribute('data-dragging'),checked:n.getAttribute('aria-checked'),handle:n.querySelector('[data-md3-switch-handle]').getBoundingClientRect().toJSON()}));await touch('touchEnd',[]);await page.waitForTimeout(650);const drag=await snapshot(page);
 await touch('touchStart',[{x,y}]);await touch('touchMove',[{x:x+20,y}]);await touch('touchCancel',[]);await page.waitForTimeout(650);const cancel=await snapshot(page);
 const scroll=page.locator(qa('scroll'));await scroll.scrollIntoViewIfNeeded();b=await scroll.boundingBox();const sx=b.x+26,sy=b.y+24;
 const beforeScroll=await page.locator(qa('scroll-parent')).evaluate(n=>n.scrollTop);
 await touch('touchStart',[{x:sx,y:sy}]);for(let i=1;i<=6;i++){await touch('touchMove',[{x:sx,y:sy-i*12}]);await page.waitForTimeout(20);}await touch('touchEnd',[]);await page.waitForTimeout(300);
 const afterScroll=await page.locator(qa('scroll-parent')).evaluate(n=>n.scrollTop),vertical=await snapshot(page);
 await picture(page,'touch-mobile',qa('layout'));out.videos.push({touch:await page.video().path()});await context.close();await browser.close();return{viewport,tap,dragging,drag,cancel,beforeScroll,afterScroll,vertical};
});

await run('chromium:production-server-hydration-stream',async()=>{
 const browser=await chromium.launch({headless:true});const errors=[];
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:1280,height:1000}});const page=await context.newPage();const response=await page.goto('http://127.0.0.1:3100/switches');const server=await page.getByRole('switch').evaluateAll(nodes=>nodes.map(n=>({name:n.getAttribute('aria-label'),state:n.getAttribute('aria-checked'),width:n.getBoundingClientRect().width,handle:n.querySelector('[data-md3-switch-handle]')?.getBoundingClientRect().width})));await picture(page,'production-js-disabled');await context.close();
 const hydrated=await browser.newContext({viewport:{width:1280,height:1000}});const p=await hydrated.newPage();p.on('pageerror',e=>errors.push(String(e)));await p.goto('http://127.0.0.1:3100/switches');await p.getByRole('switch',{name:'Server notifications',exact:true}).click();const checked=await p.getByRole('switch',{name:'Server notifications',exact:true}).getAttribute('aria-checked');await p.goto('http://127.0.0.1:3100/streaming');const streamed=await p.getByRole('switch',{name:'Streamed notifications'}).getAttribute('aria-checked');await picture(p,'production-streamed-switch');await hydrated.close();await browser.close();return{status:response.status(),server,checked,streamed,errors};
});
await save();console.log(JSON.stringify({checks:out.checks.map(({name,status,error})=>({name,status,error})),motion:out.motion.map(({centers,...x})=>x),videos:out.videos},null,2));
