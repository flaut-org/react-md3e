import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const base=new URL('./',import.meta.url).pathname;
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu/harness.html';
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:320,height:568}});
const page=await context.newPage();
const measure=()=>page.evaluate(()=>{
  const rect=el=>{const r=el.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
  const popup=document.querySelector('[data-testid="popup"]');const toggle=document.querySelector('#fab-toggle');
  const t=toggle.getBoundingClientRect();
  const hit=document.elementFromPoint(t.x+t.width/2,t.y+t.height/2);
  return{marker:document.querySelector('[data-harness-version]').getAttribute('data-harness-version'),popup:rect(popup),toggle:rect(toggle),hitToggle:toggle.contains(hit),font:getComputedStyle(document.querySelector('[data-md3-list-primary]')).fontSize,scrollTop:popup.scrollTop,scrollHeight:popup.scrollHeight,clientHeight:popup.clientHeight,side:popup.getAttribute('data-side'),active:document.activeElement?.getAttribute('data-testid'),events:window.qaEvents};
});
await page.goto(`${url}?long=1&size=large`);await page.locator('#fab-toggle').waitFor();
await page.evaluate(()=>document.querySelector('[data-harness-version]').classList.add('text-scale'));
await page.locator('#fab-toggle').press('ArrowDown');await page.waitForTimeout(850);
const first=await measure();await page.screenshot({path:`${base}narrow-200percent-text-first.png`});
await page.keyboard.press('End');await page.waitForTimeout(150);
const last=await measure();await page.screenshot({path:`${base}narrow-200percent-text-last.png`});
await page.locator('#fab-toggle').click();await page.waitForTimeout(850);
await page.setViewportSize({width:1000,height:800});
await page.goto(`${url}?count=2`);await page.locator('#fab-toggle').waitFor();
await page.locator('[data-testid="subject"]').evaluate(el=>{el.style.top='24px';el.style.bottom='auto';});
await page.locator('#fab-toggle').click();await page.waitForTimeout(850);
const top=await measure();await page.screenshot({path:`${base}top-edge-collision.png`});
await page.locator('[data-testid="action-1"]').click();await page.waitForTimeout(850);
const topChosen=await page.evaluate(()=>({expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded'),events:window.qaEvents}));
await context.close();
const touch=await browser.newContext({viewport:{width:320,height:256},hasTouch:true,isMobile:true});
const touchPage=await touch.newPage();
await touchPage.goto(`${url}?long=1`);await touchPage.locator('#fab-toggle').tap();await touchPage.waitForTimeout(850);
const cdp=await touch.newCDPSession(touchPage);
const scroll=[];
for(let gesture=0;gesture<6;gesture++) {
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:160,y:130}]});
  for(let i=1;i<=8;i++) {
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:160,y:130-i*12}]});
    await touchPage.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await touchPage.waitForTimeout(100);
  scroll.push(await touchPage.locator('[data-testid="popup"]').evaluate(el=>({scrollTop:el.scrollTop,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight})));
}
await touchPage.screenshot({path:`${base}touch-real-gesture-scroll.png`});
await touchPage.locator('#fab-toggle').tap();await touchPage.waitForTimeout(850);
const touchClosed=await touchPage.locator('#fab-toggle').getAttribute('aria-expanded');
await writeFile(`${base}boundary-results.json`,JSON.stringify({first,last,top,topChosen,scroll,touchClosed},null,2));
console.log({first,last,top,topChosen,scroll,touchClosed});
await touch.close();await browser.close();
