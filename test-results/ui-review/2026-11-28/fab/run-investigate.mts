import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('test-results/ui-review/2026-11-28/fab');
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab/harness-v2.html';
const result:any={startedAt:new Date().toISOString(),text:[],next:[],sources:[],console:[],images:[]};
async function save(){await writeFile(path.join(out,'investigation-results.json'),JSON.stringify(result,null,2));}
async function snapshot(page:any,name:string,selector?:string){await(selector?page.locator(selector):page).screenshot({path:path.join(out,name),animations:'allow'});result.images.push(name);}
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 const opts:any={headless:true};if(name==='firefox'){await mkdir('/private/tmp/react-md3e-qa-firefox-fab',{recursive:true});opts.env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-fab'};}
 const browser=await engine.launch(opts);const context=await browser.newContext({viewport:{width:1100,height:900}});const page=await context.newPage();page.setDefaultTimeout(10000);page.on('pageerror',e=>result.console.push({browser:name,text:String(e)}));page.on('console',m=>{if(['error','warning'].includes(m.type())){result.console.push({browser:name,type:m.type(),text:m.text()});}});
 await page.goto(url);await page.locator('[data-harness-version="fab-harness-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
 for(const scale of ['100%','200%']){
  await page.evaluate(scale=>document.documentElement.style.fontSize=scale,scale);await page.locator('[data-scene="sizes"]').scrollIntoViewIfNeeded();await snapshot(page,`${name}-text-icons-${scale.slice(0,-1)}.png`,'[data-scene="sizes"]');
  const data=await page.locator('[data-scene="sizes"] [data-md3-fab]').evaluateAll(nodes=>nodes.map(node=>{const icon=node.querySelector('[data-md3-fab-icon]')!;const range=document.createRange();range.selectNodeContents(icon);const ancestors=[];for(let p:Element|null=icon;p&&p!==node.parentElement;p=p.parentElement){const r=p.getBoundingClientRect(),s=getComputedStyle(p);ancestors.push({tag:p.tagName,attrs:[...p.attributes].map(a=>[a.name,a.value]),rect:{x:r.x,y:r.y,width:r.width,height:r.height},fontSize:s.fontSize,lineHeight:s.lineHeight,overflow:s.overflow,display:s.display,alignItems:s.alignItems});}const b=range.getBoundingClientRect();return{id:node.getAttribute('data-testid'),range:{x:b.x,y:b.y,width:b.width,height:b.height},ancestors};}));result.text.push({browser:name,scale,data});await save();
 }
 // Browser-only discriminating control; leaves implementation files untouched.
 await page.locator('[data-md3-fab-icon]').evaluateAll(nodes=>nodes.forEach((n:any)=>n.style.lineHeight='1'));
 await snapshot(page,`${name}-text-icons-200-lineheight-control.png`,'[data-scene="sizes"]');
 await page.goto('http://127.0.0.1:3100/fabs');await page.getByTestId('server-fab').waitFor();const server=await page.getByTestId('server-fab').evaluate(n=>({tag:n.tagName,name:n.getAttribute('aria-label'),width:n.getBoundingClientRect().width,radius:getComputedStyle(n).borderRadius}));await page.getByRole('button',{name:'Submit floating action',exact:true}).click();const submit=await page.getByTestId('fab-submission').textContent();await page.getByRole('button',{name:'Focus floating action',exact:true}).click();const focused=await page.getByRole('button',{name:'Submit floating action',exact:true}).evaluate(n=>n===document.activeElement);await snapshot(page,`${name}-next-fabs.png`);result.next.push({browser:name,server,submit,focused});
 await page.goto('http://127.0.0.1:3100/streaming');const streamed=page.getByRole('button',{name:'Streamed floating action',exact:true});await streamed.waitFor();result.next.push({browser:name,streamed:await streamed.evaluate(n=>({width:n.getBoundingClientRect().width,name:n.getAttribute('aria-label')}))});
 if(name==='chromium'){
  const noJS=await browser.newContext({javaScriptEnabled:false,viewport:{width:1100,height:900}});const serverpage=await noJS.newPage();await serverpage.goto('http://127.0.0.1:3100/fabs');result.next.push({browser:name,javascript:false,server:await serverpage.getByTestId('server-fab').evaluate(n=>({tag:n.tagName,name:n.getAttribute('aria-label'),width:n.getBoundingClientRect().width,radius:getComputedStyle(n).borderRadius}))});await snapshot(serverpage,'chromium-next-no-javascript.png');await noJS.close();
  for(const slug of ['specs','accessibility']){try{await page.goto(`https://m3.material.io/components/floating-action-button/${slug}`,{waitUntil:'domcontentloaded',timeout:30000});await page.waitForTimeout(2500);const text=await page.locator('body').innerText();await writeFile(path.join(out,`official-md3-${slug}.txt`),text);await snapshot(page,`official-md3-${slug}.png`);result.sources.push({url:page.url(),textLength:text.length,status:'rendered',capturedAt:new Date().toISOString()});}catch(e){result.sources.push({slug,error:String(e)});}await save();}
 }
 await context.close();await browser.close();await save();
}
result.finishedAt=new Date().toISOString();await save();console.log(JSON.stringify({next:result.next,sources:result.sources,console:result.console},null,2));
