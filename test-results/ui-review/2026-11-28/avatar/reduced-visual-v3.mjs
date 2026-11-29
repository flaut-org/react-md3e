import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const out='test-results/ui-review/2026-11-28/avatar';
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:1000,height:1800},reducedMotion:'reduce'});
 await page.route('**/qa-avatar-network/**',async(route)=>{const fail=route.request().url().includes('/error.svg');await route.fulfill({status:fail?404:200,contentType:fail?'text/plain':'image/svg+xml',body:fail?'Missing image':'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><circle cx="40" cy="40" r="40" fill="#176ab3"/></svg>'})});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/avatar/harness.html');await page.locator('[data-harness-version="avatar-v1"]').waitFor();
 await page.locator('#choose-success').click();await page.waitForFunction(()=>document.querySelector('#dynamic img')?.naturalWidth>0,{},{timeout:3000});
 await page.locator('.dynamic-row').screenshot({path:`${out}/images/reduced-v3-success.png`,animations:'allow'});
 await page.locator('#choose-error').click();await page.waitForFunction(()=>document.querySelector('#dynamic img')?.hasAttribute('data-error'),{},{timeout:3000});
 await page.locator('.dynamic-row').screenshot({path:`${out}/images/reduced-v3-error.png`,animations:'allow'});
 await writeFile(`${out}/raw/reduced-visual-v3.json`,JSON.stringify({at:new Date().toISOString(),browser:browser.version(),reducedMotion:await page.evaluate(()=>matchMedia('(prefers-reduced-motion:reduce)').matches),events:await page.evaluate(()=>window.avatarEvents),error:await page.locator('#dynamic img').evaluate(n=>({naturalWidth:n.naturalWidth,visibility:getComputedStyle(n).visibility,dataError:n.hasAttribute('data-error')}))},null,2));
}finally{await browser.close()}
