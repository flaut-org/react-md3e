import { chromium,firefox,webkit } from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const out=new URL('./',import.meta.url).pathname;
const result={startedAt:new Date().toISOString(),priorAttempt:{script:'forced-colors-v1.mjs',outcome:'Chromium screenshot captured; Firefox click timeout because vite-error-overlay intercepted pointer. JSON was not flushed before uncaught timeout; retained command transcript and screenshot. This is fixture evidence, no product claim.'},overlay:null,checks:[]};
const control=await chromium.launch({headless:true});try{const p=await control.newPage();await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v2.html?mode=static',{waitUntil:'networkidle'});result.overlay=await p.locator('vite-error-overlay').evaluateAll(xs=>xs.map(x=>x.shadowRoot?.textContent?.slice(0,5000)||x.textContent));}finally{await control.close();}
for(const [name,type]of Object.entries({chromium,firefox,webkit})){
 let browser;
 try{
 browser=await type.launch(name==='firefox'?{headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab-panel'}}:{headless:true});
 const page=await browser.newPage({viewport:{width:1000,height:650},forcedColors:'active'});
 await page.goto('http://127.0.0.1:6106/iframe.html?id=components-tabs--primary&viewMode=story',{waitUntil:'networkidle'});
 await page.getByRole('tab',{name:'Flights',exact:true}).click();await page.keyboard.press('Tab');
 const data=await page.getByRole('tabpanel').evaluate(x=>{
  const colorProbe=adjust=>{const e=document.createElement('div');e.style.cssText=`color:rgb(100,20,170);background:rgb(20,160,30);forced-color-adjust:${adjust}`;document.body.append(e);const r={color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor,adjust:getComputedStyle(e).forcedColorAdjust};e.remove();return r;};
  return {match:matchMedia('(forced-colors:active)').matches,support:CSS.supports('forced-color-adjust','none'),focused:document.activeElement===x,outline:{color:getComputedStyle(x).outlineColor,width:getComputedStyle(x).outlineWidth,style:getComputedStyle(x).outlineStyle},nativeAuto:colorProbe('auto'),nativeNone:colorProbe('none')};
 });
 await page.screenshot({path:`${out}artifacts/${name}-forced-colors-story-panel-focus.png`});result.checks.push({browser:name,...data});
 }catch(e){result.checks.push({browser:name,error:String(e)});}finally{if(browser)await browser.close();await writeFile(`${out}forced-colors-v2-results.json`,JSON.stringify(result,null,2));}
}
result.finishedAt=new Date().toISOString();await writeFile(`${out}forced-colors-v2-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
