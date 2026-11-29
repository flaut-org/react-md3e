import {chromium,firefox,webkit} from '@playwright/test';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
const dir='test-results/ui-review/2026-11-28/slider';
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/slider/harness-v3.html';
const result={startedAt:new Date().toISOString(),range:[],webkitControl:null,touchControlled:null};
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
  const env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-slider'};await mkdir(env.CFFIXED_USER_HOME,{recursive:true});
  const browser=await engine.launch({headless:true,...(name==='firefox'?{env}:{})});const page=await browser.newPage({viewport:{width:1000,height:900}});
  await page.goto(`${base}?suite=motion`);await page.locator('[data-harness-version="slider-v3"]').waitFor();
  await page.locator('#motion-range input').first().focus();await page.keyboard.press('End');for(let i=0;i<5;i++)await page.keyboard.press('ArrowLeft');await page.waitForTimeout(450);
  const before=await page.locator('#motion-range input').evaluateAll(es=>es.map(e=>e.value));await page.keyboard.press('Tab');await page.waitForTimeout(90);
  const labels=await page.locator('#motion-range [data-md3-slider-value-label]').evaluateAll(es=>es.map(e=>({text:e.textContent,open:e.dataset.open,visibility:getComputedStyle(e).visibility,rect:e.getBoundingClientRect().toJSON()})));await page.screenshot({path:`dir-placeholder` .replace('dir-placeholder',`${dir}/images/${name}-auto-range-overlap.png`),animations:'allow'});
  await page.waitForTimeout(450);const settled=await page.locator('#motion-range [data-md3-slider-value-label]').evaluateAll(es=>es.map(e=>({text:e.textContent,visibility:getComputedStyle(e).visibility})));
  await page.emulateMedia({reducedMotion:'reduce'});await page.keyboard.press('Shift+Tab');await page.keyboard.press('Tab');const reduced=await page.locator('#motion-range [data-md3-slider-value-label]').evaluateAll(es=>es.map(e=>({text:e.textContent,visibility:getComputedStyle(e).visibility})));
  result.range.push({browser:name,before,labels,settled,reduced});
  if(name==='webkit'){
    await page.goto(`${base}?suite=basic`);const alt=[];for(let i=0;i<8;i++){await page.keyboard.press('Alt+Tab');alt.push(await page.evaluate(()=>({id:document.activeElement?.id,tag:document.activeElement?.tagName,root:document.activeElement?.closest('[data-md3-slider]')?.id})));}
    await page.locator('#scalar input').focus();const keys=[];for(const key of ['ArrowRight','Shift+ArrowRight','PageUp','Home','End']){await page.keyboard.press(key);keys.push(await page.locator('#scalar input').inputValue());}
    result.webkitControl={altTab:alt,focusedSliderKeys:keys};
  }
  await browser.close();
}
const browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const page=await context.newPage();await page.goto(`${base}?suite=basic`);await page.locator('#controlled').scrollIntoViewIfNeeded();const b=await page.locator('#controlled [data-md3-slider-track]').boundingBox();const session=await context.newCDPSession(page);await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width*.3,y:b.y+b.height/2}]});for(const f of [.4,.5,.6]){await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:b.x+b.width*f,y:b.y+b.height/2}]});await page.waitForTimeout(40);}await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});result.touchControlled={value:await page.locator('#controlled input').inputValue(),log:await page.evaluate(()=>window.qaLog)};await context.close();await browser.close();await writeFile(`${dir}/raw/investigation-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
