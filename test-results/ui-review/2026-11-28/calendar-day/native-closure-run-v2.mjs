import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium,firefox,webkit} from '@playwright/test';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');
const output={scope:'CalendarDay native hidden within documented Calendar owner; unsupported element replacement rejected without casts',criteria:'source-native-closure-plan.md',startedAt:new Date().toISOString(),invariantIds:['CD-N1','CD-N2','CD-I1','CD-S1'],engines:[],replacement:{status:'NOT APPLICABLE',reason:'CalendarDay public types expose no render/component/as. Custom day slots must forward supplied props to an actual button, so a function-div slot violates the documented composition contract.'}};
const inspect=async locator=>locator.evaluate(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),c=e.parentElement.getBoundingClientRect();const hit=document.elementFromPoint(c.x+c.width/2,c.y+c.height/2);return{outerHTML:e.outerHTML,hidden:e.hidden,display:s.display,visibility:s.visibility,rect:r.toJSON(),clientRects:e.getClientRects().length,cell:c.toJSON(),hit:hit===e||e.contains(hit),active:document.activeElement===e};});
for(const[name,type]of[['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
 const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-calendar-day'}}:{})});
 const context=await browser.newContext({viewport:{width:1280,height:800},locale:'en-US',timezoneId:'UTC'});const page=await context.newPage();const console=[];page.on('pageerror',e=>console.push(e.message));
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/calendar-day/native-closure-v2.html');await page.locator('[data-harness-version="calendar-day-native-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
 const library=page.locator('[data-native-id="library-2024-02-20"]'),bare=page.locator('[data-native-id="bare-2024-02-20"]'),shown=page.locator('[data-native-id="shown-2024-02-20"]');
 const result={engine:name,version:browser.version(),versionMarker:await page.locator('[data-harness-version]').getAttribute('data-harness-version'),before:{library:await inspect(library),bare:await inspect(bare),shown:await inspect(shown),externalHidden:await inspect(page.locator('#native-external-hidden'))},console};
 const cell=result.before.library.cell;await page.mouse.click(cell.x+cell.width/2,cell.y+cell.height/2);result.afterPointer={library:await inspect(library),events:await page.evaluate(()=>window.__nativeClosureEvents)};
 await page.locator('#keyboard-origin').focus();await bare.evaluate(e=>e.focus());result.bareProgrammaticFocus=await page.evaluate(()=>document.activeElement.id||document.activeElement.getAttribute('data-native-id'));
 await library.evaluate(e=>e.focus());result.libraryProgrammaticFocus=await page.evaluate(()=>document.activeElement.id||document.activeElement.getAttribute('data-native-id'));await page.keyboard.press('Enter');await page.keyboard.press('Space');
 await shown.click();await page.waitForTimeout(200);result.afterKeyboard={library:await inspect(library),events:await page.evaluate(()=>window.__nativeClosureEvents)};
 result.status=result.before.library.hidden&&result.before.library.clientRects===0&&result.before.library.rect.width<=0.5&&result.before.library.rect.height<=0.5?'PASS':'FAIL';
 const image=`${name}-native-hidden-owner-v2.png`;await page.screenshot({path:path.join(root,image),fullPage:true,animations:'allow'});result.evidence=[image];output.engines.push(result);
 await context.close();await browser.close();await fs.writeFile(path.join(root,'native-contract-raw-v2.json'),JSON.stringify(output,null,2));
}
output.finishedAt=new Date().toISOString();await fs.writeFile(path.join(root,'native-contract-raw-v2.json'),JSON.stringify(output,null,2));console.log(output.engines.map(x=>({engine:x.engine,status:x.status,library:x.before.library.display,bare:x.before.bare.display,events:x.afterKeyboard.events})));
