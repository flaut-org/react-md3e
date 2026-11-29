import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=fileURLToPath(new URL('./',import.meta.url));
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-submenu/harness.html';
const output={startedAt:new Date().toISOString(),versions:{},cases:[],errors:[]};
const save=()=>writeFile(`${dir}audit-results-v1.json`,JSON.stringify(output,null,2));
const shot=(page,name)=>page.screenshot({path:`${dir}artifacts/${name}.png`,animations:'allow'});
const active=page=>page.evaluate(()=>({id:document.activeElement?.id,text:document.activeElement?.textContent,role:document.activeElement?.getAttribute('role')}));
const visible=async(page,testid)=>(await page.getByTestId(testid).count())>0 && await page.getByTestId(testid).isVisible();
const wait=page=>page.waitForTimeout(550);
const events=page=>page.evaluate(()=>window.qa.events);
const trig=page=>page.locator('[data-md3-menu-submenu-trigger]').first();
async function openRoot(page,pointer=false){if(pointer){await page.locator('#opener').click();}else{await page.locator('#opener').press('ArrowDown');} await page.getByTestId('parent').waitFor({state:'visible'});await wait(page);}
async function openChild(page,rtl=false){await trig(page).press(rtl?'ArrowLeft':'ArrowRight');await page.getByTestId('child').waitFor({state:'visible'});await wait(page);}
const geom=page=>page.evaluate(()=>{
 const data={};for(const [name,sel] of Object.entries({parent:'[data-testid=parent]',trigger:'[data-md3-menu-submenu-trigger]',child:'[data-testid=child]',copy:'[data-testid=copy]',glyph:'[data-testid=glyph]'})){
  const e=document.querySelector(sel);if(e){const s=getComputedStyle(e);data[name]={...e.getBoundingClientRect().toJSON(),color:s.color,bg:s.backgroundColor,radius:s.borderRadius,fontSize:s.fontSize,lineHeight:s.lineHeight,dir:s.direction,density:e.getAttribute('data-density'),variant:e.getAttribute('data-variant'),scrollHeight:e.scrollHeight,clientHeight:e.clientHeight};}}
 return {elements:data,viewport:{width:innerWidth,height:innerHeight,clientWidth:document.documentElement.clientWidth},bodyScrollWidth:document.documentElement.scrollWidth};
});
async function caseRun(browser,engine,name,query,fn,options={}){
 const context=await browser.newContext({viewport:{width:1000,height:800},locale:'en-US',timezoneId:'UTC',deviceScaleFactor:1,...options});
 const page=await context.newPage();page.setDefaultTimeout(8000);const consoleRows=[];
 page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleRows.push({type:m.type(),text:m.text()});});page.on('pageerror',e=>consoleRows.push({type:'pageerror',text:e.message}));
 const row={engine,name,query,startedAt:new Date().toISOString(),status:'PASS'};
 try{await page.goto(`${url}${query}`,{waitUntil:'networkidle'});await page.locator('[data-harness-version="harness-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);row.result=await fn(page,context);}catch(e){row.status='ERROR';row.error={name:e.name,message:e.message,stack:e.stack};await shot(page,`${engine}-${name}-failure`).catch(()=>{});}
 row.console=consoleRows;await context.close();output.cases.push(row);await save();console.log(engine,name,row.status);
}
for(const [engine,type] of Object.entries({chromium,firefox,webkit})){
 await mkdir(`/private/tmp/react-md3e-qa-firefox-menu-submenu`,{recursive:true});
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-submenu'}}:{})});
 output.versions[engine]=browser.version();await save();
 try{
 await caseRun(browser,engine,'keyboard','',async page=>{
  await page.locator('#before').focus();await page.keyboard.press('Tab');const tabEntry=await active(page);
  if(engine==='webkit' && tabEntry.id!=='opener'){await page.locator('#before').focus();await page.keyboard.press('Alt+Tab');}
  await openRoot(page);const trigger=trig(page);assert.equal(await trigger.getAttribute('role'),'menuitem');assert.equal(await trigger.getAttribute('aria-haspopup'),'menu');assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  await openChild(page);assert.equal(await trigger.getAttribute('aria-expanded'),'true');assert.equal((await active(page)).text,'Copy link');
  const native=await page.evaluate(()=>({id:window.qa.popup()?.id,data:window.qa.popup()?.dataset.qaNative,title:window.qa.popup()?.title,refSame:window.qa.popup()===document.querySelector('[data-testid=child]')}));assert.equal(native.refSame,true);assert.equal(native.data,'forwarded');
  await page.keyboard.press('End');assert.equal((await active(page)).text,'Zebra command');await page.keyboard.press('Home');assert.equal((await active(page)).text,'Copy link');await page.keyboard.press('z');assert.equal((await active(page)).text,'Zebra command');
  await page.keyboard.press('ArrowLeft');await wait(page);assert.equal(await visible(page,'child'),false);assert.equal((await active(page)).text,'Share');
  await page.keyboard.press('Space');await wait(page);assert.equal(await visible(page,'child'),true);assert.equal((await active(page)).text,'Copy link');
  await page.getByRole('menuitem',{name:'Export',exact:true}).press('ArrowRight');await wait(page);assert.equal(await visible(page,'grandchild'),true);assert.equal((await active(page)).text,'PDF document');await page.keyboard.press('Escape');await wait(page);assert.equal(await visible(page,'grandchild'),false);assert.equal(await visible(page,'child'),true);assert.equal((await active(page)).text,'Export');
  await page.keyboard.press('Home');const geometry=await geom(page);const axe=await new AxeBuilder({page}).include('[data-testid="parent"]').include('[data-testid="child"]').analyze();
  await shot(page,`${engine}-keyboard-open`);await page.keyboard.press('Enter');await wait(page);assert.equal(await visible(page,'parent'),false);assert.equal(await visible(page,'child'),false);const ev=await events(page);assert.equal(ev.filter(e=>e.action==='copy').length,1);
  return {tabEntry,native,geometry,axe:axe.violations,events:ev,finalFocus:await active(page)};
 });
 await caseRun(browser,engine,'pointer-tab-disabled','',async page=>{
  await openRoot(page,true);await trig(page).hover();await page.getByTestId('child').waitFor({state:'visible'});await wait(page);
  const beforeFocus=await active(page);const a=await trig(page).boundingBox();const b=await page.getByTestId('copy').boundingBox();await page.mouse.move(a.x+a.width-2,a.y+a.height/2);await page.mouse.move(b.x+10,b.y+b.height/2,{steps:12});await page.waitForTimeout(300);assert.equal(await visible(page,'child'),true);
  const hit=await page.getByTestId('copy').evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));});assert.equal(hit,true);await page.getByTestId('copy').click();await wait(page);assert.equal((await events(page)).filter(e=>e.action==='copy').length,1);
  await openRoot(page,true);await page.getByRole('menuitem',{name:'Disabled submenu',exact:true}).hover();await page.getByRole('menuitem',{name:'Disabled submenu',exact:true}).press('ArrowRight');await page.keyboard.press('Enter');await page.waitForTimeout(300);assert.equal(await visible(page,'disabled-child'),false);
  await trig(page).press('ArrowRight');await wait(page);await page.keyboard.press('Tab');await wait(page);const forward={visible:await visible(page,'parent'),focus:await active(page)};assert.equal(forward.visible,false);
  await openRoot(page,true);await trig(page).hover();await wait(page);await page.getByTestId('copy').press('Shift+Tab');await wait(page);const backward={visible:await visible(page,'parent'),focus:await active(page)};assert.equal(backward.visible,false);
  return {beforeFocus,hit,forward,backward,events:await events(page)};
 });
 await caseRun(browser,engine,'rtl-theme','?dir=rtl&dark=true&variant=vibrant&density=-3&theme=forest',async page=>{
  await openRoot(page);await openChild(page,true);const g=await geom(page);const arrow=await trig(page).locator('[data-md3-menu-arrow]').evaluate(e=>getComputedStyle(e).transform);assert.equal(g.elements.child.dir,'rtl');assert.equal(g.elements.child.variant,'vibrant');assert.equal(g.elements.child.density,'-3');assert(g.elements.child.right<=g.elements.trigger.x+0.5);assert(Math.abs(g.elements.trigger.x-g.elements.child.right-4)<=0.5);assert.equal(arrow,'matrix(-1, 0, 0, 1, 0, 0)');assert(g.elements.copy.height>=35.5);
  await shot(page,`${engine}-rtl-dark-vibrant`);await page.keyboard.press('ArrowRight');await wait(page);assert.equal(await visible(page,'child'),false);assert.equal((await active(page)).text,'Share');return {geometry:g,arrow,events:await events(page)};
 });
 if(engine==='chromium'){
  for(const mode of ['holdClosed','holdOpen','controlled','cancelOpen','preventOpen','cancelClose','preventClose','defaultOpen']){
   await caseRun(browser,engine,`state-${mode}`,`?mode=${mode}`,async page=>{
    await openRoot(page);const autoVisible=await visible(page,'child');
    if(!autoVisible){await trig(page).press('ArrowRight');await wait(page);}
    const afterOpen=await visible(page,'child');
    if(['holdClosed','cancelOpen','preventOpen'].includes(mode)){assert.equal(afterOpen,false);}else{assert.equal(afterOpen,true);await page.keyboard.press('Escape');await wait(page);assert.equal(await visible(page,'child'),['holdOpen','cancelClose','preventClose'].includes(mode));}
    const before=await events(page);if(['holdOpen','holdClosed','controlled'].includes(mode)){await page.evaluate(()=>window.qa.setOpen(true));await wait(page);await page.evaluate(()=>window.qa.setOpen(false));await wait(page);assert.deepEqual(await events(page),before);}
    return {autoVisible,afterOpen,events:await events(page),finalChild:await visible(page,'child'),focus:await active(page)};
   });
  }
  await caseRun(browser,engine,'persistence','',async page=>{
   await openRoot(page);await openChild(page);await page.getByTestId('keep-details').click();assert.equal(await page.getByTestId('keep-details').getAttribute('aria-checked'),'false');await page.keyboard.press('Escape');await wait(page);
   const closed={visible:await visible(page,'child'),childInParentSnapshot:(await page.getByTestId('parent').ariaSnapshot()).includes('Copy link'),focus:await active(page)};assert.equal(closed.visible,false);assert.equal(closed.childInParentSnapshot,false);
   await openChild(page);assert.equal(await page.getByTestId('keep-details').getAttribute('aria-checked'),'false');return {closed,events:await events(page)};
  });
  await caseRun(browser,engine,'dispose','?keep=false',async page=>{
   await openRoot(page);await openChild(page);await page.getByTestId('keep-details').click();await page.keyboard.press('Escape');await wait(page);const unmounted=await page.getByTestId('child').count()===0;assert.equal(unmounted,true);await openChild(page);assert.equal(await page.getByTestId('keep-details').getAttribute('aria-checked'),'true');return {unmounted};
  });
  await caseRun(browser,engine,'override','?variant=vibrant&density=-3&override=true&named=true',async page=>{
   await openRoot(page);await openChild(page);const g=await geom(page);assert.equal(g.elements.child.variant,'standard');assert.equal(g.elements.child.density,'-1');assert.equal(await page.getByTestId('child').getAttribute('aria-label'),'Sharing commands');return g;
  });
  await caseRun(browser,engine,'native-hidden','?hidden=true',async page=>{await openRoot(page);await trig(page).press('ArrowRight');await wait(page);return {childVisible:await visible(page,'child'),bareVisible:await page.locator('#bare-hidden').isVisible(),expanded:await trig(page).getAttribute('aria-expanded'),hidden:await page.getByTestId('child').getAttribute('hidden')};});
  await caseRun(browser,engine,'constrained','?mode=constrained',async page=>{
   await openRoot(page);await openChild(page);const g=await geom(page);const hit=await page.getByTestId('copy').evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));});assert(hit);await shot(page,`${engine}-constrained`);await page.setViewportSize({width:600,height:500});await wait(page);const resized=await geom(page);await page.getByTestId('copy').click();assert.equal((await events(page)).filter(e=>e.action==='copy').length,1);return {geometry:g,resized,hit};
  });
  await caseRun(browser,engine,'long-boundary','?mode=long&edge=right&large=true',async page=>{
   await openRoot(page);await openChild(page);const g=await geom(page);await page.keyboard.press('End');await wait(page);const last=page.getByRole('menuitem',{name:'Last command',exact:true});const r=await last.boundingBox();const hit=await last.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));});await shot(page,`${engine}-long-short`);assert(hit);await last.click();assert.equal((await events(page)).filter(e=>e.action==='long-17').length,1);return {geometry:g,last:r,hit};
  },{viewport:{width:320,height:300}});
  await caseRun(browser,engine,'nested','?mode=nested',async page=>{
   await page.locator('#dialog-opener').click();await wait(page);await openRoot(page);await openChild(page);await shot(page,`${engine}-nested`);await page.keyboard.press('Escape');await wait(page);const first={child:await visible(page,'child'),parent:await visible(page,'parent'),dialog:await page.getByRole('alertdialog').isVisible()};assert.deepEqual(first,{child:false,parent:true,dialog:true});await page.keyboard.press('Escape');await wait(page);const second={parent:await visible(page,'parent'),dialog:await page.getByRole('alertdialog').isVisible()};assert.deepEqual(second,{parent:false,dialog:true});await page.keyboard.press('Escape');await wait(page);assert.equal(await page.getByRole('alertdialog').isVisible(),false);return {first,second,events:await events(page)};
  });
  for(const mode of ['earlyHost','lateHost']){
   await caseRun(browser,engine,`container-${mode}`,`?mode=${mode}`,async page=>{
    if(mode==='lateHost'){await page.evaluate(()=>window.qa.setHostVisible(true));await page.locator('#custom-host').waitFor();}
    await openRoot(page);await openChild(page);const first=await page.evaluate(()=>({contained:window.qa.host()?.contains(window.qa.popup()),hostExists:!!window.qa.host(),parent:window.qa.popup()?.parentElement?.outerHTML.slice(0,150),background:getComputedStyle(window.qa.popup()).backgroundColor}));
    await page.keyboard.press('Escape');await wait(page);await openChild(page);const reopen=await page.evaluate(()=>({contained:window.qa.host()?.contains(window.qa.popup()),background:getComputedStyle(window.qa.popup()).backgroundColor}));await shot(page,`${engine}-container-${mode}`);return {first,reopen};
   });
  }
  await caseRun(browser,engine,'touch','?density=-3',async page=>{
   assert.equal(await page.evaluate(()=>innerWidth),320);await page.locator('#opener').tap();await wait(page);await trig(page).tap();await wait(page);assert.equal(await visible(page,'child'),true);const g=await geom(page);assert(g.elements.copy.height>=47.5);await shot(page,`${engine}-touch`);await page.getByTestId('copy').tap();await wait(page);assert.equal((await events(page)).filter(e=>e.action==='copy').length,1);await page.locator('#opener').tap();await wait(page);await page.getByRole('menuitem',{name:'Disabled submenu',exact:true}).tap();assert.equal(await visible(page,'disabled-child'),false);return {geometry:g,events:await events(page)};
  },{viewport:{width:320,height:640},isMobile:true,hasTouch:true});
  await caseRun(browser,engine,'forced-colors','',async page=>{await openRoot(page);await openChild(page);const values=await page.evaluate(()=>({media:matchMedia('(forced-colors:active)').matches,support:CSS.supports('forced-color-adjust','auto'),native:getComputedStyle(document.querySelector('#native')).backgroundColor,child:getComputedStyle(document.querySelector('[data-testid=child]')).backgroundColor,focus:getComputedStyle(document.querySelector('[data-testid=copy]')).outline}));await shot(page,`${engine}-forced-colors`);return {values,axe:(await new AxeBuilder({page}).include('[data-testid="parent"]').include('[data-testid="child"]').analyze()).violations};},{forcedColors:'active'});
 }
 }finally{await browser.close();}
}
await save();console.log(JSON.stringify({versions:output.versions,cases:output.cases.length,errors:output.cases.filter(x=>x.status!=='PASS').map(x=>({name:x.name,engine:x.engine,error:x.error.message}))},null,2));
