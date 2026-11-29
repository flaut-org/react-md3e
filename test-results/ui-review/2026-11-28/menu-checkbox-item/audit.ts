import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url);
const url = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-checkbox-item/harness.html';
const results:any[] = [];
const path = (name:string) => new URL(`artifacts/${name}`,root).pathname;
const save = async () => writeFile(new URL('browser-results.json',root),JSON.stringify(results,null,2));
const focus = p => p.evaluate(() => ({id:document.activeElement?.id,role:document.activeElement?.getAttribute('role'),text:document.activeElement?.textContent?.slice(0,80)}));
const snap = async (p,id) => p.locator(`#${id}`).evaluate(el => { const s=getComputedStyle(el); const r=el.getBoundingClientRect(); return {id:el.id,checked:el.getAttribute('aria-checked'),disabled:el.getAttribute('aria-disabled'),hidden:el.hasAttribute('hidden'),display:s.display,visibility:s.visibility,rect:r.toJSON(),color:s.color,background:s.backgroundColor,outline:s.outline,html:el.outerHTML}; });
const events = p => p.evaluate(() => window.qaEvents);
async function check(out,name,fn) { try {out[name] = await fn();} catch(error) {out[name] = {error:String(error), stack:error.stack};} }
for (const [engine,type] of Object.entries({chromium,firefox,webkit})) {
 const out:any={engine,startedAt:new Date().toISOString(),console:[]}; results.push(out);
 await mkdir(`/private/tmp/react-md3e-qa-firefox-menu-checkbox-item`,{recursive:true});
 const browser=await type.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-menu-checkbox-item'}}:{});
 out.version=browser.version();
 const context=await browser.newContext({viewport:{width:1000,height:900},locale:'en-US',timezoneId:'UTC',deviceScaleFactor:1});
 const page=await context.newPage();
 page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')out.console.push({type:m.type(),text:m.text()});}); page.on('pageerror',e=>out.console.push({type:'pageerror',text:String(e)}));
 const load = async (query='mode=compact') => {await page.goto(`${url}?${query}`);await page.locator('[data-harness-version="menu-checkbox-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);};
 const open=async()=>{await page.locator('#opener').click();await page.waitForTimeout(600);};
 try {
  await check(out,'state',async()=>{
   await load('mode=state');await open(); const r:any={};
   r.initial={basic:await snap(page,'basic'),initial:await snap(page,'initial')};
   await page.locator('#basic').click();r.afterToggle=await snap(page,'basic');r.menuRemainsOpen=await page.locator('#audit-menu').isVisible();
   await page.keyboard.press('Escape');await page.waitForTimeout(500);await open();r.retained=await snap(page,'basic');
   for(const id of ['frozen','live','change-false','change-prevent','click-false','click-prevent']) {await page.locator(`#${id}`).click();await page.waitForTimeout(70);r[id]={state:await snap(page,id),menuOpen:await page.locator('#audit-menu').isVisible()};}
   await page.locator('#close').click();await page.waitForTimeout(550);r.closeOnClick={menuOpen:await page.locator('#audit-menu').isVisible()};
   r.events=await events(page);return r;
  });
  await check(out,'freshPointer',async()=>{
   await load();await open();const r:any={openFocus:await focus(page)};await page.locator('#basic').click();r.afterActivation={state:await snap(page,'basic'),focus:await focus(page)};
   await page.keyboard.press('Tab');await page.waitForTimeout(500);r.tabExit={focus:await focus(page),menuOpen:await page.locator('#audit-menu').isVisible()};
   await load();await open();await page.locator('#basic').click();await page.keyboard.press('Shift+Tab');await page.waitForTimeout(500);r.shiftTabExit={focus:await focus(page),menuOpen:await page.locator('#audit-menu').isVisible()};return r;
  });
  await check(out,'freshKeyboard',async()=>{
   await load();await page.locator('#opener').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(550);const r:any={opened:await focus(page)};
   await page.keyboard.press('Space');r.space={state:await snap(page,'basic'),focus:await focus(page)};
   await page.keyboard.press('Enter');r.enter={state:await snap(page,'basic'),focus:await focus(page)};
   await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');r.disabledFocus=await focus(page);await page.keyboard.press('Enter');await page.keyboard.press('Space');
   const b=await page.locator('#disabled').boundingBox();await page.mouse.click(b!.x+b!.width/2,b!.y+b!.height/2);r.disabled=await snap(page,'disabled');
   await page.keyboard.press('End');r.end=await focus(page);await page.keyboard.press('Home');r.home=await focus(page);await page.keyboard.press('z');r.typeahead=await focus(page);
   await page.keyboard.press('Escape');await page.waitForTimeout(500);r.escape={focus:await focus(page),menuOpen:await page.locator('#audit-menu').isVisible()};r.events=await events(page);return r;
  });
  await check(out,'rapidAndUnmount',async()=>{
   await load();await open();for(let n=0;n<6;n++)await page.locator('#basic').click({delay:5}); const r:any={afterSix:await snap(page,'basic'),events:await events(page)};
   await load('mode=compact&keep=false');await open();await page.locator('#basic').click();await page.keyboard.press('Escape');await page.waitForTimeout(500);await open();r.unmountedDefault=await snap(page,'basic');return r;
  });
  await check(out,'hidden',async()=>{await load('mode=hidden');await open();const r:any={item:await snap(page,'hidden-item'),bare:await snap(page,'bare-hidden'),ax:await page.locator('#audit-menu').ariaSnapshot()};await page.locator('#opener').press('ArrowDown');await page.keyboard.press('Home');r.homeFocus=await focus(page);await page.keyboard.press('h');r.typeaheadFocus=await focus(page);r.events=await events(page);return r;});
  await check(out,'accessibility',async()=>{await load();await page.locator('#opener').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(600);const axe=await new AxeBuilder({page}).include('#audit-menu').analyze();await writeFile(path(`${engine}-axe.json`),JSON.stringify(axe,null,2));await page.screenshot({path:path(`${engine}-keyboard-focus.png`)});return {ax:await page.locator('#audit-menu').ariaSnapshot(),basic:await snap(page,'basic'),violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};});
  await check(out,'themes',async()=>{const r:any=[];for(const [scheme,variant] of [['light','standard'],['dark','standard'],['dark','vibrant']]){await load(`mode=compact&scheme=${scheme}&variant=${variant}`);await open();await page.locator('#basic').click();await page.mouse.move(800,800);await page.waitForTimeout(500);await page.screenshot({path:path(`${engine}-${scheme}-${variant}.png`)});r.push({scheme,variant,basic:await snap(page,'basic'),popup:await page.locator('#audit-menu').evaluate(el=>({colorScheme:getComputedStyle(el).colorScheme,background:getComputedStyle(el).backgroundColor,direction:getComputedStyle(el).direction}))});}return r;});
  await check(out,'density',async()=>{const r:any=[];for(const density of [0,-1,-2,-3]){await load(`mode=compact&density=${density}`);await open();r.push({density,item:await snap(page,'initial')});}return r;});
  await check(out,'layout',async()=>{
   const r:any=[];
   for(const cfg of [{label:'normal-short',width:280,scale:1,shortcut:0,dir:'ltr'},{label:'large-long',width:280,scale:2,shortcut:1,dir:'ltr'},{label:'large-short',width:280,scale:2,shortcut:0,dir:'ltr'},{label:'rtl-narrow',width:220,scale:1,shortcut:0,dir:'rtl'}]){
    await page.setViewportSize({width:320,height:480});await load(`mode=layout&width=${cfg.width}&scale=${cfg.scale}&longShortcut=${cfg.shortcut}&dir=${cfg.dir}`);await open();
    const measures=await page.locator('#long').evaluate(el=>{const rect=n=>n?.getBoundingClientRect().toJSON();const primary=el.querySelector('[data-md3-list-primary]');const secondary=el.querySelector('[data-md3-list-secondary]');const trailing=el.querySelector('[data-trailing-kind]');const range=document.createRange();range.selectNodeContents(primary);return {item:rect(el),primary:rect(primary),secondary:rect(secondary),trailing:rect(trailing),text:range.getBoundingClientRect().toJSON(),font:getComputedStyle(primary).fontSize,line:getComputedStyle(primary).lineHeight,docWidth:document.documentElement.scrollWidth,viewport:innerWidth,clientWidth:document.documentElement.clientWidth,scrollbar:el.closest('[role=menu]').scrollHeight > el.closest('[role=menu]').clientHeight};});
    await page.screenshot({path:path(`${engine}-layout-${cfg.label}.png`)});await page.locator('#long').click();r.push({...cfg,measures,after:await snap(page,'long'),events:await events(page)});
   }
   await page.setViewportSize({width:600,height:700});await page.waitForTimeout(600);r.push({resize:{popup:await page.locator('#audit-menu').boundingBox(),basic:await snap(page,'basic')}});await page.setViewportSize({width:1000,height:900});return r;
  });
  await check(out,'nested',async()=>{await load('mode=nested');await page.locator('#dialog-opener').click();await page.waitForTimeout(600);await page.locator('#opener').focus();await page.keyboard.press('ArrowDown');await page.waitForTimeout(550);await page.keyboard.press('ArrowRight');await page.waitForTimeout(550);const r:any={nestedFocus:await focus(page)};await page.locator('#nested').click();r.changed=await snap(page,'nested');await page.keyboard.press('Escape');await page.waitForTimeout(550);r.firstEscape={dialogOpen:await page.getByRole('dialog').isVisible(),menus:await page.getByRole('menu').count(),focus:await focus(page)};await page.keyboard.press('Escape');await page.waitForTimeout(550);r.secondEscape={dialogOpen:await page.getByRole('dialog').isVisible(),menus:await page.getByRole('menu').count(),focus:await focus(page)};r.events=await events(page);return r;});
  await check(out,'production',async()=>{const response=await page.goto('http://127.0.0.1:3100/menus');const html=await response!.text();await writeFile(path(`${engine}-production-html-metadata.json`),JSON.stringify({status:response!.status(),hasFlight:html.includes('self.__next_f.push'),hasServerMenu:html.includes('Server menu'),hasSelectionTrigger:html.includes('Selection menu'),htmlLength:html.length},null,2));await page.getByRole('button',{name:'Selection menu',exact:true}).click();await page.waitForTimeout(550);const item=page.getByRole('menuitemcheckbox',{name:'Bold',exact:true});const before=await item.getAttribute('aria-checked');await item.click();return {status:response!.status(),before,after:await item.getAttribute('aria-checked'),menuOpen:await page.getByTestId('selection-menu').isVisible(),hasFlight:html.includes('self.__next_f.push')};});
 } finally {await context.close();await browser.close();out.finishedAt=new Date().toISOString();await save();console.log(JSON.stringify({engine,version:out.version,errors:Object.entries(out).filter(([k,v])=>v?.error).map(([k,v])=>({scenario:k,error:v.error})),axe:out.accessibility?.violations,layout:out.layout?.map(v=>({label:v.label,primaryWidth:v.measures?.primary.width,rowHeight:v.measures?.item.height,font:v.measures?.font})),stateEvents:out.state?.events?.length},null,2));}
}
