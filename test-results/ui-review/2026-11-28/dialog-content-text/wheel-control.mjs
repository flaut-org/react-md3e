import {firefox} from '@playwright/test';
import {mkdir,readFile,writeFile} from 'node:fs/promises';

const base=new URL('./',import.meta.url).pathname;
await mkdir('/private/tmp/react-md3e-qa-firefox-dialog-content-text',{recursive:true});
const browser=await firefox.launch({headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-dialog-content-text'}});
const result={at:new Date().toISOString(),scope:'Discriminating giant-wheel input timing from product reading failure',runs:[]};
const text=('Keep your favorite journeys together so you can find them later. ').repeat(12)+'FINAL TEXT AT 200 PERCENT.';
for(const source of ['DCT','native']) {
 const page=await browser.newPage({viewport:{width:320,height:480},reducedMotion:'reduce'});
 let scroll;
 if(source==='DCT'){
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content-text/harness-v2.html');
  await page.waitForFunction(()=>Boolean(window.qa));
  await page.evaluate(text=>window.qa.set({text,scale:2}),text);
  await page.locator('#opener').click();
  scroll=page.getByTestId('content');
 }else{
  await page.setContent('<!doctype html><html lang="en"><title>Native scroll control</title><body><div id="scroll" style="width:224px;height:314px;overflow:auto;font:28px/40px Arial,sans-serif;padding:0 24px"><p style="margin:0"></p></div></body></html>');
  await page.locator('p').evaluate((node,text)=>node.textContent=text,text);
  scroll=page.locator('#scroll');
 }
 await scroll.hover();
 await page.mouse.wheel(0,30000);
 const observations=[];
 for(const wait of [250,500,500]){
  await page.waitForTimeout(wait);
  observations.push({wait,...await scroll.evaluate(node=>({scrollTop:node.scrollTop,scrollHeight:node.scrollHeight,clientHeight:node.clientHeight}))});
 }
 result.runs.push({source,observations});
 await page.close();
}
await browser.close();
await writeFile(`${base}raw/wheel-control.json`,JSON.stringify(result,null,2));
const initial=JSON.parse(await readFile(`${base}raw/supplement-initial-failure.json`,'utf8'));
initial.amendments=[{at:new Date().toISOString(),correction:'The initial engine label was a transcription assumption, not captured by the aborted script. Geometry 410px and loop order support Firefox; do not claim Chromium attribution. Retain original raw assertion. Native Firefox comparator in wheel-control.json discriminates the input assumption.'}];
await writeFile(`${base}raw/supplement-initial-failure.json`,JSON.stringify(initial,null,2));
console.log(JSON.stringify(result,null,2));
