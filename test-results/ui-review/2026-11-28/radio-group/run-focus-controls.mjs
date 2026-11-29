import {chromium,firefox,webkit} from '@playwright/test';
import{mkdir,writeFile}from'node:fs/promises';
const root=new URL('./',import.meta.url).pathname;
const out={at:new Date().toISOString(),results:[]};
const nativeHTML='<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><body><button id="before-button">Before button</button><span id="custom" tabindex="0">Generic focusable span</span><button id="after-button">After button</button><input id="before-text" aria-label="Before native radios"><label><input type="radio" name="native" value="a" id="native-a" checked>Native A</label><label><input type="radio" name="native" value="b" id="native-b">Native B</label><input id="after-text" aria-label="After native radios"></body></html>';
const active=p=>p.evaluate(()=>document.activeElement.getAttribute('data-radio-id')||document.activeElement.id||document.activeElement.tagName);
for(const[name,engine]of Object.entries({chromium,firefox,webkit})){
 const options={headless:true};if(name==='firefox'){await mkdir('/private/tmp/react-md3e-qa-firefox-radio-group',{recursive:true});options.env={...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-radio-group'};}
 const browser=await engine.launch(options);const c=await browser.newContext({viewport:{width:1000,height:900}});
 const n=await c.newPage();await n.setContent(nativeHTML);await n.locator('#custom').focus();const generic=[await active(n)];for(let i=0;i<4;i++){await n.keyboard.press('Tab');generic.push(await active(n));}
 await n.locator('#native-b').check();const native=[await active(n)];await n.keyboard.press('Tab');native.push(await active(n));await n.keyboard.press('Shift+Tab');native.push(await active(n));
 const p=await c.newPage();await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/radio-group/focus-harness.html?case=controlled',{waitUntil:'networkidle'});await p.locator('[data-harness-version="radio-group-v4"]').waitFor();await p.locator('[data-radio-id="main-b"]').click();const pointer=[await active(p)];await p.keyboard.press('Tab');pointer.push(await active(p));await p.keyboard.press('Shift+Tab');pointer.push(await active(p));await p.keyboard.press('Shift+Tab');pointer.push(await active(p));
 const k=await c.newPage();await k.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/radio-group/focus-harness.html?case=keyboard',{waitUntil:'networkidle'});await k.locator('#before').click();const keyboard=[await active(k)];for(const key of ['Tab','ArrowDown','ArrowDown','Tab','Shift+Tab']){await k.keyboard.press(key);keyboard.push(await active(k));}
 const result={engine:name,version:browser.version(),generic,native,pointer,keyboard,checked:await k.locator('#main-group [aria-checked="true"]').getAttribute('data-radio-id')};out.results.push(result);console.log(JSON.stringify(result));await k.screenshot({path:`${root}${name}-focus-control.png`,fullPage:true});await c.close();await browser.close();
}
await writeFile(`${root}focus-controls.json`,JSON.stringify(out,null,2));
