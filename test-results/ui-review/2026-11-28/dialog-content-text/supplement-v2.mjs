import {chromium,firefox,webkit,expect} from '@playwright/test';
import {mkdir,readFile,writeFile} from 'node:fs/promises';

const base=new URL('./',import.meta.url).pathname;
const result={at:new Date().toISOString(),cases:[],boundary:{}};
for(const [name,engine] of Object.entries({chromium,firefox,webkit})) {
 const launch={headless:true};
 if(name==='firefox'){
  await mkdir('/private/tmp/react-md3e-qa-firefox-dialog-content-text',{recursive:true});
  launch.env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-dialog-content-text'};
 }
 const browser=await engine.launch(launch);
 const page=await browser.newPage({viewport:{width:320,height:480},reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content-text/harness-v2.html');
 await page.locator('[data-harness-version="dct-v2"]').waitFor();
 await page.waitForFunction(()=>Boolean(window.qa));
 const set=async(next)=>{
  await page.evaluate(value=>window.qa.set(value),next);
  await page.waitForFunction(value=>Object.entries(value).every(([key,val])=>window.qa.getState()[key]===val),next);
 };
 await set({keepMounted:true});
 await page.locator('#opener').click();
 const id=await page.getByTestId('description').getAttribute('id');
 await page.locator('#close').click();
 await expect(page.getByTestId('description')).toHaveCount(1);
 await expect(page.getByTestId('description')).toBeHidden();
 await set({text:'Updated while retained and closed.'});
 await page.locator('#opener').click();
 await expect(page.getByTestId('popup')).toHaveAccessibleDescription('Updated while retained and closed.');
 expect(await page.getByTestId('description').getAttribute('id')).toBe(id);
 result.cases.push({browser:name,name:'keepMounted hidden retained text update',status:'PASS',id});
 const text=('Keep your favorite journeys together so you can find them later. ').repeat(12)+'FINAL TEXT AT 200 PERCENT.';
 await set({text,scale:2,keepMounted:false});
 await page.getByTestId('content').hover();
 const wheelProgress=[];
 for(let attempt=0;attempt<15;attempt+=1){
  await page.mouse.wheel(0,2000);
  await page.waitForTimeout(200);
  const progress=await page.getByTestId('content').evaluate(node=>({scrollTop:node.scrollTop,scrollHeight:node.scrollHeight,clientHeight:node.clientHeight}));
  wheelProgress.push(progress);
  if(progress.scrollTop>=progress.scrollHeight-progress.clientHeight-0.5){break;}
 }
 await writeFile(`${base}raw/${name}-wheel-progress.json`,JSON.stringify(wheelProgress,null,2));
 const data=await page.getByTestId('description').evaluate(node=>{
  const content=node.parentElement;
  const range=document.createRange();
  range.setStart(node.firstChild,node.firstChild.textContent.length-1);
  range.setEnd(node.firstChild,node.firstChild.textContent.length);
  const rect=range.getBoundingClientRect(),parent=content.getBoundingClientRect();
  return {fontSize:getComputedStyle(node).fontSize,last:{top:rect.top,bottom:rect.bottom,left:rect.left,right:rect.right},content:{top:parent.top,bottom:parent.bottom,left:parent.left,right:parent.right},scrollTop:content.scrollTop,scrollHeight:content.scrollHeight,clientHeight:content.clientHeight,pWidth:node.clientWidth,pScroll:node.scrollWidth,documentWidth:document.documentElement.scrollWidth,innerWidth};
 });
 await writeFile(`${base}raw/${name}-200-percent-observation.json`,JSON.stringify(data,null,2));
 expect(data.fontSize).toBe('28px');
 expect(data.last.bottom).toBeLessThanOrEqual(data.content.bottom+0.5);
 expect(data.last.top).toBeGreaterThanOrEqual(data.content.top-0.5);
 expect(data.pScroll).toBeLessThanOrEqual(data.pWidth+0.5);
 expect(data.documentWidth).toBe(320);
 if(name==='chromium') await page.screenshot({path:`${base}images/200-percent-long-end.png`});
 result.cases.push({browser:name,name:'320CSSpx + 200 percent LTR prose + actual mouse wheel end',status:'PASS',data});
 if(name==='chromium') {
  const response=await page.request.get('http://127.0.0.1:3100/dialog');
  const html=await response.text();
  result.boundary.next={status:response.status(),htmlContainsServerAuthoredDctPayload:html.includes('Server-authored dialog parts remain serializable.'),visibleParagraphServerMarkup:html.includes('<p>Server-authored dialog parts remain serializable.</p>'),expectedPortalClosed:true};
 }
 await browser.close();
}
const emitted=await readFile(new URL('../../../../packages/react-md3e/dist/components/dialog/dialog-content/dialog-content-text/dialog-content-text.component.js',import.meta.url),'utf8');
const node=await readFile(new URL('../../../../packages/react-md3e/dist/node/components/dialog/dialog-content/dialog-content-text/dialog-content-text.component.js',import.meta.url),'utf8');
result.boundary.modules={browserHasClientDirective:emitted.startsWith('"use client";'),nativeNodeHasClientDirective:node.startsWith('"use client";'),limit:'Directive spot-check and production /dialog composition; full graph/streamed DCT not audited.'};
await writeFile(`${base}raw/supplement-v2.json`,JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
