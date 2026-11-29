import {chromium,firefox,webkit} from 'playwright';
import{writeFile}from'node:fs/promises';
import path from'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tabs/harness.html';
const out=[];
for(const[engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tabs'}}:{})});
 const context=await browser.newContext({viewport:{width:960,height:760}});const page=await context.newPage();const row={engine,keyboard:[],layout:[],direction:[],geometry:[],forcedColors:{}};
 const open=async(q)=>{await page.goto(`${base}?${q}`);await page.locator('[data-harness-version=tabs-v1]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(300);};
 const focus=()=>page.evaluate(()=>{const n=document.activeElement;return{tag:n?.tagName,id:n?.getAttribute('data-testid'),role:n?.getAttribute('role'),label:n?.getAttribute('aria-label'),tablist:n?.closest('[role=tablist]')?.getAttribute('data-testid'),tabs:[...document.querySelectorAll('[role=tab]')].map(t=>({id:t.getAttribute('data-testid'),tabindex:t.tabIndex,selected:t.getAttribute('aria-selected')}))};});
 try{
 for(const first of['pointer','keyboard']){
  await open('case=motion');await page.getByTestId('before').click();
  if(first==='pointer'){await page.getByTestId('motion-tab-1').click();}else{await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');}
  const steps=[{action:'entry',focus:await focus()}];
  for(const key of['ArrowRight','Enter',engine==='webkit'?'Alt+Tab':'Tab',engine==='webkit'?'Alt+Shift+Tab':'Shift+Tab',engine==='webkit'?'Alt+Shift+Tab':'Shift+Tab']){await page.keyboard.press(key);steps.push({action:key,focus:await focus()});}
  row.keyboard.push({first,steps});
 }
 // Native macOS keyboard-preference comparison, including ordinary Tab and Option+Tab.
 await open('case=native');await page.getByTestId('before').click();const ordinary=[];for(let i=0;i<3;i++){await page.keyboard.press('Tab');ordinary.push(await focus());}await page.getByTestId('before').click();await page.keyboard.press('Alt+Tab');row.nativeKeyboard={ordinary,optionTab:await focus()};
 for(const initialDir of['ltr','rtl']){
  await open(`case=direction&initialDir=${initialDir}`);const next=initialDir==='ltr'?'rtl':'ltr';await page.getByTestId('toggle-dir').click();
  await page.getByTestId('inherited-tab-0').click();await page.keyboard.press(next==='rtl'?'ArrowLeft':'ArrowRight');const inherited=await focus();
  await page.getByTestId('explicit-tab-0').click();await page.keyboard.press(next==='rtl'?'ArrowLeft':'ArrowRight');const explicit=await focus();await page.waitForTimeout(650);
  const image=`images/${engine}-live-${initialDir}-to-${next}-settled.png`;await page.screenshot({path:path.join(dir,image)});row.direction.push({initialDir,next,inherited,explicit,image});
 }
 await page.setViewportSize({width:320,height:680});
 for(const large of[false,true]){
  await open(`case=layout&rtl=1&large=${large?'1':'0'}`);const before=await page.evaluate(()=>({x:scrollX,y:scrollY}));await page.getByTestId('scroll-tab-0').click();await page.keyboard.press('End');await page.keyboard.press('Enter');await page.waitForTimeout(700);
  const geometry=await page.getByTestId('scroll').evaluate(n=>{const list=n.querySelector('[role=tablist]'),tab=n.querySelector('[aria-selected=true]'),r=list.getBoundingClientRect(),s=tab.getBoundingClientRect();return{list:r.toJSON(),tab:s.toJSON(),excessLeft:r.x-s.x,excessRight:s.right-r.right,scrollLeft:list.scrollLeft,scrollWidth:list.scrollWidth,clientWidth:list.clientWidth,font:getComputedStyle(tab).fontSize,pageX:scrollX,pageY:scrollY,hit:(()=>{const e=document.elementFromPoint(Math.min(r.right-4,Math.max(r.x+4,s.x+s.width/2)),s.y+s.height/2);return e?.closest('[role=tab]')?.getAttribute('data-testid');})()};});
  await page.setViewportSize({width:700,height:500});await page.waitForTimeout(200);const resized=await page.getByTestId('scroll').boundingBox();row.layout.push({large,before,geometry,resized});await page.setViewportSize({width:320,height:680});
 }
 await page.setViewportSize({width:960,height:760});
 for(const variant of['primary','secondary']){
  await open(`case=motion&variant=${variant}`);const g=await page.getByTestId('motion').evaluate(n=>{const list=n.querySelector('[role=tablist]'),indicator=n.querySelector('[data-md3-tab-indicator]'),tab=n.querySelector('[aria-selected=true]'),label=tab.querySelector('[data-md3-tab-label]');return{list:list.getBoundingClientRect().toJSON(),indicator:indicator.getBoundingClientRect().toJSON(),tab:tab.getBoundingClientRect().toJSON(),label:label.getBoundingClientRect().toJSON(),color:getComputedStyle(tab).color,bg:getComputedStyle(list).backgroundColor,indicatorColor:getComputedStyle(indicator).backgroundColor};});row.geometry.push({variant,...g});
 }
 await page.emulateMedia({forcedColors:'active'});await open('case=motion');await page.evaluate(()=>{for(const adjustment of['auto','none']){const button=document.createElement('button');button.textContent=`Native ${adjustment}`;button.id=`forced-${adjustment}`;button.style.cssText=`color:rgb(1,2,3);background-color:rgb(220,20,60);forced-color-adjust:${adjustment}`;document.querySelector('main').append(button);}});
 row.forcedColors=await page.evaluate(()=>({matches:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','auto'),controls:['auto','none'].map(id=>{const s=getComputedStyle(document.querySelector(`#forced-${id}`));return{id,color:s.color,background:s.backgroundColor,adjust:s.getPropertyValue('forced-color-adjust')};}),indicator:getComputedStyle(document.querySelector('[data-md3-tab-indicator]')).backgroundColor}));await page.screenshot({path:path.join(dir,`images/${engine}-forced-colors-control.png`)});
 }finally{await context.close();await browser.close();out.push(row);await writeFile(path.join(dir,'raw/investigation-results.json'),JSON.stringify(out,null,2));console.log(`${engine}: investigation retained`);}
}
// Real Next RSC/client composition and static SSR presentation with JavaScript disabled.
const browser=await chromium.launch({headless:true});const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:960,height:760}});const page=await context.newPage();await page.goto('http://127.0.0.1:3100/tabs');const ssr=await page.getByTestId('server-tabs').evaluate(n=>({selected:[...n.querySelectorAll('[aria-selected=true]')].map(t=>t.textContent),streamed:!!n.querySelector('[data-testid=streamed-tab-content]'),tabFont:getComputedStyle(n.querySelector('[role=tab]')).fontSize,tabHeight:n.querySelector('[role=tab]').getBoundingClientRect().height,staticIndicatorHeight:getComputedStyle(n.querySelector('[role=tab]'),'::after').height}));await page.screenshot({path:path.join(dir,'images/chromium-next-no-js.png')});await writeFile(path.join(dir,'raw/next-no-js.json'),JSON.stringify(ssr,null,2));await context.close();await browser.close();
