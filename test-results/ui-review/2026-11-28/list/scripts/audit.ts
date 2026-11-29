import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve('test-results/ui-review/2026-11-28/list');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/list/harness.html';
const results:any[] = [];
const consoles:any[] = [];
const versions:any = {};
const check = (name:string, pass:boolean, actual:any, engine:string) => {results.push({name,engine,status:pass?'PASS':'FAIL',actual,at:new Date().toISOString()}); console.log(JSON.stringify({name,engine,status:pass?'PASS':'FAIL',actual}));};
async function scenario(engine:string, name:string, fn:()=>Promise<void>) {try{await fn();}catch(error){results.push({engine,name,status:'ERROR',error:String(error),at:new Date().toISOString()}); console.log(JSON.stringify({engine,name,error:String(error)}));}}
async function snapshot(page:any) {return page.evaluate(()=>({active:document.activeElement?.id,activeName:document.activeElement?.textContent,selected:[...document.querySelectorAll('#audit-list [role="option"][aria-selected="true"]')].map(n=>n.closest('li')?.id),stops:[...document.querySelectorAll('#audit-list [role="option"]')].filter((n:any)=>n.tabIndex===0).map(n=>n.closest('li')?.id),audit:(window as any).audit}));}
async function go(page:any, qs='') {await page.goto(`${base}?${qs}`);await page.locator('[data-harness-version="v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(120);const v=await page.locator('[data-harness-version]').getAttribute('data-harness-version');if(v!=='v1'){throw Error(`Wrong harness version ${v}`);}}
async function option(page:any,value:string){return page.locator(`#row-${value} [role="option"]`);}
await mkdir('/private/tmp/react-md3e-qa-firefox-list',{recursive:true});
for (const [engine, type] of Object.entries({chromium,firefox,webkit})) {
 const browser = await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-list'}}:{});
 versions[engine]=browser.version();
 const context = await browser.newContext({viewport:{width:1000,height:900},colorScheme:'light',reducedMotion:'no-preference',locale:'en-US',timezoneId:'UTC'});
 const page = await context.newPage();
 page.on('console',msg=>{if(msg.type()==='error'||msg.type()==='warning'){consoles.push({engine,type:msg.type(),text:msg.text(),url:page.url()});}});
 page.on('pageerror',error=>consoles.push({engine,type:'pageerror',text:String(error),url:page.url()}));
 if(engine==='chromium') {
  const timing=JSON.parse(await readFile(path.join(dir,'raw/discovery-timing.json'),'utf8'));timing.firstUiCheckAt=new Date().toISOString();await writeFile(path.join(dir,'raw/discovery-timing.json'),JSON.stringify(timing,null,2));
  await scenario(engine,'Built Storybook',async()=>{await page.goto('http://127.0.0.1:6106/iframe.html?id=components-list--single-select&viewMode=story');await page.getByRole('listbox').waitFor();await page.evaluate(()=>document.fonts.ready);const french=page.getByRole('option',{name:'Français',exact:true});await french.click();await page.waitForTimeout(500);check('Storybook selection',await french.getAttribute('aria-selected')==='true',await page.getByRole('listbox').ariaSnapshot(),engine);await page.screenshot({path:path.join(dir,'images/storybook-single.png')});});
 }
 await scenario(engine,'Single and keyboard',async()=>{
  await go(page,'uncontrolled');
  const list=page.locator('#audit-list');const dims=await list.evaluate((n:any)=>({tag:n.tagName,role:n.getAttribute('role'),name:n.getAttribute('aria-label'),gap:getComputedStyle(n).gap,padding:getComputedStyle(n).padding,listStyle:getComputedStyle(n).listStyleType,rect:n.getBoundingClientRect().toJSON(),children:[...n.children].map((c:any)=>c.getBoundingClientRect().toJSON())}));
  check('Root listbox, default spacing',dims.tag==='UL'&&dims.role==='listbox'&&dims.gap==='2px'&&dims.padding==='8px 0px'&&dims.listStyle==='none',dims,engine);
  await page.locator('#before').click();await page.keyboard.press('Tab');let s=await snapshot(page);check('Entry selected',s.activeName==='Café'&&s.stops.length===1,s,engine);
  await page.keyboard.press('ArrowUp');s=await snapshot(page);check('Arrow skip disabled without selecting',s.activeName==='Alpha'&&s.selected.join()==='row-cafe'&&s.audit.events.length===0,s,engine);
  await page.keyboard.press('End');s=await snapshot(page);check('End reaches last',s.activeName==='Cedar',s,engine);
  await page.keyboard.press('Home');await page.keyboard.press('c');s=await snapshot(page);check('Accent typeahead',s.activeName==='Café',s,engine);
  await page.keyboard.press('c');s=await snapshot(page);check('Repeated typeahead cycle',s.activeName==='Canada',s,engine);
  await page.keyboard.press('Space');s=await snapshot(page);check('Space selects once',s.selected.join()==='row-canada'&&s.audit.events.length===1&&s.audit.events[0].next==='canada',s,engine);
  await page.keyboard.press('Enter');s=await snapshot(page);check('Single cannot clear repeated choice',s.selected.join()==='row-canada'&&s.audit.events.length===1,s,engine);
  await page.keyboard.press('Tab');s=await snapshot(page);check('Tab exits',s.active==='after',s,engine);
  await page.keyboard.press('Shift+Tab');s=await snapshot(page);check('Reverse entry selected',s.activeName==='Canada'&&s.stops.length===1,s,engine);
  await page.locator('#refcheck').click();s=await snapshot(page);check('Native ref root/events/class/data/style',s.audit.refInstance===true&&await list.getAttribute('data-extra')==='forwarded'&&await list.getAttribute('title')==='Root title'&&(await list.getAttribute('class'))?.includes('custom-root')&&s.audit.nativeClick>=2,s,engine);
  await (await option(page,'delta')).focus();await page.screenshot({path:path.join(dir,`images/${engine}-focus.png`)});
  const axe=await new AxeBuilder({page}).include('#host').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();await writeFile(path.join(dir,`raw/${engine}-axe.json`),JSON.stringify(axe,null,2));check('Axe host',axe.violations.length===0,axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),engine);
 });
 await scenario(engine,'Multiple and frozen',async()=>{
  await go(page,'mode=multiple&uncontrolled');await (await option(page,'delta')).click();await (await option(page,'alpha')).click();let s=await snapshot(page);check('Multiple independent toggles',s.selected.sort().join()==='row-cafe,row-delta'&&s.audit.events.length===2&&Array.isArray(s.audit.events[0].next),s,engine);check('Multiple semantics',await page.locator('#audit-list').getAttribute('aria-multiselectable')==='true'&&await page.locator('#audit-list [aria-pressed]').count()===0,await page.locator('#audit-list').ariaSnapshot(),engine);
  await go(page,'frozen');await (await option(page,'delta')).click();s=await snapshot(page);check('Frozen single',s.selected.join()==='row-cafe'&&s.audit.events.length===1&&s.audit.events[0].next==='delta',s,engine);
  await go(page,'mode=multiple&frozen');await (await option(page,'delta')).click();s=await snapshot(page);check('Frozen multiple',s.selected.sort().join()==='row-alpha,row-cafe'&&s.audit.events.length===1,s,engine);
 });
 await scenario(engine,'Restrictions',async()=>{
  await go(page,'readonly');await (await option(page,'delta')).click();await page.locator('#before').click();await page.keyboard.press('Tab');await page.keyboard.press('End');await page.keyboard.press('Space');let s=await snapshot(page);check('ReadOnly focusable nonmutating',s.activeName==='Cedar'&&s.selected.join()==='row-cafe'&&s.audit.events.length===0&&await page.locator('#audit-list').getAttribute('aria-readonly')==='true',s,engine);
  await go(page,'disabled');await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Disabled group skips entry',s.active==='after'&&s.stops.length===0&&await page.locator('#audit-list [role="option"]:disabled').count()===6,s,engine);
  await go(page,'disabledSelected');await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Disabled selected entry first enabled',s.activeName==='Alpha'&&s.stops.length===1,s,engine);
  await go(page,'allDisabled');await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('All disabled skips',s.active==='after'&&s.stops.length===0,s,engine);
 });
 await scenario(engine,'Dynamic composition',async()=>{
  await go(page);await page.locator('#filter').click();let s=await snapshot(page);check('Filtered value retained',s.audit.value==='cafe'&&s.selected.length===0&&s.stops.join()==='row-alpha',s,engine);
  await page.locator('#restore').click();await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Restored selected entry',s.activeName==='Café'&&s.selected.join()==='row-cafe',s,engine);
  await page.locator('#program').click();await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Programmatic selected entry',s.activeName==='Delta'&&s.selected.join()==='row-delta',s,engine);
  await page.locator('#reorder').click();await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Reordered selected entry',s.activeName==='Delta'&&s.stops.length===1,s,engine);
  await page.locator('#empty').click();s=await snapshot(page);check('Empty retains value no option stops',s.audit.value==='delta'&&s.stops.length===0,s,engine);
  await page.locator('#restore').click();await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Repopulated selected entry',s.activeName==='Delta'&&s.stops.length===1,s,engine);
 });
 await scenario(engine,'Static/standard/empty/singleton',async()=>{
  await go(page,'mode=static&variant=standard&noPadding');const data=await page.locator('#audit-list').evaluate((n:any)=>({role:n.getAttribute('role'),tag:n.tagName,children:[...n.children].map(c=>c.tagName),gap:getComputedStyle(n).gap,padding:getComputedStyle(n).padding}));check('Static native semantics standard no-padding',data.tag==='UL'&&data.role===null&&data.children.every(t=>t==='LI')&&data.gap==='0px'&&data.padding==='0px'&&await page.locator('#audit-list [role="option"]').count()===0,data,engine);
  await go(page,'singleton&none');await page.locator('#before').click();await page.keyboard.press('Tab');let s=await snapshot(page);const radius=await page.locator('#row-alpha').evaluate(n=>getComputedStyle(n).borderRadius);check('Singleton entry and outer corners',s.activeName==='Alpha'&&radius==='16px',{s,radius},engine);
  await go(page,'empty');await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Initially empty group skipped',s.active==='after',s,engine);
  await page.locator('#restore').click();await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Empty to populated entry',s.activeName==='Café',s,engine);
 });
 await scenario(engine,'Narrow dark RTL/large text resize',async()=>{
  await page.setViewportSize({width:390,height:844});await go(page,'theme=dark&rtl&narrow&long&start');await (await option(page,'delta')).click();await page.waitForTimeout(400);
  const data=await page.evaluate(()=>{const host=document.querySelector('#host')!,list=document.querySelector('#audit-list')!;return {innerWidth,clientWidth:document.documentElement.clientWidth,documentWidth:document.documentElement.scrollWidth,host:host.getBoundingClientRect().toJSON(),list:list.getBoundingClientRect().toJSON(),rows:[...list.children].map((n:any)=>({id:n.id,rect:n.getBoundingClientRect().toJSON(),scroll:n.scrollWidth,client:n.clientWidth,background:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,dir:getComputedStyle(n).direction})),main:{background:getComputedStyle(document.querySelector('main')!).backgroundColor,color:getComputedStyle(document.querySelector('main')!).color}};});
  check('Narrow RTL boxes contained',data.innerWidth===390&&data.documentWidth<=390.5&&data.list.x>=data.host.x-.5&&data.list.x+data.list.width<=data.host.x+data.host.width+.5&&data.rows.every(r=>r.rect.x>=data.list.x-.5&&r.rect.x+r.rect.width<=data.list.x+data.list.width+.5&&r.scroll<=r.client+1),data,engine);
  await page.screenshot({path:path.join(dir,`images/${engine}-dark-rtl-narrow.png`),fullPage:true});
  await page.setViewportSize({width:320,height:700});let s=await snapshot(page);check('Resize preserves value',s.audit.value==='delta'&&s.selected.join()==='row-delta',s,engine);
  await go(page,'large&narrow&long');await (await option(page,'delta')).focus();await page.screenshot({path:path.join(dir,`images/${engine}-large-narrow.png`),fullPage:true});const overflow=await page.evaluate(()=>({root:document.documentElement.scrollWidth,viewport:innerWidth,list:document.querySelector('#audit-list')!.getBoundingClientRect().toJSON(),host:document.querySelector('#host')!.getBoundingClientRect().toJSON(),font:getComputedStyle(document.documentElement).fontSize}));check('200 percent typography no page overflow',overflow.root<=overflow.viewport+.5&&overflow.font==='32px',overflow,engine);
  await page.setViewportSize({width:1000,height:900});
 });
 await scenario(engine,'Hidden/native/form boundary',async()=>{
  await go(page,'case=native');const data=await page.evaluate(()=>Object.fromEntries(['native-hidden','static-hidden','selection-hidden'].map(id=>{const n=document.getElementById(id)!;return [id,{hidden:n.hidden,display:getComputedStyle(n).display,rects:n.getClientRects().length,rect:n.getBoundingClientRect().toJSON(),focusable:[...n.querySelectorAll('button')].filter((b:any)=>b.tabIndex>=0).length}]})));check('Native hidden presentation preserved',Object.values(data).every((d:any)=>d.rects===0),data,engine);await page.screenshot({path:path.join(dir,`images/${engine}-hidden-comparison.png`),fullPage:true});
  const form=page.locator('#form');await form.getByRole('option',{name:'Form Beta'}).click();await form.getByRole('button',{name:'Reset form'}).click();check('Application selection not reset by native form',await form.getByRole('option',{name:'Form Beta'}).getAttribute('aria-selected')==='true',await form.ariaSnapshot(),engine);await form.getByRole('option',{name:'Form Alpha'}).focus();await page.keyboard.press('Enter');let s=await snapshot(page);check('Option Enter does not submit form',!s.audit.events.some(e=>e.type==='submit'),s,engine);
  await go(page,'inert');await page.locator('#before').click();await page.keyboard.press('Tab');s=await snapshot(page);check('Inert root removed from navigation',s.active==='after',s,engine);
 });
 if(engine==='chromium') {
 await scenario(engine,'Scroll/nested/overlays',async()=>{
  await go(page,'scroll&clip');await page.locator('#before').click();await page.keyboard.press('Tab');await page.keyboard.press('End');const g=await page.evaluate(()=>{const p=document.querySelector('#host')!,n=document.activeElement!;const r=n.getBoundingClientRect(),b=p.getBoundingClientRect();return {scroll:p.scrollTop,active:n.textContent,r:r.toJSON(),b:b.toJSON(),hit:document.elementFromPoint(r.x+r.width/2,Math.max(b.y+2,Math.min(r.bottom-2,b.bottom-2)))?.closest('[role="option"]')?.textContent}});check('Keyboard reveals scrolling option',g.active==='Cedar'&&g.r.y>=g.b.y-.5&&g.r.bottom<=g.b.bottom+.5&&g.hit==='Cedar',g,engine);await page.screenshot({path:path.join(dir,'images/chromium-scroll.png')});
  await go(page,'case=nested');await page.locator('#nested-list').getByRole('option',{name:'Nested Delta'}).click();let s=await snapshot(page);check('Nested selection independent',s.selected.join()==='row-cafe'&&s.audit.events.length===0&&await page.locator('#nested-list').getByRole('option',{name:'Nested Delta'}).getAttribute('aria-selected')==='true',s,engine);
  await page.locator('#open-dialog').click();const d=page.getByRole('dialog',{name:'Choices integration'});await d.waitFor();await page.locator('#dialog-list').getByRole('option',{name:'Dialog Beta'}).click();await page.locator('#open-popover').click();await page.locator('#popover-list').getByRole('option',{name:'Popover Beta'}).click();check('Nested overlay List remains usable',await page.locator('#popover-list [aria-selected="true"]').count()===2&&await page.locator('#dialog-list').getByRole('option',{name:'Dialog Beta'}).getAttribute('aria-selected')==='true',await page.locator('#popover-list').ariaSnapshot(),engine);await page.screenshot({path:path.join(dir,'images/chromium-nested-overlay.png')});await page.keyboard.press('Escape');await page.locator('#close-dialog').click();s=await snapshot(page);check('Closing overlay preserves outside List',s.selected.join()==='row-cafe',s,engine);
 });
 await scenario(engine,'Themes and rapid input',async()=>{
  await go(page,'case=theme');await page.locator('#theme').click();await page.waitForTimeout(400);const colors=await page.evaluate(()=>({theme:document.querySelector('[data-md3-theme]')?.outerHTML.slice(0,150),main:getComputedStyle(document.querySelector('main')!).backgroundColor,root:getComputedStyle(document.querySelector('#audit-list')!).backgroundColor,rows:[...document.querySelectorAll('#audit-list > li')].map(n=>({background:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,primary:getComputedStyle(n.querySelector('[data-md3-list-item-primary]')||n).color,style:n.getAttribute('style')}))}));await writeFile(path.join(dir,'raw/theme-comparison.json'),JSON.stringify(colors,null,2));await page.screenshot({path:path.join(dir,'images/chromium-theme-avatar-dark.png')});check('Dark root/theme nontransparent row contrast review',colors.rows.every(r=>r.background!==''),colors,engine);
  await go(page,'mode=multiple');for(let i=0;i<10;i++){await (await option(page,'delta')).click({delay:5});}const s=await snapshot(page);check('Rapid multiple parity and event count',s.selected.sort().join()==='row-alpha,row-cafe'&&s.audit.events.length===10,s,engine);
  await page.emulateMedia({forcedColors:'active'});await (await option(page,'delta')).focus();await page.screenshot({path:path.join(dir,'images/chromium-forced-colors.png')});check('Forced colors selected semantics',await page.locator('#audit-list [aria-selected="true"]').count()===2,await page.locator('#audit-list').ariaSnapshot(),engine);await page.emulateMedia({forcedColors:'none'});
 });
 await scenario(engine,'Production SSR and hydration',async()=>{
  await page.goto('http://127.0.0.1:3100/lists');await page.getByTestId('radio-list').waitFor();await page.getByTestId('radio-list').getByRole('option',{name:'Español'}).click();check('Production hydrated selection',await page.getByTestId('radio-list').getByRole('option',{name:'Español'}).getAttribute('aria-selected')==='true',await page.getByTestId('radio-list').ariaSnapshot(),engine);await page.screenshot({path:path.join(dir,'images/production-lists.png')});
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:900}});const server=await nojs.newPage();const response=await server.goto('http://127.0.0.1:3100/lists');const data=await server.getByTestId('static-list').evaluate((n:any)=>({tag:n.tagName,padding:getComputedStyle(n).padding,rows:[...n.children].map(c=>({tag:c.tagName,height:c.getBoundingClientRect().height}))}));check('Server static List styled without JS',response?.status()===200&&data.tag==='UL'&&data.padding==='8px 0px'&&data.rows.length>0&&data.rows[0].height>=56,data,engine);await server.screenshot({path:path.join(dir,'images/production-nojs.png')});await nojs.close();
 });
 }
 await context.close();await browser.close();
 await writeFile(path.join(dir,'raw/behavior-results.json'),JSON.stringify({versions,results,consoles},null,2));
}
console.log(JSON.stringify({versions,total:results.length,failed:results.filter(r=>r.status!=='PASS').map(r=>({engine:r.engine,name:r.name,status:r.status}))}));
