import { chromium,firefox,webkit,expect } from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const out=new URL('./',import.meta.url).pathname;
const result=[];
for(const [name,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch(name==='firefox'?{headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-tab-panel'}}:{headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1000,height:650},forcedColors:'active'});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v2.html?mode=static',{waitUntil:'networkidle'});
 await page.getByRole('textbox',{name:'Before sentinel',exact:true}).click();await page.keyboard.press('Tab');await page.keyboard.press('Tab');
 const data=await page.getByTestId('panel-a').evaluate(x=>{
  const colorProbe=adjust=>{const e=document.createElement('div');e.style.cssText=`color:rgb(100,20,170);background:rgb(20,160,30);forced-color-adjust:${adjust}`;document.body.append(e);const r={color:getComputedStyle(e).color,background:getComputedStyle(e).backgroundColor,adjust:getComputedStyle(e).forcedColorAdjust};e.remove();return r;};
  return {match:matchMedia('(forced-colors:active)').matches,support:CSS.supports('forced-color-adjust','none'),focused:document.activeElement===x,outline:{color:getComputedStyle(x).outlineColor,width:getComputedStyle(x).outlineWidth,style:getComputedStyle(x).outlineStyle},nativeAuto:colorProbe('auto'),nativeNone:colorProbe('none')};
 });
 await page.screenshot({path:`${out}artifacts/${name}-forced-colors-panel-focus.png`});
 result.push({browser:name,...data});
 }finally{await browser.close();}
}
await writeFile(`${out}forced-colors-v1-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
