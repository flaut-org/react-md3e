import {chromium,firefox,webkit} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const dir=new URL('./',import.meta.url);const rows=[];
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-submenu/harness-v2.html';
const focus=p=>p.evaluate(()=>({text:document.activeElement?.textContent,id:document.activeElement?.id,role:document.activeElement?.getAttribute('role')}));
const visible=async(p,id)=>(await p.getByTestId(id).count())>0&&await p.getByTestId(id).isVisible();
const pause=p=>p.waitForTimeout(550);
async function run(b,engine,name,query,fn,opts={}){
 const c=await b.newContext({viewport:{width:1000,height:800},...opts});const p=await c.newPage();p.setDefaultTimeout(7000);const row={engine,name,startedAt:new Date().toISOString(),status:'PASS'};const logs=[];
 p.on('console',m=>{if(['error','warning'].includes(m.type()))logs.push({type:m.type(),text:m.text()});});p.on('pageerror',e=>logs.push({type:'pageerror',text:e.message}));
 try{await p.goto(base+query,{waitUntil:'networkidle'});await p.locator('[data-harness-version=harness-v2]').waitFor();await p.evaluate(()=>document.fonts.ready);row.result=await fn(p);}catch(e){row.status='ERROR';row.error=e.message;await p.screenshot({path:new URL(`artifacts/${engine}-${name}-v2-error.png`,dir).pathname}).catch(()=>{});}row.console=logs;await c.close();rows.push(row);await writeFile(new URL('followup-results-v2.json',dir),JSON.stringify(rows,null,2));console.log(engine,name,row.status);
}
for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
 const b=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-submenu'}}:{})});
 try{
 await run(b,engine,'keyboard-rest','',async p=>{
  await p.locator('#before').focus();await p.keyboard.press('Tab');const tabEntry=await focus(p);let optionTab;
  if(engine==='webkit'&&tabEntry.id!=='opener'){await p.locator('#before').focus();await p.keyboard.press('Alt+Tab');optionTab=await focus(p);}
  await p.locator('#opener').press('ArrowDown');await pause(p);const tr=p.getByRole('menuitem',{name:'Share',exact:true});assert.equal((await focus(p)).text,'Share');
  await p.keyboard.press('ArrowRight');await pause(p);const expanded=await tr.getAttribute('aria-expanded');assert.equal((await focus(p)).text,'Copy link');assert(await visible(p,'child'));
  const childName=await p.getByTestId('child').ariaSnapshot();const native=await p.evaluate(()=>({refSame:window.qa.popup()===document.querySelector('[data-testid=child]'),id:window.qa.popup().id,title:window.qa.popup().title,data:window.qa.popup().dataset.qaNative}));
  await p.keyboard.press('End');assert.equal((await focus(p)).text,'Zebra command');await p.keyboard.press('Home');assert.equal((await focus(p)).text,'Copy link');await p.keyboard.press('z');assert.equal((await focus(p)).text,'Zebra command');await p.keyboard.press('ArrowUp');assert.equal((await focus(p)).text,'Export');await p.keyboard.press('ArrowDown');assert.equal((await focus(p)).text,'Zebra command');
  await p.keyboard.press('ArrowLeft');await pause(p);assert(!await visible(p,'child'));assert.equal((await focus(p)).text,'Share');await p.keyboard.press('Space');await pause(p);assert(await visible(p,'child'));assert.equal((await focus(p)).text,'Copy link');
  await p.getByRole('menuitem',{name:'Export',exact:true}).press('ArrowRight');await pause(p);assert(await visible(p,'grandchild'));assert.equal((await focus(p)).text,'PDF document');await p.keyboard.press('Escape');await pause(p);assert(!await visible(p,'grandchild'));assert(await visible(p,'child'));assert.equal((await focus(p)).text,'Export');
  await p.keyboard.press('Home');const axe=(await new AxeBuilder({page:p}).include('[data-testid="parent"]').include('[data-testid="child"]').analyze()).violations;await p.screenshot({path:new URL(`artifacts/${engine}-keyboard-complete.png`,dir).pathname});await p.keyboard.press('Enter');await pause(p);assert(!await visible(p,'parent'));assert(!await visible(p,'child'));const events=await p.evaluate(()=>window.qa.events);assert.equal(events.filter(e=>e.action==='copy').length,1);return {tabEntry,optionTab,expanded,childName,native,axe,events,finalFocus:await focus(p)};
 });
 for(const mode of ['preventOpen','cancelOpen']){
 await run(b,engine,`hover-${mode}`,`?mode=${mode}`,async p=>{
  await p.locator('#opener').click();await pause(p);await p.getByRole('menuitem',{name:'Share',exact:true}).hover();await pause(p);
  const result={visible:await visible(p,'child'),expanded:await p.getByRole('menuitem',{name:'Share',exact:true}).getAttribute('aria-expanded'),events:await p.evaluate(()=>window.qa.events)};
  await p.screenshot({path:new URL(`artifacts/${engine}-hover-${mode}.png`,dir).pathname});return result;
 });}
 await run(b,engine,'container-late-attached','?mode=lateHost',async p=>{
  await p.evaluate(()=>window.qa.setHostVisible(true));await p.locator('#custom-host').waitFor({state:'attached'});await p.locator('#opener').press('ArrowDown');await pause(p);await p.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');await pause(p);
  const probe=()=>p.evaluate(()=>({refExists:!!window.qa.host(),contained:window.qa.host().contains(window.qa.popup()),hostScheme:getComputedStyle(window.qa.host()).colorScheme,childScheme:getComputedStyle(window.qa.popup()).colorScheme,childBackground:getComputedStyle(window.qa.popup()).backgroundColor,hostToken:getComputedStyle(window.qa.host()).getPropertyValue('--md-sys-color-surface-container-low'),hostChildCount:window.qa.host().childElementCount}));
  const first=await probe();await p.keyboard.press('Escape');await pause(p);await p.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');await pause(p);const reopened=await probe();await p.screenshot({path:new URL(`artifacts/${engine}-container-late-attached.png`,dir).pathname});return {first,reopened};
 });
 if(engine==='chromium'){
 await run(b,engine,'touch-coordinates','?density=-3',async p=>{
  assert.equal(await p.evaluate(()=>innerWidth),320);await p.locator('#opener').tap();await pause(p);await p.getByRole('menuitem',{name:'Share',exact:true}).tap();await pause(p);assert(await visible(p,'child'));const height=await p.getByTestId('copy').evaluate(e=>e.getBoundingClientRect().height);assert(height>=47.5);await p.getByTestId('copy').tap();await pause(p);assert(!await visible(p,'parent'));await p.locator('#opener').tap();await pause(p);const d=await p.getByRole('menuitem',{name:'Disabled submenu',exact:true}).boundingBox();await p.touchscreen.tap(d.x+d.width/2,d.y+d.height/2);await pause(p);assert(!await visible(p,'disabled-child'));return {actualViewport:await p.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth})),copyHeight:height,events:await p.evaluate(()=>window.qa.events)};
 },{viewport:{width:320,height:640},isMobile:true,hasTouch:true});
 await run(b,engine,'held-child-parent-close','?mode=holdOpen',async p=>{await p.locator('#opener').press('ArrowDown');await pause(p);await p.getByTestId('copy').waitFor({state:'visible'});await p.mouse.click(2,2);await pause(p);return {parent:await visible(p,'parent'),child:await visible(p,'child'),snapshot:await p.locator('body').ariaSnapshot()};});
 }
 }finally{await b.close();}
}
const b=await chromium.launch({headless:true});try{
 const c=await b.newContext({viewport:{width:1000,height:800}});const p=await c.newPage();await p.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--submenus&viewMode=story',{waitUntil:'networkidle'});await p.getByRole('button',{name:'Open menu',exact:true}).press('ArrowDown');await pause(p);await p.getByRole('menuitem',{name:'Share',exact:true}).press('ArrowRight');await pause(p);await p.screenshot({path:new URL('artifacts/storybook-shift-tab-before.png',dir).pathname});await p.keyboard.press('Shift+Tab');await pause(p);const after={menus:await p.getByRole('menu').allTextContents(),focus:await focus(p)};await p.screenshot({path:new URL('artifacts/storybook-shift-tab-after.png',dir).pathname});await p.keyboard.press('Shift+Tab');await pause(p);const second={menus:await p.getByRole('menu').allTextContents(),focus:await focus(p)};rows.push({engine:'chromium',name:'storybook-shift-tab',result:{after,second}});await c.close();
}finally{await b.close();}
await writeFile(new URL('followup-results-v2.json',dir),JSON.stringify(rows,null,2));console.log('done');
