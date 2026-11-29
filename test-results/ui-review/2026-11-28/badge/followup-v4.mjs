import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile,mkdir,readFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/badge';const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/badge/harness-v2.html';
const out={startedAt:new Date().toISOString(),results:[],console:[]};
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-badge',{recursive:true});
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-badge'}}:{})});
 const page=await browser.newPage({viewport:{width:1024,height:900}});await page.goto(url);await page.locator('[data-harness-version="badge-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
 await page.locator('#ltr-destination').scrollIntoViewIfNeeded();
 const hit=await page.locator('[data-testid="ltr-motion-indicator"]').evaluate(n=>{const r=n.getBoundingClientRect();return {rect:{x:r.x,y:r.y,width:r.width,height:r.height},innerHeight,button:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')?.id,pointer:getComputedStyle(n).pointerEvents};});
 await page.locator('#geometry').screenshot({path:`${dir}/${name}-v2-geometry.png`});await page.locator('#themes').screenshot({path:`${dir}/${name}-v2-themes.png`});
 await page.setViewportSize({width:320,height:740});await page.locator('#themes').screenshot({path:`${dir}/${name}-v2-narrow.png`});
 await page.locator('#scroll-parent').evaluate(n=>{n.scrollLeft=80});const integration=await page.locator('#constrained-badge').evaluate(n=>{const b=n.querySelector('[data-md3-badge-indicator]'),r=n.getBoundingClientRect(),q=b.getBoundingClientRect();return {root:{x:r.x,y:r.y,width:r.width,height:r.height},badge:{x:q.x,y:q.y,width:q.width,height:q.height},leftOverlap:r.right-q.x,bottom:q.bottom-r.y,parentScroll:n.parentElement.parentElement.scrollLeft};});
 out.results.push({browser:name,version:browser.version(),marker:await page.locator('[data-harness-version]').getAttribute('data-harness-version'),hit,integration});
 await browser.close();await writeFile(`${dir}/followup-v4.json`,JSON.stringify(out,null,2));
}
const browser=await chromium.launch({headless:true});
for(const js of [false,true]){
 const ctx=await browser.newContext({javaScriptEnabled:js,viewport:{width:1024,height:900}});const page=await ctx.newPage();page.on('console',m=>{if(['warning','error'].includes(m.type()))out.console.push({js,type:m.type(),text:m.text()})});page.on('pageerror',e=>out.console.push({js,type:'pageerror',text:String(e)}));
 await page.goto('http://127.0.0.1:3100/badges');if(js)await page.getByRole('button',{name:'Check refs'}).click();
 const badges=await page.locator('[data-md3-badge]').evaluateAll(ns=>ns.map(n=>{const b=n.querySelector('[data-md3-badge-indicator]');return {id:n.getAttribute('data-testid'),label:b.textContent,opacity:getComputedStyle(b).opacity,font:getComputedStyle(b).fontSize,aria:b.getAttribute('aria-hidden'),rect:JSON.stringify(b.getBoundingClientRect())};}));
 out.results.push({production:true,js,badges,refs:js?await page.getByTestId('badge-refs').innerText():null,styles:await page.locator('style').count()});
 if(js){await page.getByRole('button',{name:'Add messages'}).click();const dst=page.getByRole('button',{name:'Inbox, 999+ unread messages'}).filter({has:page.getByTestId('changing-badge')});out.results.push({productionUpdate:true,name:await dst.getAttribute('aria-label'),description:await page.locator('#changing-badge-count').textContent()});await dst.focus();await page.keyboard.press('Enter');out.results.push({productionClear:true,focus:await page.evaluate(()=>document.activeElement?.getAttribute('aria-label')),opacity:await page.getByTestId('changing-badge').locator('[data-md3-badge-indicator]').evaluate(n=>getComputedStyle(n).opacity)});await page.waitForTimeout(500);await page.screenshot({path:`${dir}/production-badges-hydrated.png`,fullPage:true});}
 await page.goto('http://127.0.0.1:3100/streaming');await page.getByTestId('streamed-badge').waitFor({state:'attached'});out.results.push({stream:true,js,visible:await page.getByTestId('streamed-badge').isVisible(),label:await page.getByTestId('streamed-badge').textContent(),aria:await page.getByTestId('streamed-badge').locator('[data-md3-badge-indicator]').getAttribute('aria-hidden')});await ctx.close();
}
await browser.close();await writeFile(`${dir}/followup-v4.json`,JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2));
