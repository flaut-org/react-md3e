import { chromium } from 'playwright-core';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/tab');
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1});
const log=[];
page.on('console',m=>log.push({type:m.type(),text:m.text()}));page.on('pageerror',e=>log.push({type:'pageerror',text:e.message}));
try{
 const index=await (await fetch('http://127.0.0.1:6106/index.json')).json();
 await writeFile(path.join(dir,'storybook-entries.json'),JSON.stringify(Object.values(index.entries).filter(e=>e.title==='Components/Tabs'),null,2));
 const firstUiCheckAt=new Date().toISOString();
 await writeFile(path.join(dir,'first-ui-check.json'),JSON.stringify({firstUiCheckAt,url:'http://127.0.0.1:6106/iframe.html?id=components-tabs--primary'},null,2));
 await page.goto('http://127.0.0.1:6106/iframe.html?id=components-tabs--primary',{waitUntil:'domcontentloaded'});
 await page.getByRole('tab',{name:'Flights'}).waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(400);
 await page.screenshot({path:path.join(dir,'storybook-primary.png'),animations:'allow'});
 const storyboard=await page.locator('body').innerText();
 await page.getByRole('tab',{name:'Hotels'}).click();
 await page.waitForTimeout(500);
 await page.screenshot({path:path.join(dir,'storybook-primary-hotels.png'),animations:'allow'});
 const storyTabs=await page.getByRole('tab').evaluateAll(ns=>ns.map(n=>({tag:n.tagName,id:n.id,text:n.textContent,selected:n.getAttribute('aria-selected'),disabled:n.getAttribute('aria-disabled'),controls:n.getAttribute('aria-controls'),rect:n.getBoundingClientRect().toJSON()})));
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab/harness.html?scene=basic',{waitUntil:'domcontentloaded'});
 await page.locator('[data-harness-version="tab-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);
 const harness=await page.evaluate(()=>({version:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),body:document.body.innerText,refs:window.qa?.refs,tabs:[...document.querySelectorAll('[role=tab]')].map(n=>({id:n.id,controls:n.getAttribute('aria-controls'),selected:n.getAttribute('aria-selected'),rect:n.getBoundingClientRect().toJSON()})),panels:[...document.querySelectorAll('[role=tabpanel]')].map(n=>({id:n.id,labelledby:n.getAttribute('aria-labelledby')}))}));
 await page.screenshot({path:path.join(dir,'harness-basic-initial.png'),animations:'allow'});
 await writeFile(path.join(dir,'first-probe.json'),JSON.stringify({firstUiCheckAt,browser:browser.version(),storyboard,storyTabs,harness,log},null,2));
 console.log(JSON.stringify({firstUiCheckAt,browser:browser.version(),harness,log},null,2));
}finally{await browser.close();}
