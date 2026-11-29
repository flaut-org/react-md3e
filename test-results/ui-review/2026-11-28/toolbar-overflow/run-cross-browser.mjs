import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/toolbar-overflow/harness-v2.html';
const results=[];
await fs.mkdir('/private/tmp/react-md3e-qa-firefox-toolbar-overflow',{recursive:true});
for(const [name,engine] of Object.entries({chromium,firefox,webkit})) {
  let browser;
  const result={name,cases:[],errors:[],console:[]};
  try {
    browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-toolbar-overflow'}}:{});
    result.version=browser.version();
    const context=await browser.newContext({viewport:{width:1000,height:800}});
    const page=await context.newPage();page.on('pageerror',e=>result.errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')result.console.push(m.text());});
    async function ready(query='') {await page.goto(base+query);await page.locator('[data-harness-version="toolbar-overflow-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(450);const ok=await page.evaluate(()=>({marker:document.querySelector('main').dataset.harnessVersion,width:innerWidth,overlay:!!document.querySelector('vite-error-overlay')}));if(ok.overlay||ok.width!==1000)throw new Error('fixture preconditions '+JSON.stringify(ok));}
    const state=()=>page.evaluate(()=>({focus:{tag:document.activeElement.tagName,id:document.activeElement.id,text:document.activeElement.textContent,label:document.activeElement.getAttribute('aria-label'),inert:!!document.activeElement.closest('[inert]'),hidden:!!document.activeElement.closest('[hidden]'),focusVisible:document.activeElement.matches(':focus-visible')},root:{width:document.querySelector('#overflow').clientWidth,scroll:document.querySelector('#overflow').scrollLeft},actions:[...document.querySelectorAll('#overflow > [data-md3-toolbar-overflow-action]')].map(e=>({id:e.dataset.md3ToolbarOverflowAction,hidden:e.dataset.overflowed,inert:e.inert,aria:e.getAttribute('aria-hidden')})),trigger:{expanded:document.querySelector('#overflow [aria-haspopup]').getAttribute('aria-expanded'),name:document.querySelector('#overflow [aria-haspopup]').getAttribute('aria-label')},domain:window.qa.state()}));
    await ready('?width=300');await page.locator('#before').click();await page.keyboard.press('Tab');await page.waitForTimeout(150);result.cases.push({label:'fresh-tab',...(await state())});
    if(name==='webkit' && !(await state()).focus.text.includes('Pin')) {await page.locator('#before').click();await page.keyboard.press('Alt+Tab');await page.waitForTimeout(150);result.cases.push({label:'platform-option-tab',...(await state())});}
    await page.getByRole('button',{name:'Pin',exact:true}).focus();await page.keyboard.press('End');await page.keyboard.press('Enter');await page.waitForTimeout(500);result.cases.push({label:'keyboard-open',...(await state()),ax:await page.locator('#overflow').ariaSnapshot(),menuAx:await page.getByRole('menu').ariaSnapshot()});
    await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await page.waitForTimeout(500);result.cases.push({label:'keyboard-activate',...(await state())});
    await page.keyboard.press('Escape');await page.waitForTimeout(450);await page.getByRole('button',{name:'More commands',exact:true}).focus();await page.keyboard.press('Tab');await page.waitForTimeout(200);result.cases.push({label:'settled-tab-exit',...(await state())});
    await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(450);await page.keyboard.press('Escape');await page.waitForTimeout(450);result.cases.push({label:'pointer-escape-settled',...(await state())});
    await page.screenshot({path:path.join(dir,`${name}-focus.png`)});
    await ready('?width=300&hidden=1');
    const hidden=await page.evaluate(()=>{const el=document.querySelector('#overflow'),native=document.querySelector('#native-hidden');return {componentHidden:el.hidden,componentDisplay:getComputedStyle(el).display,componentRects:el.getClientRects().length,nativeHidden:native.hidden,nativeDisplay:getComputedStyle(native).display,nativeRects:native.getClientRects().length};});
    await page.getByRole('button',{name:'Pin',exact:true}).click();
    result.cases.push({label:'hidden-native-activation',...hidden,...(await state())});
    await page.screenshot({path:path.join(dir,`${name}-hidden.png`)});
    await ready('?width=300');await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(450);
    const axe=await new AxeBuilder({page}).analyze();
    result.cases.push({label:'overflow-axe',violations:axe.violations.map(({id,impact,nodes})=>({id,impact,nodes:nodes.map(n=>({target:n.target,html:n.html}))})),guards:await page.locator('[data-base-ui-focus-guard]').evaluateAll(nodes=>nodes.map(e=>({tag:e.tagName,role:e.getAttribute('role'),hidden:e.getAttribute('aria-hidden'),tabindex:e.getAttribute('tabindex')})))});
    await page.keyboard.press('Escape');await page.waitForTimeout(450);await page.getByRole('button',{name:'Bare Menu trigger',exact:true}).click();await page.waitForTimeout(450);
    const bareAxe=await new AxeBuilder({page}).analyze();result.cases.push({label:'bare-menu-axe',violations:bareAxe.violations.map(({id,impact,nodes})=>({id,impact,targets:nodes.map(n=>n.target)}))});
    await page.keyboard.press('Escape');await page.waitForTimeout(450);
    await page.emulateMedia({reducedMotion:'reduce'});await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(300);await page.getByRole('menuitem',{name:'Delta',exact:true}).click();await page.waitForTimeout(300);result.cases.push({label:'reduced-activation',...(await state())});
    await page.emulateMedia({forcedColors:'active'});await page.getByRole('button',{name:'More commands',exact:true}).click();await page.waitForTimeout(350);result.cases.push({label:'forced-colors',media:await page.evaluate(()=>({match:matchMedia('(forced-colors: active)').matches,supports:CSS.supports('forced-color-adjust','auto'),buttonColor:getComputedStyle(document.querySelector('#bare-button')).color,buttonBg:getComputedStyle(document.querySelector('#bare-button')).backgroundColor}))});await page.screenshot({path:path.join(dir,`${name}-forced-colors.png`)});
    await context.close();
  } catch(error){result.fatal=String(error);}finally{await browser?.close();results.push(result);await fs.writeFile(path.join(dir,'cross-browser-results.json'),JSON.stringify(results,null,2));}
}
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
const page=await context.newPage();await page.goto(base+'?width=300&natural=1&large=1');await page.locator('[data-harness-version="toolbar-overflow-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(450);
const mobile={label:'mobile-touch-large-text',viewport:await page.evaluate(()=>({inner:innerWidth,client:document.documentElement.clientWidth,body:document.body.scrollWidth,overlay:!!document.querySelector('vite-error-overlay')}))};
if(mobile.viewport.inner!==390||mobile.viewport.overlay)throw new Error('Invalid mobile fixture');
await page.getByRole('button',{name:'More commands',exact:true}).tap();await page.waitForTimeout(450);mobile.menu=await page.getByRole('menu').innerText();await page.screenshot({path:path.join(dir,'mobile-large-touch.png')});await page.getByRole('menuitem',{name:'Delta',exact:true}).tap();await page.waitForTimeout(350);mobile.events=await page.locator('#event-log').innerText();
await page.setViewportSize({width:320,height:568});await page.waitForTimeout(400);await page.getByRole('button',{name:'More commands',exact:true}).tap();await page.waitForTimeout(400);await page.screenshot({path:path.join(dir,'mobile-320-open.png')});mobile.narrow=await page.getByRole('menu').boundingBox();
results.push(mobile);await context.close();await browser.close();await fs.writeFile(path.join(dir,'cross-browser-results.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results.map(r=>({name:r.name,version:r.version,cases:r.cases?.map(c=>({label:c.label,focus:c.focus,componentHidden:c.componentHidden,componentDisplay:c.componentDisplay,events:c.domain?.events})),fatal:r.fatal,label:r.label,viewport:r.viewport}))));
