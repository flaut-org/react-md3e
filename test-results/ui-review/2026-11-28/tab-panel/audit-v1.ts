import { chromium, firefox, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const out=path.dirname(new URL(import.meta.url).pathname);
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v1.html';
await mkdir(`${out}/artifacts`,{recursive:true});
const results={startedAt:new Date().toISOString(),browsers:[],checks:[],anomalies:[]};
const save=async()=>writeFile(`${out}/audit-v1-results.json`,JSON.stringify(results,null,2));
const check=(id,scenario,pass,actual)=>results.checks.push({id,scenario,pass,actual});
const state=page=>page.evaluate(()=>({
 version:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),
 viewport:{innerWidth,clientWidth:document.documentElement.clientWidth},
 focus:document.activeElement?.getAttribute('data-testid')||document.activeElement?.id||document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent?.slice(0,60),
 ref:window.qa?.ref,
 tabs:[...document.querySelectorAll('[role="tab"]')].map(x=>({id:x.id,name:x.textContent,selected:x.getAttribute('aria-selected'),controls:x.getAttribute('aria-controls'),targetExists:!!document.getElementById(x.getAttribute('aria-controls')||'')})),
 panels:[...document.querySelectorAll('[role="tabpanel"]')].map(x=>({id:x.id,text:x.textContent,hidden:x.hidden,inert:x.inert,labelledby:x.getAttribute('aria-labelledby'),labelExists:!!document.getElementById(x.getAttribute('aria-labelledby')||''),display:getComputedStyle(x).display,tabIndex:x.tabIndex,rect:x.getBoundingClientRect().toJSON()})),
 events:window.qa?.events
}));
async function load(page,params=''){
 await page.goto(`${url}?${params}`,{waitUntil:'networkidle'});
 await expect(page.locator('[data-harness-version="tab-panel-v1"]')).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
}
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
 let browser;
 const consoleMessages=[];
 try{
  const launch=name==='firefox'?{headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab-panel'}}:{headless:true};
  if(name==='firefox')await mkdir('/private/tmp/react-md3e-qa-firefox-tab-panel',{recursive:true});
  browser=await type.launch(launch);
  results.browsers.push({name,version:browser.version(),platform:process.platform,architecture:process.arch});
  const context=await browser.newContext({viewport:{width:1000,height:900},locale:'en-US',timezoneId:'UTC'});
  const page=await context.newPage();
  page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleMessages.push({type:m.type(),text:m.text(),url:page.url()});});
  page.on('pageerror',e=>consoleMessages.push({type:'pageerror',text:e.message,url:page.url()}));
  if(name==='chromium'){
   await writeFile(`${out}/first-ui-check.json`,JSON.stringify({firstUiCheckAt:new Date().toISOString(),url:'http://127.0.0.1:6106/iframe.html?id=components-tabs--primary'},null,2),{flag:'wx'});
   await page.goto('http://127.0.0.1:6106/iframe.html?id=components-tabs--primary&viewMode=story&globals=colorScheme:light;brand:material;motionScheme:expressive');
   await expect(page.getByRole('tabpanel')).toHaveText('Find a flight');
   await page.getByRole('tab',{name:'Hotels',exact:true}).click();
   await expect(page.getByRole('tabpanel')).toHaveText('Find a hotel');
   check('TP-01','built-storybook-primary',true,await page.locator('#storybook-root').ariaSnapshot());
   await page.screenshot({path:`${out}/artifacts/storybook-hotels.png`});
  }
  await load(page,'mode=basic');
  const initial=await state(page);
  check('TP-09',`${name}-native-props-ref`,initial.ref?.tag==='DIV'&&initial.ref?.title==='Native panel title'&&initial.ref?.contract==='forwarded'&&initial.ref?.className.includes('consumer-panel')&&initial.ref?.lineHeight==='1.6',initial.ref);
  await page.getByRole('button',{name:'Overview count 0',exact:true}).click();
  const ev=await page.evaluate(()=>window.qa.events);
  check('TP-09',`${name}-native-event-bubble`,ev.filter(e=>e.type==='panel-click').length===1&&ev.filter(e=>e.type==='child-click').length===1,ev);
  await page.getByRole('tab',{name:'Details',exact:true}).click();
  await expect(page.getByTestId('panel-b')).toBeVisible();
  await page.keyboard.press('Tab');
  const pointerFocus=[];
  for(let i=0;i<5;i++){
   pointerFocus.push((await state(page)).focus);
   await page.keyboard.press('Tab');
  }
  check('TP-04',`${name}-fresh-pointer-first-basic`,!pointerFocus.some(f=>String(f).includes('Overview input')),pointerFocus);
  await load(page,'mode=static');
  await page.getByRole('textbox',{name:'Before sentinel',exact:true}).click();
  const keyboard=[];
  await page.keyboard.press('Tab');keyboard.push((await state(page)).focus);
  let webkitAlternate=false;
  if((await page.getByRole('tab',{name:'Overview',exact:true}).evaluate(x=>x!==document.activeElement))&&name==='webkit'){
   await page.getByRole('textbox',{name:'Before sentinel',exact:true}).click();
   await page.keyboard.press('Alt+Tab');keyboard.push({alternate:(await state(page)).focus});webkitAlternate=true;
  }
  await page.keyboard.press('ArrowRight');
  const beforeEnter=await state(page);
  await page.keyboard.press('Enter');
  const afterEnter=await state(page);
  await page.keyboard.press(webkitAlternate?'Alt+Tab':'Tab');keyboard.push((await state(page)).focus);
  const focusedPanel=await page.getByTestId('panel-b').evaluate(x=>x===document.activeElement);
  await page.screenshot({path:`${out}/artifacts/${name}-static-focus.png`});
  await page.keyboard.press(webkitAlternate?'Alt+Tab':'Tab');keyboard.push((await state(page)).focus);
  await page.keyboard.press(webkitAlternate?'Alt+Shift+Tab':'Shift+Tab');keyboard.push((await state(page)).focus);
  check('TP-01',`${name}-manual-arrows-enter`,beforeEnter.tabs[0].selected==='true'&&afterEnter.tabs[1].selected==='true',{beforeEnter,afterEnter});
  check('TP-04',`${name}-keyboard-static-panel-entry-exit`,focusedPanel&&keyboard.some(f=>f==='after'),{keyboard,webkitAlternate});
  await load(page,'mode=keep');
  await page.getByRole('textbox',{name:'Overview input',exact:true}).fill('overview retained');
  await page.getByRole('button',{name:'Overview count 0',exact:true}).click();
  const aIdentity=await page.locator('[data-child="Overview"]').getAttribute('data-identity');
  await page.getByRole('tab',{name:'Details',exact:true}).click();
  await page.getByRole('textbox',{name:'Details input',exact:true}).fill('details changed');
  await page.getByRole('button',{name:'Details count 0',exact:true}).click();
  const hidden=await page.getByTestId('panel-a').evaluate(x=>({hidden:x.hidden,inert:x.inert,display:getComputedStyle(x).display,rects:x.getClientRects().length,childRectCount:x.querySelector('input').getClientRects().length}));
  const keptAX=await page.locator('#public-tabs').ariaSnapshot();
  await page.keyboard.press('Tab');const keptNext=(await state(page)).focus;
  await page.getByRole('tab',{name:'Overview',exact:true}).click();
  const kept={identity:await page.locator('[data-child="Overview"]').getAttribute('data-identity'),value:await page.getByRole('textbox',{name:'Overview input',exact:true}).inputValue(),count:await page.getByRole('button',{name:'Overview count 1',exact:true}).count()};
  await page.getByRole('tab',{name:'Details',exact:true}).click();
  const remounted={value:await page.getByRole('textbox',{name:'Details input',exact:true}).inputValue(),count:await page.getByRole('button',{name:'Details count 0',exact:true}).count()};
  check('TP-02',`${name}-kept-hidden-state-unmounted-reset`,hidden.rects===0&&hidden.childRectCount===0&&!keptAX.includes('Overview input')&&aIdentity===kept.identity&&kept.value==='overview retained'&&kept.count===1&&remounted.value==='Details initial'&&remounted.count===1,{hidden,keptAX,keptNext,aIdentity,kept,remounted});
  for(let i=0;i<6;i++){await page.getByRole('tab',{name:i%2?'Details':'Overview',exact:true}).click({delay:5});}
  check('TP-01',`${name}-rapid-selection`,await page.getByTestId('panel-b').isVisible(),await state(page));
  for(const mode of ['fixed','null']){
   await load(page,`mode=${mode}`);
   await page.getByRole('tab',{name:'Details',exact:true}).click();
   const s=await state(page);
   check('TP-01',`${name}-${mode}-controlled`,mode==='fixed'?s.tabs[0].selected==='true'&&s.panels.filter(p=>p.rect.width>0&&p.rect.height>0).length===1:s.tabs.every(t=>t.selected==='false')&&s.panels.every(p=>p.rect.width===0||p.rect.height===0),s);
  }
  for(const owner of ['public','base'])for(const ids of ['omit','panel','tab','both','undefined']){
   await load(page,`mode=${owner==='base'?'base':'static'}&ids=${ids}`);
   const s=await state(page);
   const selected=s.tabs.find(t=>t.selected==='true');
   const p=s.panels.find(p=>p.rect.width>0&&p.rect.height>0);
   check('TP-03',`${name}-${owner}-ids-${ids}`,!!selected?.targetExists&&!!p?.labelExists&&selected?.controls===p?.id&&p?.labelledby===selected?.id,s);
   if(name==='chromium'&&owner==='public'&&ids==='panel')await page.screenshot({path:`${out}/artifacts/custom-panel-id.png`});
  }
  await load(page,'mode=nested');
  await page.getByRole('tab',{name:'Inner second',exact:true}).click();
  const nested=await state(page);
  check('TP-08',`${name}-nested-independent`,nested.tabs[0].selected==='true'&&nested.tabs[3].selected==='true'&&await page.getByText('Inner second content',{exact:true}).isVisible(),nested);
  await load(page,'mode=boundary&large=1&dir=rtl&dark=1&brand=expressive&motion=standard');
  await page.setViewportSize({width:360,height:800});
  const boundary=await page.evaluate(()=>{
   const p=document.querySelector('[data-testid="panel-a"]'),parent=document.querySelector('#parent'),copy=document.querySelector('#breakable-copy'),after=document.querySelector('#after');
   return {panel:p.getBoundingClientRect().toJSON(),parent:parent.getBoundingClientRect().toJSON(),copy:copy.getBoundingClientRect().toJSON(),after:after.getBoundingClientRect().toJSON(),scrollWidth:parent.scrollWidth,clientWidth:parent.clientWidth,copyFont:getComputedStyle(copy).fontSize,dir:getComputedStyle(p).direction,color:getComputedStyle(copy).color,background:getComputedStyle(document.querySelector('[data-harness-version]')).backgroundColor};
  });
  check('TP-05',`${name}-constrained-rtl-200pct`,boundary.panel.width<=boundary.parent.width+.5&&boundary.copy.width<=boundary.panel.width+.5&&boundary.after.y>=boundary.panel.y+boundary.panel.height-.5,boundary);
  check('TP-06',`${name}-dark-expressive-rtl`,boundary.dir==='rtl'&&boundary.copyFont==='32px',boundary);
  await page.getByRole('textbox',{name:'Boundary input',exact:true}).fill('readable');
  await page.getByRole('button',{name:'Read details',exact:true}).click();
  await page.screenshot({path:`${out}/artifacts/${name}-dark-rtl-large.png`,fullPage:true});
  await page.setViewportSize({width:1000,height:900});
  await load(page,'mode=basic');
  const axe=await new AxeBuilder({page}).include('#parent').analyze();
  check('TP-03',`${name}-axe-default`,axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,html:n.html,failureSummary:n.failureSummary}))})));
  await writeFile(`${out}/artifacts/${name}-default-ax.txt`,await page.locator('#parent').ariaSnapshot());
  check('TP-08',`${name}-console`,consoleMessages.length===0,consoleMessages);
  await context.close();
 }catch(error){results.anomalies.push({browser:name,error:String(error),stack:error.stack});}
 finally{if(browser)await browser.close();await save();}
}
results.finishedAt=new Date().toISOString();
await save();
console.log(JSON.stringify({browsers:results.browsers,checks:results.checks.length,failed:results.checks.filter(c=>!c.pass).map(c=>({scenario:c.scenario,id:c.id,actual:c.actual})),anomalies:results.anomalies},null,2));
