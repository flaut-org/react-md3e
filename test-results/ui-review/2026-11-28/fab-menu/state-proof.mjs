import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const base=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch();const context=await browser.newContext({viewport:{width:1000,height:800}});const page=await context.newPage();
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu/harness.html?mode=tracked&count=2&size=large');
await page.locator('[data-harness-version="fab-menu-v1"]').waitFor();
await page.evaluate(()=>{
  const root=document.querySelector('[data-testid="subject"]');
  Object.assign(root.style,{position:'relative',insetInlineEnd:'auto',bottom:'auto'});
  const form=document.querySelector('#qa-form');Object.assign(form.style,{paddingTop:'300px',display:'flex',alignItems:'center'});
  const marker=document.createElement('span');marker.dataset.testid='sibling';marker.textContent='Inline sibling';form.append(marker);
  window.guardEvents=[];document.addEventListener('focusin',event=>{
    const target=event.target;queueMicrotask(()=>window.guardEvents.push({target:target.getAttribute('data-base-ui-focus-guard')===null?target.tagName:'focus-guard',activeAfter:document.activeElement?.id||document.activeElement?.getAttribute('data-testid')||document.activeElement?.tagName}));
  });
});
const measure=()=>page.evaluate(()=>{
  const box=el=>{const r=el.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};};
  return{wrapper:box(document.querySelector('[data-testid="subject"]')),toggle:box(document.querySelector('#fab-toggle')),sibling:box(document.querySelector('[data-testid="sibling"]')),expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded'),events:window.qaEvents,guardEvents:window.guardEvents};
});
const before=await measure();
await page.evaluate(()=>window.qaSetOpen(true));await page.waitForTimeout(900);const opened=await measure();
await page.screenshot({path:`${base}inflow-controlled-open.png`});
await page.evaluate(()=>window.qaSetOpen(false));await page.waitForTimeout(900);const closed=await measure();
await page.locator('#fab-toggle').press('ArrowDown');await page.waitForTimeout(850);
await page.keyboard.press('Shift+Tab');await page.waitForTimeout(150);const focus=await measure();
await writeFile(`${base}state-proof.json`,JSON.stringify({before,opened,closed,focus},null,2));
console.log({before,opened,closed,focus});await context.close();await browser.close();
