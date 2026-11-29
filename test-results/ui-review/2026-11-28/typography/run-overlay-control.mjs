import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const results=[];
for(const [name,engine] of Object.entries({chromium,firefox,webkit})) {
  const browser=await engine.launch({env:{...process.env,...(name==='firefox'?{CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-typography'}:{})}});
  const page=await browser.newPage({viewport:{width:768,height:700}});
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/harness-v4.html?custom=true&scheme=dark');
  await page.waitForSelector('[data-harness-version="typography-v4"]');
  await page.locator('#open-dialog').click();
  await page.locator('#open-popover').click();
  const metrics=await page.locator('#dialog-text,#popover-text').evaluateAll(nodes=>nodes.map(n=>({id:n.id,fontSize:getComputedStyle(n).fontSize,lineHeight:getComputedStyle(n).lineHeight,fontFamily:getComputedStyle(n).fontFamily,color:getComputedStyle(n).color,parentWidth:n.parentElement.getBoundingClientRect().width,textWidth:n.getBoundingClientRect().width,text:n.textContent,rectCount:n.getClientRects().length})));
  await page.locator('#popover-link').click();
  const events=await page.evaluate(()=>window.auditEvents);
  results.push({browser:name,version:browser.version(),metrics,events,status:metrics.every(m=>m.fontSize==='19px'&&m.lineHeight==='29px'&&m.fontFamily==='Arial, sans-serif'&&m.textWidth<=m.parentWidth+.5)&&events.at(-1)==='nested'?'PASS':'FAIL'});
  if(name==='chromium') await page.screenshot({path:new URL('chromium-custom-dark-overlay.png',import.meta.url).pathname,animations:'allow'});
  await browser.close();
}
await writeFile(new URL('overlay-control-results.json',import.meta.url),JSON.stringify(results,null,2));
console.log(JSON.stringify(results));
