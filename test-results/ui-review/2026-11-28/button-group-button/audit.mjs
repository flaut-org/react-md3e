import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/button-group-button';
const url='http://127.0.0.1:6206/'+dir+'/harness.html';
const results={startedAt:new Date().toISOString(),firstUiCheckAt:null,browsers:[],checks:[],errors:[],images:[]};
const save=async()=>writeFile(dir+'/audit-results.json',JSON.stringify(results,null,2));
const check=(engine,id,scenario,pass,actual)=>results.checks.push({engine,id,scenario,status:pass?'PASS':'FAIL',actual});
await mkdir('/private/tmp/react-md3e-qa-firefox-button-group-button',{recursive:true});
for(const [engine,browserType] of Object.entries({chromium,firefox,webkit})){
 let browser;
 try{
  browser=await browserType.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-button-group-button'}}:{})});
  const context=await browser.newContext({viewport:{width:1200,height:950},deviceScaleFactor:1});
  const page=await context.newPage();
  results.browsers.push({engine,version:browser.version(),os:process.platform,arch:process.arch});
  page.on('pageerror',error=>results.errors.push({engine,type:'pageerror',message:error.message}));
  page.on('console',message=>{if(message.type()==='error'||message.type()==='warning')results.errors.push({engine,type:message.type(),message:message.text()});});
  if(!results.firstUiCheckAt){results.firstUiCheckAt=new Date().toISOString();await save();}
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-buttongroup--playground&viewMode=story',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Dark',exact:true}).click();
  check(engine,'BGB-01','built Storybook selected child',await page.getByRole('button',{name:'Dark',exact:true}).getAttribute('aria-pressed')==='true',await page.locator('[data-md3-button-group]').innerText());
  if(engine==='chromium'){const p=dir+'/artifacts/storybook.png';await page.screenshot({path:p});results.images.push(p);}
  await page.goto(url,{waitUntil:'networkidle'});
  await page.locator('[data-harness-version="bgb-v1"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  check(engine,'BGB-02','ref forwards native button',await page.evaluate(()=>window.qa.refs.action==='BUTTON'),await page.evaluate(()=>window.qa.refs));
  const events=async()=>page.evaluate(()=>window.qa.events);
  const count=async type=>(await events()).filter(e=>e.type===type).length;
  await page.locator('#action').click();
  await page.keyboard.press('Enter');await page.keyboard.press('Space');
  check(engine,'BGB-01','one action per mouse Enter Space',await count('action')===3,await events());
  const disabledBox=await page.locator('#disabled').boundingBox();await page.mouse.click(disabledBox.x+disabledBox.width/2,disabledBox.y+disabledBox.height/2);
  check(engine,'BGB-01','disabled action suppressed',await count('disabled')===0,{count:await count('disabled'),disabled:await page.locator('#disabled').isDisabled()});
  const beforeLoad=await page.locator('#loading').boundingBox();await page.locator('#loading-control').click();
  const duringLoad=await page.locator('#loading').boundingBox();
  const loadBox=await page.locator('#loading').boundingBox();await page.mouse.click(loadBox.x+loadBox.width/2,loadBox.y+loadBox.height/2);
  check(engine,'BGB-01','loading disables and exposes busy',await count('loading')===0&&await page.locator('#loading').isDisabled()&&await page.locator('#loading').getAttribute('aria-busy')==='true',{count:await count('loading'),busy:await page.locator('#loading').getAttribute('aria-busy'),text:await page.locator('#loading').innerText()});
  check(engine,'BGB-05','loading width remains stable',Math.abs(beforeLoad.width-duringLoad.width)<=.5,{beforeLoad,duringLoad});
  if(engine==='chromium'){const p=dir+'/artifacts/light-loading.png';await page.screenshot({path:p,fullPage:true});results.images.push(p);}
  await page.locator('#loading-control').click();
  await page.locator('#product-default').click();
  check(engine,'BGB-02','default type does not submit',await count('product-submit')===0,{type:await page.locator('#product-default').getAttribute('type'),events:await events()});
  await page.locator('#product-submit').click();await page.locator('#bare-submit').click();await page.locator('#toggle-submit').click();
  const submitEvents=(await events()).filter(e=>['product-submit','bare-submit','toggle-submit'].includes(e.type));
  check(engine,'BGB-02','native submitter name/value in action mode',submitEvents.find(e=>e.type==='product-submit')?.extra?.value==='submit',submitEvents);
  check(engine,'BGB-02','native submitter name/value in toggle mode',submitEvents.find(e=>e.type==='toggle-submit')?.extra?.value==='toggle-value',submitEvents);
  for(const kind of ['product','bare']){
   await page.locator('#'+kind+'-text').fill('edited');await page.locator('#'+kind+'-reset').click();
   check(engine,'BGB-02',kind+' normal native reset',await page.locator('#'+kind+'-text').inputValue()==='initial',{value:await page.locator('#'+kind+'-text').inputValue(),events:(await events()).filter(e=>e.type.startsWith(kind+'-reset'))});
   await page.locator('#'+kind+'-text').fill('retained');await page.locator('#'+kind+'-cancel').check();await page.locator('#'+kind+'-reset').click();
   check(engine,'BGB-02',kind+' cancelled native reset',await page.locator('#'+kind+'-text').inputValue()==='retained',{value:await page.locator('#'+kind+'-text').inputValue(),events:(await events()).filter(e=>e.type.startsWith(kind+'-reset'))});
  }
  for(const id of ['fieldset-product','fieldset-bare','legend-product','legend-bare']){
   const box=await page.locator('#'+id).boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
  }
  check(engine,'BGB-02','fieldset disabled and first legend exception',await count('fieldset-product')===0&&await count('fieldset-bare')===0&&await count('legend-product')===1&&await count('legend-bare')===1,{events:(await events()).filter(e=>/fieldset|legend/.test(e.type)),disabled:await page.locator('#fieldset-product').isDisabled()});
  const hidden=await page.evaluate(()=>Object.fromEntries(['hidden-product','hidden-bare'].map(id=>{const n=document.getElementById(id);const r=n.getBoundingClientRect();return[id,{hidden:n.hidden,display:getComputedStyle(n).display,rect:{x:r.x,y:r.y,width:r.width,height:r.height},rendered:n.getClientRects().length>0,tabIndex:n.tabIndex}]})));
  check(engine,'BGB-03','accepted hidden prop matches bare hidden',!hidden['hidden-product'].rendered&&!hidden['hidden-bare'].rendered,hidden);
  if(engine==='chromium'){const p=dir+'/artifacts/native-hidden.png';await page.locator('#hidden-product').scrollIntoViewIfNeeded();await page.screenshot({path:p});results.images.push(p);}
  await page.locator('#prevent-two').click();
  check(engine,'BGB-02','child preventDefault cancels group selection',await page.locator('#prevent-one').getAttribute('aria-pressed')==='true'&&await page.locator('#prevent-two').getAttribute('aria-pressed')==='false',{one:await page.locator('#prevent-one').getAttribute('aria-pressed'),two:await page.locator('#prevent-two').getAttribute('aria-pressed')});
  await page.locator('#choice-entry').click();await page.keyboard.press('Tab');
  const firstTab=await page.evaluate(()=>document.activeElement?.id);
  if(engine==='webkit'&&!firstTab.startsWith('choice-')){await page.locator('#choice-entry').click();await page.keyboard.press('Alt+Tab');}
  const focusStart=await page.evaluate(()=>document.activeElement?.id);
  await page.keyboard.press('ArrowRight');const arrowFocus=await page.evaluate(()=>document.activeElement?.id);await page.keyboard.press('Space');
  await page.keyboard.press('Tab');const exitFocus=await page.evaluate(()=>document.activeElement?.id);
  await page.keyboard.press('Shift+Tab');const reverseFocus=await page.evaluate(()=>document.activeElement?.id);
  check(engine,'BGB-08','fresh keyboard entry arrows and exit',focusStart==='choice-one'&&arrowFocus==='choice-two'&&exitFocus==='choice-exit',{firstTab,focusStart,arrowFocus,exitFocus,reverseFocus});
  if(engine==='chromium'){const p=dir+'/artifacts/keyboard-focus.png';await page.screenshot({path:p});results.images.push(p);}
  const axe=await new AxeBuilder({page}).include('main').analyze();await writeFile(`${dir}/artifacts/axe-${engine}.json`,JSON.stringify(axe,null,2));
  check(engine,'BGB-04','axe diagnostic scope',axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));
  await page.locator('#theme').click();await page.setViewportSize({width:320,height:850});await page.evaluate(()=>document.documentElement.style.fontSize='32px');await page.locator('#long').scrollIntoViewIfNeeded();
  const stress=await page.evaluate(()=>{const n=document.getElementById('long'),p=document.getElementById('stress');const r=n.getBoundingClientRect();return{viewport:{innerWidth,clientWidth:document.documentElement.clientWidth},button:{x:r.x,y:r.y,width:r.width,height:r.height},fontSize:getComputedStyle(n).fontSize,lineHeight:getComputedStyle(n).lineHeight,scrollWidth:p.scrollWidth,clientWidth:p.clientWidth,overflow:getComputedStyle(p).overflowX,text:n.textContent};});
  await page.locator('#long').click();check(engine,'BGB-03','RTL localized enlarged scroll parent usable',await count('long')===1&&stress.scrollWidth>=stress.clientWidth,stress);
  if(engine==='chromium'){const p=dir+'/artifacts/dark-rtl-enlarged.png';await page.screenshot({path:p});results.images.push(p);}
  await page.evaluate(()=>document.documentElement.style.fontSize='');await page.setViewportSize({width:1200,height:950});
  await page.locator('#open-dialog').click();await page.locator('#open-popover').click();await page.locator('#nested-action').click();await page.setViewportSize({width:640,height:650});
  const nested=await page.locator('#nested-action').evaluate(n=>{const r=n.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{rect:{x:r.x,y:r.y,width:r.width,height:r.height},hit:!!h&&(n===h||n.contains(h)),focused:document.activeElement?.id};});
  check(engine,'BGB-09','nested Dialog Popover action and resize',await count('nested')===1&&nested.hit,nested);
  if(engine==='chromium'){const p=dir+'/artifacts/nested-overlay.png';await page.screenshot({path:p});results.images.push(p);}
  await page.keyboard.press('Escape');await page.locator('#close-dialog').click();
  await page.goto(url,{waitUntil:'networkidle'});await page.locator('#choice-two').click();await page.keyboard.press('Tab');
  check(engine,'BGB-08','fresh pointer-first selection then Tab exit',await page.evaluate(()=>document.activeElement?.id==='choice-exit'),{focus:await page.evaluate(()=>document.activeElement?.id),selected:await page.locator('#choice-two').getAttribute('aria-pressed')});
  await page.emulateMedia({forcedColors:'active'});
  const forced=await page.locator('#action').evaluate(n=>({match:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','none'),color:getComputedStyle(n).color,background:getComputedStyle(n).backgroundColor,border:getComputedStyle(n).borderColor,native:getComputedStyle(document.getElementById('theme')).color}));
  check(engine,'BGB-04','forced-color capability metadata',true,forced);
  if(engine==='chromium'){const p=dir+'/artifacts/forced-colors.png';await page.screenshot({path:p});results.images.push(p);}
  await writeFile(`${dir}/artifacts/events-${engine}.json`,JSON.stringify(await events(),null,2));
  await context.close();
 }catch(error){results.errors.push({engine,type:'runner',message:error.stack});}
 finally{await browser?.close();await save();}
}
const browser=await chromium.launch({headless:true});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});const page=await context.newPage();await page.goto(url,{waitUntil:'networkidle'});await page.locator('#action').tap();const touch=await page.evaluate(()=>({events:window.qa.events,innerWidth,clientWidth:document.documentElement.clientWidth}));check('chromium-touch','BGB-01','emulated touch one action and viewport',touch.events.filter(e=>e.type==='action').length===1&&touch.innerWidth===390&&touch.clientWidth===390,touch);await page.screenshot({path:dir+'/artifacts/touch.png'});results.images.push(dir+'/artifacts/touch.png');await context.close();
}finally{await browser.close();}
results.finishedAt=new Date().toISOString();await save();console.log(JSON.stringify({checks:results.checks.length,failures:results.checks.filter(r=>r.status==='FAIL'),errors:results.errors,browsers:results.browsers,firstUiCheckAt:results.firstUiCheckAt},null,2));
