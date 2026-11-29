import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion, captureFrames } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';

const dir=path.resolve('test-results/ui-review/2026-11-28/app-bar');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/app-bar/harness.html';
const results={startedAt:new Date().toISOString(),browsers:{},checks:[],observations:[],errors:[],images:[],motion:[]};
await mkdir(path.join(dir,'images'),{recursive:true});
await mkdir(path.join(dir,'raw'),{recursive:true});
await mkdir(path.join(dir,'video'),{recursive:true});
const save=async(name,data)=>writeFile(path.join(dir,name),JSON.stringify(data,null,2));
const check=(id,pass,detail)=>{results.checks.push({id,status:pass?'PASS':'FAIL',detail});console.log(JSON.stringify({id,status:pass?'PASS':'FAIL',detail}));};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function state(page){return page.evaluate(()=>{
 const rect=n=>{if(!n)return null;const b=n.getBoundingClientRect();return{x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,bottom:b.bottom};};
 const get=s=>document.querySelector(s);
 const bar=get('#bar')||get('[data-md3-app-bar]');
 if(!bar)return {missing:true,text:document.body.innerText.slice(0,200)};
 const style=getComputedStyle(bar);
 const keys={bar,frame:bar.parentElement,row:bar.querySelector('[data-md3-app-bar-row]'),label:bar.querySelector('[data-md3-app-bar-label]'),title:bar.querySelector('[data-md3-app-bar-title]'),subtitle:bar.querySelector('[data-md3-app-bar-subtitle]'),nav:bar.querySelector('[data-md3-app-bar-navigation]'),actions:bar.querySelector('[data-md3-app-bar-actions]'),search:bar.querySelector('[data-md3-app-bar-search]'),searchSurface:bar.querySelector('[data-md3-search-bar]'),panel:get('#panel'),content:get('#content'),contentReference:get('#content-reference'),other:get('#other')};
 const boxes=Object.fromEntries(Object.entries(keys).map(([k,v])=>[k,rect(v)]));
 const texts=[...bar.querySelectorAll('h1,[data-md3-app-bar-subtitle]')].flatMap(n=>{const r=document.createRange();r.selectNodeContents(n);return[...r.getClientRects()].map(b=>({text:n.textContent,x:b.x,y:b.y,right:b.right,bottom:b.bottom,width:b.width,height:b.height}));});
 const controls=[...bar.querySelectorAll('button,input')].map(n=>({id:n.id,label:n.getAttribute('aria-label'),...rect(n),hit:(()=>{const b=n.getBoundingClientRect();const h=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);return !!h&&(h===n||n.contains(h));})()}));
 const colorProps=['--md-sys-color-surface','--md-sys-color-surface-container','--md-sys-color-surface-container-highest','--md-sys-color-on-surface','--md-sys-color-on-surface-variant'];
 return{version:document.documentElement.dataset.harnessVersion,boxes,texts,controls,attrs:Object.fromEntries([...bar.attributes].filter(a=>a.name.startsWith('data-')).map(a=>[a.name,a.value])),styles:{background:style.backgroundColor,color:style.color,shadow:style.boxShadow,position:style.position,transition:style.transition,font:getComputedStyle(keys.title||bar).font,colors:Object.fromEntries(colorProps.map(p=>[p,style.getPropertyValue(p)]))},scroll:{panel:get('#panel')?.scrollTop,panelHeight:get('#panel')?.scrollHeight,other:get('#other')?.scrollTop,window:scrollY},active:document.activeElement?.id,titleCount:document.querySelectorAll('#single-title').length,events:window.auditEvents||[],viewport:{innerWidth,innerHeight,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,rootFont:getComputedStyle(document.documentElement).fontSize}};
});}
async function ready(page,url){await page.goto(url,{waitUntil:'domcontentloaded'});await page.waitForSelector('[data-harness-version="app-bar-v1"]');await page.evaluate(()=>document.fonts.ready);if(!url.includes('case=gallery'))await page.waitForFunction(()=>{const b=document.querySelector('#bar');return b&& (b.dataset.scrollBehavior==='none'||b.dataset.scrollReady==='true');});await wait(180);}
async function image(page,name,element){const p=path.join(dir,'images',name+'.png');await (element?page.locator(element):page).screenshot({path:p,animations:'allow'});results.images.push('test-results/ui-review/2026-11-28/app-bar/images/'+name+'.png');}
async function record(page,name,action,mode='exit'){
 const before=await state(page); const E=before.boxes.frame.height;
 const selectors={bar:'#bar',frame:'#bar > ..',nav:'#nav',action:'#increment',label:'[data-md3-app-bar-label]',title:'[data-md3-app-bar-title]',panel:'#panel',content:'#content',reference:'#content-reference'};
 selectors.frame='[data-md3-app-bar-scroll-frame]';
 const recorder=await recordMotion(page,selectors,600);
 const adapter={outputDir:path.join(dir,'raw'),outputPath:n=>path.join(dir,'raw',n),attach:async()=>{}};
 await action(adapter);
 const data=await recorder.stop(adapter,name);
 const rules=[{id:'AB05-frame-height',kind:'range',target:'frame',metric:'height',min:E,max:E},{id:'AB06-inline-left',kind:'relative',target:'bar',other:'frame',metric:'x',min:0,max:0},{id:'AB06-inline-right',kind:'relative',target:'bar',other:'frame',metric:'right',min:0,max:0},{id:'AB06-attachment',kind:'relative',target:'bar',other:'frame',metric:'y',min:mode==='enter'?-64:0,max:0},{id:'AB06-nav-containment',kind:'containment',target:'nav',boundary:'bar'},{id:'AB06-action-containment',kind:'containment',target:'action',boundary:'bar'},{id:'AB06-label-containment',kind:'containment',target:'label',boundary:'bar'},{id:'AB05-content-reference',kind:'relative',target:'reference',other:'content',metric:'y',min:before.boxes.contentReference.y-before.boxes.content.y,max:before.boxes.contentReference.y-before.boxes.content.y}];
 const analysis=analyzeSpatialConstraints(data,rules,{tolerancePx:.5,minSamples:2,maxFrameGapMs:100});
 const heights=[...new Set(data.frames.map(f=>f.elements.bar?.height).filter(x=>x!==undefined).map(x=>Math.round(x*100)/100))];
 const mid=heights.filter(h=>h>64.5&&h<E-.5);
 results.motion.push({name,rules,analysis,frames:data.frames.length,distinctHeights:heights,intermediatePoses:mid.length,before,after:await state(page)});
 await save('raw/'+name+'-analysis.json',results.motion.at(-1));
 console.log(JSON.stringify({motion:name,frames:data.frames.length,maxGap:analysis.maxFrameGapMs,samplingAdequate:analysis.samplingAdequate,violations:analysis.violations.length,intermediatePoses:mid.length}));
 return results.motion.at(-1);
}
async function runEngine(name,type){
 const ff='/private/tmp/react-md3e-qa-firefox-app-bar';if(name==='firefox')await mkdir(ff,{recursive:true});
 const browser=await type.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ff}}:{});
 results.browsers[name]=browser.version(); console.log('BROWSER '+name+' '+browser.version());
 const context=await browser.newContext({viewport:{width:900,height:760},deviceScaleFactor:1,locale:'en-US',recordVideo:{dir:path.join(dir,'video',name),size:{width:900,height:760}}});
 const page=await context.newPage();
 page.on('console',m=>{if(['error','warning'].includes(m.type()))results.errors.push({browser:name,type:m.type(),text:m.text(),url:page.url()});});
 page.on('pageerror',e=>results.errors.push({browser:name,type:'pageerror',text:e.message,url:page.url()}));
 try {
 if(name==='chromium'){
  await save('raw/first-ui-check.json',{at:new Date().toISOString(),url:'http://127.0.0.1:6106/iframe.html?id=components-appbar--with-subtitle'});
  const index=await (await page.request.get('http://127.0.0.1:6106/index.json')).json();
  const entries=Object.values(index.entries).filter(x=>x.title==='Components/AppBar');await save('raw/storybook-index.json',entries);
  for(const id of ['components-appbar--with-subtitle','components-appbar--search-app-bar','components-appbar--collapsing']){
   await page.goto('http://127.0.0.1:6106/iframe.html?id='+id,{waitUntil:'domcontentloaded'});await page.waitForSelector('[data-md3-app-bar]');await page.evaluate(()=>document.fonts.ready);await image(page,'storybook-'+id);results.observations.push({scenario:id,headers:await page.locator('[data-md3-app-bar]').count()});
  }
  await ready(page,base+'?case=gallery');await image(page,name+'-variants-gallery');
  const gallery=await page.locator('[data-md3-app-bar]').evaluateAll(ns=>ns.map(n=>({variant:n.dataset.variant,subtitle:n.dataset.hasSubtitle,box:n.getBoundingClientRect().toJSON(),row:n.querySelector('[data-md3-app-bar-row]').getBoundingClientRect().toJSON()})));await save('raw/gallery.json',gallery);
  check('AB01-minimum-heights',gallery.every(n=>n.box.height>=({small:64,mediumFlexible:n.subtitle==='true'?136:112,largeFlexible:n.subtitle==='true'?152:120,search:64}[n.variant])-.5),gallery);
 }
 await ready(page,base);const initialState=await state(page);await image(page,name+'-expanded');
 check(name+'-AB01-header-once',initialState.titleCount===1&&initialState.boxes.bar.height>=151.5,initialState);
 const normal=await record(page,name+'-normal-partial-settle',async adapter=>{await page.mouse.move(480,260);await page.mouse.wheel(0,28);await captureFrames(page,adapter,name+'-partial-frame',7,2);await wait(650);});
 check(name+'-AB05-exit-spatial',normal.analysis.samplingAdequate&&normal.analysis.violations.length===0,{analysis:normal.analysis,intermediatePoses:normal.intermediatePoses});
 await page.mouse.wheel(0,300);await wait(650);const collapsed=await state(page);await image(page,name+'-collapsed');
 check(name+'-AB04-collapse',Math.abs(collapsed.boxes.bar.height-64)<=.5&&collapsed.titleCount===1,collapsed);
 const y=collapsed.boxes.frame.y+collapsed.boxes.bar.height+12;const x=collapsed.boxes.frame.x+300;
 const hit=await page.evaluate(({x,y})=>{const n=document.elementFromPoint(x,y);return {tag:n?.tagName,id:n?.id};},{x,y});await page.mouse.click(x,y);const afterHit=await state(page);check(name+'-AB08-frame-transparent',afterHit.events.filter(x=>x.type==='content-click').length===1,{hit,events:afterHit.events});
 await page.locator('#increment').click();check(name+'-AB08-single-action',(await state(page)).events.filter(x=>x.type==='increment').length===1,(await state(page)).events);
 await page.locator('#options').click();await page.getByRole('button',{name:'Popover action',exact:true}).click();await image(page,name+'-nested-popover');await page.keyboard.press('Escape');
 await page.locator('#after-button').focus();await page.locator('#panel').evaluate(n=>n.scrollTop=0);await wait(650);
 const returnState=await state(page);check(name+'-AB04-expand-at-start',Math.abs(returnState.boxes.bar.height-initialState.boxes.bar.height)<=1,returnState);
 await page.getByLabel('Behavior',{exact:true}).selectOption('pinned');await page.mouse.move(480,260);await page.mouse.wheel(0,280);await wait(500);const pin=await state(page);check(name+'-AB04-pinned',Math.abs(pin.boxes.bar.height-initialState.boxes.bar.height)<=1&&pin.attrs['data-scrolled']==='true',pin);
 await page.getByLabel('Surface override').selectOption('false');await wait(350);const over=await state(page);check(name+'-AB03-explicit-false',over.attrs['data-scrolled']==='false',over);await image(page,name+'-surface-override');
 await ready(page,base+'?b=enterAlways');
 const enter=await record(page,name+'-enter-hide-return',async adapter=>{await page.mouse.move(480,260);await page.mouse.wheel(0,450);await wait(450);await page.screenshot({path:path.join(dir,'images',name+'-hidden.png'),animations:'allow'});await page.mouse.wheel(0,-40);await captureFrames(page,adapter,name+'-enter-frame',5,2);await wait(600);},'enter');
 check(name+'-AB06-enter-spatial',enter.analysis.samplingAdequate&&enter.analysis.violations.length===0,enter.analysis);
 await page.mouse.wheel(0,350);await wait(500);const hidden=await state(page);await page.locator('#refcheck').focus();await page.keyboard.press('Tab');await wait(100);const focus=await state(page);await image(page,name+'-focus-reveal');check(name+'-AB07-tab-reveals',focus.active==='nav'&&focus.controls.find(x=>x.id==='nav')?.hit&&focus.boxes.bar.bottom>focus.boxes.panel.y,{hidden,focus});
 await page.mouse.move(480,260);await page.mouse.wheel(0,200);await wait(350);const focusedScroll=await state(page);check(name+'-AB07-focus-preserves-visible',focusedScroll.controls.find(x=>x.id==='nav')?.hit,focusedScroll);
 await ready(page,base+'?target=other');const extStart=await state(page);await page.mouse.move(480,260);await page.mouse.wheel(0,250);await wait(500);const unselected=await state(page);await page.locator('#other').evaluate(n=>n.scrollTop=300);await wait(500);const selected=await state(page);check(name+'-AB04-explicit-target',Math.abs(unselected.boxes.bar.height-extStart.boxes.bar.height)<=1&&Math.abs(selected.boxes.bar.height-64)<=.5,{extStart,unselected,selected});
 await page.getByLabel('Target',{exact:true}).selectOption('panel');await page.locator('#panel').evaluate(n=>n.scrollTop=0);await wait(500);const switched=await state(page);await page.locator('#other').evaluate(n=>n.scrollTop=0);await wait(500);const old=await state(page);check(name+'-AB04-old-target-cleanup',Math.abs(switched.boxes.bar.height-old.boxes.bar.height)<=1&&old.boxes.bar.height>100,{switched,old});
 await page.getByLabel('Behavior',{exact:true}).selectOption('none');await page.locator('#increment').click();await page.getByLabel('Behavior',{exact:true}).selectOption('exitUntilCollapsed');check(name+'-AB07-state-survives-switch',(await state(page)).events.filter(x=>x.type==='increment').length===1,(await state(page)).events);
 await page.setViewportSize({width:320,height:700});await ready(page,base+'?width=320&dir=rtl&align=center&title=long');const narrow=await state(page);await image(page,name+'-narrow-rtl-expanded');
 check(name+'-AB02-rtl-overflow',narrow.viewport.scrollWidth<=narrow.viewport.clientWidth+1,narrow);
 await page.mouse.move(160,300);await page.mouse.wheel(0,400);await wait(700);const narrowCollapsed=await state(page);await image(page,name+'-narrow-rtl-collapsed');
 await page.setViewportSize({width:700,height:360});await wait(500);const resize=await state(page);await image(page,name+'-landscape-resize');results.observations.push({scenario:name+'-resize',narrow,narrowCollapsed,resize});
 await page.setViewportSize({width:320,height:700});await ready(page,base+'?width=320&dir=rtl&align=center&title=long&font=32&tall=1');const enlarged=await state(page);await image(page,name+'-enlarged-tall');check(name+'-AB02-enlarged-overflow',enlarged.viewport.scrollWidth<=enlarged.viewport.clientWidth+1,enlarged);
 await page.mouse.move(160,350);await page.mouse.wheel(0,500);await wait(700);await image(page,name+'-enlarged-tall-collapsed');results.observations.push({scenario:name+'-enlarged',expanded:enlarged,collapsed:await state(page)});
 await page.setViewportSize({width:900,height:760});await ready(page,base+'?mode=dark&brand=1');await image(page,name+'-dark-brand');const dark=await state(page);results.observations.push({scenario:name+'-dark',state:dark});
 await page.emulateMedia({forcedColors:'active'});await image(page,name+'-forced-colors');results.observations.push({scenario:name+'-forced-colors',state:await state(page)});await page.emulateMedia({forcedColors:'none'});
 await ready(page,base+'?v=search&b=enterAlways&sub=1');const searchStart=await state(page);await image(page,name+'-search');await page.getByRole('combobox',{name:'Search journeys'}).click();await page.getByRole('dialog').waitFor();await page.getByRole('combobox',{name:'Search journeys'}).last().fill('Kyiv');await image(page,name+'-search-open');await page.keyboard.press('Escape');await wait(600);const searchReturn=await state(page);check(name+'-AB10-search-query',await page.getByRole('combobox',{name:'Search journeys'}).first().inputValue()==='Kyiv'&&searchReturn.boxes.bar.height<=64.5,{searchStart,searchReturn});
 await page.locator('#after-button').focus();await page.mouse.move(480,260);await page.mouse.wheel(0,400);await wait(600);await page.locator('#refcheck').focus();await page.keyboard.press('Tab');await page.keyboard.press('Tab');const searchFocus=await state(page);results.observations.push({scenario:name+'-search-focus',state:searchFocus});
 if(name==='chromium'){
  await ready(page,base);const axe=await new AxeBuilder({page}).include('#bar').analyze();await save('raw/axe-chromium.json',axe);check('AB12-axe-appbar',axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
  await page.locator('#refcheck').click();results.observations.push({scenario:'ref-forwarding',state:await state(page)});
  for(const pos of ['static','relative','absolute','fixed']){await ready(page,base+'?position='+pos+'&b=none&transform=1');results.observations.push({scenario:'position-'+pos,state:await state(page)});await image(page,'chromium-position-'+pos);}
  await ready(page,base+'?custom=1&b=exitUntilCollapsed');await page.getByLabel('Custom title input').fill('Custom state survives');await page.locator('#after-button').focus();await page.mouse.move(480,260);await page.mouse.wheel(0,350);await wait(600);check('AB07-custom-input-state',await page.getByLabel('Custom title input').inputValue()==='Custom state survives',await state(page));
 }
 await page.emulateMedia({reducedMotion:'reduce'});await ready(page,base);const reduced=await record(page,name+'-reduced-partial',async()=>{await page.mouse.move(480,260);await page.mouse.wheel(0,28);await wait(500);await image(page,name+'-reduced-settled');});check(name+'-AB06-reduced-spatial',reduced.analysis.samplingAdequate&&reduced.analysis.violations.length===0,reduced.analysis);
 }catch(e){results.errors.push({browser:name,type:'script-error',text:e.stack,url:page.url()});console.log(name+' ERROR '+e.stack);await image(page,name+'-error').catch(()=>{});}
 finally{await save('raw/audit-progress.json',results);await context.close();await browser.close();}
}
for(const [name,type] of Object.entries({chromium,firefox,webkit})){try{await runEngine(name,type);}catch(e){results.errors.push({browser:name,type:'launch-error',text:e.stack});console.log(name+' LAUNCH '+e.message);}}
results.finishedAt=new Date().toISOString();await save('raw/audit-results.json',results);console.log('FINISHED '+results.finishedAt);
