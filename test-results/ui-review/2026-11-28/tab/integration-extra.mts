import { chromium, webkit } from 'playwright-core';
import { writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/tab');
const output={startedAt:new Date().toISOString(),production:{},touch:[]};
const response=await fetch('http://127.0.0.1:3100/tabs');const html=await response.text();await writeFile(path.join(dir,'next-tabs-server.html'),html);
const rsc=await fetch('http://127.0.0.1:3100/tabs?_rsc=independent-tab-qa',{headers:{RSC:'1'}});const rscBody=await rsc.text();await writeFile(path.join(dir,'next-tabs-rsc.txt'),rscBody);
output.production.response={status:response.status,contentType:response.headers.get('content-type'),hasButtonMarkup:/<button[^>]*role="tab"/.test(html),hasStreamedContent:html.includes('Server streamed tab content'),rscStatus:rsc.status,rscContentType:rsc.headers.get('content-type'),rscHasTabClientReference:rscBody.includes('Tab')&&rscBody.includes('static/chunks'),rscHasServerContent:rscBody.includes('Server streamed tab content')};
const browser=await chromium.launch({headless:true});
try{
 const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1280,height:900}});const p=await noJs.newPage();await p.goto('http://127.0.0.1:3100/tabs');await p.evaluate(()=>document.fonts.ready);
 output.production.noJs={tabs:await p.locator('[data-testid="server-tabs"] [role=tab]').evaluateAll(ns=>ns.map(n=>({text:n.textContent,type:n.type,selected:n.getAttribute('aria-selected'),rect:n.getBoundingClientRect().toJSON(),fallback:getComputedStyle(n,'::after').width}))),text:await p.locator('[data-testid="server-tabs"]').innerText()};await p.screenshot({path:path.join(dir,'next-tabs-before-hydration.png'),animations:'allow'});await noJs.close();
 const context=await browser.newContext({viewport:{width:1280,height:900}});const page=await context.newPage();const consoleLog=[];page.on('pageerror',e=>consoleLog.push({type:'pageerror',text:e.message}));page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleLog.push({type:m.type(),text:m.text()});});await page.goto('http://127.0.0.1:3100/tabs');await page.getByTestId('streamed-tab-content').waitFor();const root=page.getByTestId('server-tabs');await root.getByRole('tab',{name:'Hotels'}).click();await page.waitForTimeout(350);output.production.hydrated={selected:await root.getByRole('tab',{selected:true}).innerText(),panel:await root.getByRole('tabpanel').innerText(),controls:await root.getByRole('tab',{selected:true}).getAttribute('aria-controls'),panelId:await root.getByRole('tabpanel').getAttribute('id'),console:consoleLog};await page.screenshot({path:path.join(dir,'next-tabs-hydrated.png'),animations:'allow'});await context.close();
 output.production.emittedBoundary=(await readFile('packages/react-md3e/dist/components/tabs/tab/tab.component.js','utf8')).slice(0,50);
}finally{await browser.close();}
for(const [name,engine] of Object.entries({chromium,webkit})){
 const b=await engine.launch({headless:true});const context=await b.newContext({viewport:{width:320,height:700},deviceScaleFactor:1,isMobile:true,hasTouch:true});const p=await context.newPage();const log=[];p.on('pageerror',e=>log.push(e.message));
 try{
  const go=async scene=>{await p.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab/harness-v2.html?scene=${scene}&width=288`);await p.locator('[data-harness-version="tab-v2"]').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);};
  await go('basic');const viewport=await p.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,meta:document.querySelector('meta[name=viewport]')?.getAttribute('content')}));await p.locator('#basic-two').tap();await p.waitForTimeout(350);const selection=await p.evaluate(()=>({events:window.qa.events,selected:document.querySelector('[role=tab][aria-selected=true]')?.id,ink:document.querySelectorAll('[data-md3-ripple-ink]').length}));await p.screenshot({path:path.join(dir,`${name}-touch-basic.png`),animations:'allow'});
  await go('scroll');let swipe=null;
  if(name==='chromium'){
   const box=await p.locator('#scroll-list').boundingBox();const cdp=await context.newCDPSession(p);const y=box.y+box.height/2;await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:270,y}]});for(const x of [240,210,180,150,120,90,60]){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});await p.waitForTimeout(20);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(500);swipe=await p.locator('#scroll-list').evaluate(n=>({scrollLeft:n.scrollLeft,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth}));await cdp.detach();
  }else{await p.locator('#scroll-list').evaluate(n=>n.scrollLeft=n.scrollWidth);}
  await p.locator('#scroll-5').tap();await p.waitForTimeout(300);const overflow=await p.evaluate(()=>({selected:document.querySelector('[role=tab][aria-selected=true]')?.id,scrollLeft:document.getElementById('scroll-list').scrollLeft,outer:document.getElementById('outer-scroll').scrollTop,events:window.qa.events}));await p.screenshot({path:path.join(dir,`${name}-touch-scroll.png`),animations:'allow'});output.touch.push({name,version:b.version(),viewport,selection,swipe,overflow,console:log});
 }finally{await context.close();await b.close();}
}
output.endedAt=new Date().toISOString();await writeFile(path.join(dir,'integration-extra.json'),JSON.stringify(output,null,2));console.log(JSON.stringify(output));
