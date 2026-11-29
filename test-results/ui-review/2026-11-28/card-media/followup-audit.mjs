import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-media/harness-v2.html';
const svg=await readFile(path.join(base,'marked.svg'),'utf8');
const summary=[];

for(const [name,type] of Object.entries({chromium,firefox,webkit})) {
  const ffhome='/private/tmp/react-md3e-qa-firefox-card-media';
  await mkdir(ffhome,{recursive:true});
  const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:ffhome}}:{})});
  const context=await browser.newContext({viewport:{width:1000,height:1000}});
  const page=await context.newPage();
  const result={browser:name,version:browser.version(),harnessVersion:'card-media-v2',at:new Date().toISOString(),checks:[],diagnostics:[]};
  const check=(id,description,pass,actual)=>result.checks.push({id,description,status:pass?'PASS':'FAIL',actual});
  page.on('console',(msg)=>{if(['error','warning'].includes(msg.type())){result.diagnostics.push({type:msg.type(),text:msg.text()});}});
  page.on('pageerror',(err)=>result.diagnostics.push({type:'pageerror',text:err.message}));
  await page.route('**/qa-media/image.svg?*',async(route)=>{
    await new Promise(resolve=>setTimeout(resolve,400));
    const fail=new URL(route.request().url()).searchParams.get('kind')==='bad';
    await route.fulfill({status:fail?404:200,contentType:'image/svg+xml',body:fail?'missing image':svg});
  });
  await page.goto(url,{waitUntil:'load'});
  await page.locator('[data-harness-version="card-media-v2"]').waitFor();
  await page.waitForFunction(()=>document.getElementById('natural')?.naturalWidth>0);
  result.fixture=await page.locator('.scroll-parent').evaluate(node=>({tabIndex:node.tabIndex,role:node.getAttribute('role'),name:node.getAttribute('aria-label')}));
  check('CM-06','Corrected immutable scrolling fixture verified',result.fixture.tabIndex===0&&result.fixture.role==='region',result.fixture);
  result.hiddenInitial=await page.locator('#hidden-library').evaluate(node=>({outer:node.outerHTML,inlineDisplay:node.style.display,computedDisplay:getComputedStyle(node).display,rect:node.getBoundingClientRect().toJSON()}));
  result.hiddenNames=await page.locator('#hidden-comparison').ariaSnapshot();
  const withClass=await page.locator('#hidden-library').evaluate(node=>{const cls=node.className;node.className='';const absent={display:getComputedStyle(node).display,rendered:node.getClientRects().length};node.className=cls;return absent;});
  check('CM-08','CSS class isolates hidden violation',result.hiddenInitial.computedDisplay==='block'&&result.hiddenInitial.inlineDisplay===''&&withClass.display==='none'&&withClass.rendered===0,{withClass:result.hiddenInitial,withoutClass:withClass,names:result.hiddenNames});
  await page.locator('#hidden-comparison').screenshot({path:path.join(base,'images',`${name}-hidden-confirmation.png`),animations:'allow'});
  result.nativeSizing=await page.evaluate(()=>{
    const ids=['reserved','native-reserved'];
    const measure=()=>ids.map(id=>{const n=document.getElementById(id);const r=n.getBoundingClientRect();return{id,width:r.width,height:r.height,attrHeight:n.getAttribute('height'),computedHeight:getComputedStyle(n).height};});
    const explicit=measure();ids.forEach(id=>document.getElementById(id).style.height='auto');const responsive=measure();ids.forEach(id=>document.getElementById(id).style.removeProperty('height'));return{explicit,responsive};
  });
  check('CM-03-v2','Explicit height and opt-in auto sizing match native semantics',result.nativeSizing.explicit.every(r=>r.width===320&&r.height===200)&&result.nativeSizing.responsive.every(r=>r.width===320&&r.height===160),result.nativeSizing);
  result.axe=await new AxeBuilder({page}).include('main').analyze();
  check('CM-06','Axe corrected fixture',result.axe.violations.length===0,result.axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  await page.evaluate(()=>{for(const node of document.querySelectorAll('#native-states > .panel')){node.style.width='160px';}});
  await page.locator('#fail').click();
  await page.waitForTimeout(600);
  result.narrowError=await page.locator('#reserved').evaluate(n=>({width:n.getBoundingClientRect().width,height:n.getBoundingClientRect().height,alt:n.alt,scrollWidth:n.scrollWidth,clientWidth:n.clientWidth,naturalWidth:n.naturalWidth}));
  result.narrowErrorName=await page.locator('#reserved').ariaSnapshot();
  check('CM-06','Narrow failed image retains complete accessible name',result.narrowError.width===160&&result.narrowErrorName.includes(result.narrowError.alt),{rect:result.narrowError,name:result.narrowErrorName});
  await page.locator('#native-states').screenshot({path:path.join(base,'images',`${name}-narrow-error.png`),animations:'allow'});
  for(const id of ['recover','fail','recover','fail','recover']) { await page.locator(`#${id}`).click(); }
  await page.waitForTimeout(650);
  result.rapid=await page.evaluate(()=>({events:window.qaEvents.filter(e=>['reserved','native-reserved'].includes(e.id)),images:['reserved','native-reserved'].map(id=>{const n=document.getElementById(id);return{id,src:n.currentSrc,loaded:n.naturalWidth>0};})}));
  const libs=result.rapid.events.filter(e=>e.id==='reserved').map(e=>e.type);
  const natives=result.rapid.events.filter(e=>e.id==='native-reserved').map(e=>e.type);
  check('CM-03','Rapid source replacement matches native outcomes',result.rapid.images.every(i=>i.loaded&&i.src.includes('kind=recover'))&&JSON.stringify(libs)===JSON.stringify(natives),result.rapid);
  result.hitTesting=await page.locator('#natural-card').evaluate(card=>{const r=card.getBoundingClientRect();return{corner:document.elementFromPoint(r.x+1,r.y+1)?.id,center:document.elementFromPoint(r.x+r.width/2,r.y+20)?.id};});
  check('CM-07','Card clip excludes corner image hit',result.hitTesting.center==='natural'&&result.hitTesting.corner!=='natural',result.hitTesting);
  // Production Next is a separate server-authored framework control, not the diagnostic React client.
  const response=await page.goto('http://127.0.0.1:3100/surfaces',{waitUntil:'load'});
  await page.locator('[data-testid="server-card-filled"] [data-md3-card-media]').waitFor();
  result.next={status:response.status(),images:await page.locator('[data-testid^="server-card-"] [data-md3-card-media]').evaluateAll(nodes=>nodes.map(n=>({tag:n.tagName,alt:n.alt,src:n.getAttribute('src'),loaded:n.naturalWidth>0,display:getComputedStyle(n).display,width:n.getBoundingClientRect().width,clientMarkers:n.querySelectorAll('*').length}))),styleCount:await page.locator('style').count()};
  const html=await response.text();
  result.next.serverHtmlHasImg=html.includes('alt="Mountain lake"')&&html.includes('data-md3-card-media');
  result.next.serverHtmlHasFlight=html.includes('self.__next_f.push');
  const rsc=await context.request.get('http://127.0.0.1:3100/surfaces?_rsc=card-media-audit',{headers:{RSC:'1'}});
  const text=await rsc.text();
  await writeFile(path.join(base,'raw',`${name}-next-rsc.txt`),text);
  result.next.rsc={status:rsc.status(),contentType:rsc.headers()['content-type'],mediaHostOutput:text.includes('data-md3-card-media'),mediaClientReference:/\"CardMedia\"/.test(text)};
  check('CM-09','Production Next styled server images and Flight host output',result.next.serverHtmlHasImg&&result.next.images.length===3&&result.next.images.every(i=>i.loaded&&i.display==='block')&&result.next.rsc.contentType?.includes('text/x-component')&&result.next.rsc.mediaHostOutput,result.next);
  if(name==='chromium'){await page.locator('[data-testid="card-variants"]').screenshot({path:path.join(base,'images','chromium-next-server-media.png'),animations:'allow'});}
  const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:800}});
  const serverPage=await nojs.newPage();
  await serverPage.goto('http://127.0.0.1:3100/surfaces',{waitUntil:'load'});
  result.next.noJsImages=await serverPage.locator('[data-testid^="server-card-"] [data-md3-card-media]').evaluateAll(nodes=>nodes.map(n=>({tag:n.tagName,alt:n.alt,loaded:n.naturalWidth>0,display:getComputedStyle(n).display})));
  check('CM-09','Images work with JavaScript disabled',result.next.noJsImages.length===3&&result.next.noJsImages.every(n=>n.loaded&&n.display==='block'),result.next.noJsImages);
  await nojs.close();
  await writeFile(path.join(base,'raw',`${name}-followup.json`),JSON.stringify(result,null,2));
  summary.push({browser:name,version:browser.version(),checks:result.checks,diagnostics:result.diagnostics});
  console.log(`${name}: followup ${result.checks.filter(c=>c.status==='PASS').length}/${result.checks.length}`);
  await context.close();
  await browser.close();
}
// Real emulated touch, with viewport meta/actual CSS viewport control.
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
const page=await context.newPage();
await page.goto(url,{waitUntil:'load'});
await page.locator('[data-harness-version="card-media-v2"]').waitFor();
await page.locator('#opt-in').tap();
await page.locator('#decorative-action').tap();
const touch=await page.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,maxTouchPoints:navigator.maxTouchPoints,events:window.qaEvents.filter(e=>['click','action'].includes(e.type))}));
touch.status=touch.innerWidth===390&&touch.clientWidth===390&&touch.maxTouchPoints>0&&touch.events.filter(e=>e.type==='click').length===1&&touch.events.filter(e=>e.type==='action').length===1?'PASS':'FAIL';
await page.locator('#constraints').screenshot({path:path.join(base,'images','chromium-touch-constraints.png'),animations:'allow'});
await writeFile(path.join(base,'raw','touch.json'),JSON.stringify(touch,null,2));
await context.close();await browser.close();
await writeFile(path.join(base,'raw','followup-summary.json'),JSON.stringify({summary,touch},null,2));
