import { chromium,firefox,webkit } from '@playwright/test';
import { mkdir,writeFile } from 'node:fs/promises';
import { dirname,join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base=dirname(fileURLToPath(import.meta.url));const out=join(base,'evidence');const results:any={time:new Date().toISOString(),runs:[]};
for(const[name,type]of Object.entries({chromium,firefox,webkit})){
  if(name==='firefox')await mkdir('/private/tmp/react-md3e-qa-firefox-surface',{recursive:true});
  const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-surface'}}:{})});
  const page=await browser.newPage({viewport:{width:1000,height:1000},deviceScaleFactor:1});const consoleLog:any[]=[];
  page.on('pageerror',e=>consoleLog.push(e.message));page.on('console',m=>{if(m.type()==='error')consoleLog.push(m.text());});
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/surface/native-repro.html');await page.locator('[data-harness-version="surface-native-v1"]').waitFor();
  const result:any={browser:name,version:browser.version(),console:consoleLog};results.runs.push(result);
  result.hidden=await page.evaluate(()=>['minimal-hidden-surface','minimal-hidden-div'].map(id=>{const n=document.getElementById(id)!;const r=n.getBoundingClientRect();return{id,attr:n.hasAttribute('hidden'),display:getComputedStyle(n).display,clientRects:n.getClientRects().length,width:r.width,height:r.height};}));
  await page.locator('#minimal-hidden-action').focus();await page.keyboard.press('Enter');result.hiddenFocus=await page.locator('#minimal-hidden-action').evaluate(n=>document.activeElement===n);
  await page.screenshot({path:join(out,`${name}-minimal-hidden.png`)});
  result.hiddenSnapshot=await page.locator('[data-harness-version]').ariaSnapshot();
  await page.locator('#toggle-hidden').click();result.hiddenFalse=await page.locator('#minimal-hidden-div').evaluate(n=>({attr:n.hasAttribute('hidden'),display:getComputedStyle(n).display,clientRects:n.getClientRects().length}));await page.locator('#toggle-hidden').click();
  result.cornerProbes=[];
  for(const id of ['minimal-clip-surface','minimal-clip-native']){
    const bounds=await page.locator('#'+id).boundingBox();const point={x:bounds!.x+2,y:bounds!.y+2};
    const hit=await page.evaluate(p=>document.elementFromPoint(p.x,p.y)?.id,point);await page.mouse.click(point.x,point.y);
    result.cornerProbes.push({id,point,hit,background:await page.locator('#'+id).evaluate(n=>({radius:getComputedStyle(n).borderRadius,overflow:getComputedStyle(n).overflow})),events:await page.evaluate(()=>(window as any).nativeEvents)});
  }
  await page.locator('#keyboard-before').focus();result.tab=[];for(let i=0;i<8;i++){await page.keyboard.press('Tab');result.tab.push(await page.evaluate(()=>document.activeElement?.id));}
  await page.locator('#keyboard-before').focus();result.altTab=[];for(let i=0;i<8;i++){await page.keyboard.press('Alt+Tab');result.altTab.push(await page.evaluate(()=>document.activeElement?.id));}
  result.explicitKeyboard=[];
  for(const id of ['plain-button','surface-button']){await page.locator('#'+id).focus();await page.keyboard.press('Enter');await page.keyboard.press('Space');result.explicitKeyboard.push({id,focus:await page.evaluate(()=>document.activeElement?.id),events:await page.evaluate(()=>(window as any).nativeEvents)});}
  if(name==='chromium'){
    await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/surface/harness.html');await page.locator('[data-harness-version="surface-v1"]').waitFor();
    await page.locator('#scroll-action').focus();await page.keyboard.press('Tab');result.clipKeyboardFocus=await page.evaluate(()=>({id:document.activeElement?.id,focusVisible:document.activeElement?.matches(':focus-visible')}));
    await page.locator('#clip-pair').screenshot({path:join(out,'chromium-keyboard-focus-ring.png')});
    await page.locator('#popover-trigger').click();await page.locator('#popup-action').waitFor();await page.locator('#popup-action').click();await page.keyboard.press('Escape');
    try{await page.locator('#popup-action').waitFor({state:'hidden',timeout:3000});result.popupClosed=true;}catch{result.popupClosed=false;}
    result.popupFocusSettled=await page.evaluate(()=>document.activeElement?.id);
    await page.screenshot({path:join(out,'chromium-popup-after-escape.png')});
    // Surface in an explicitly clipping/transformed consumer parent: native behavior is expected.
    await page.locator('#passive').evaluate(n=>{const parent=n.parentElement!;parent.style.overflow='hidden';parent.style.maxWidth='240px';parent.style.transform='translateX(0)';});
    await page.locator('#popover-trigger').click();await page.locator('#popup-action').waitFor();result.constrainedPopup={hit:await page.locator('#popup-action').evaluate(n=>{const r=n.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===n;}),rect:await page.locator('#nested-popup-surface').boundingBox()};await page.locator('#popup-action').click();await page.keyboard.press('Escape');
    await page.locator('#popup-action').waitFor({state:'hidden'});
  }
  await browser.close();
}
await writeFile(join(out,'investigation-results.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
