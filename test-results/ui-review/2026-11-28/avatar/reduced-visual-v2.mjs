import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const out='test-results/ui-review/2026-11-28/avatar';
const browser=await chromium.launch();
try {
  const context=await browser.newContext({viewport:{width:1000,height:1800},reducedMotion:'reduce'});const page=await context.newPage();
  await page.route('**/qa-avatar-network/**',async(route)=>{const url=route.request().url();await route.fulfill({status:url.includes('/error.svg')?404:200,contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><circle cx="40" cy="40" r="40" fill="#176ab3"/></svg>'})});
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/avatar/harness.html');await page.locator('[data-harness-version="avatar-v1"]').waitFor();
  await page.locator('#choose-success').click();await page.waitForFunction(()=>document.querySelector('#dynamic img')?.naturalWidth>0);await page.locator('.dynamic-row').screenshot({path:`${out}/images/reduced-v2-success.png`,animations:'allow'});
  await page.locator('#choose-error').click();await page.waitForFunction(()=>document.querySelector('#dynamic img')?.hasAttribute('data-error'));await page.locator('.dynamic-row').screenshot({path:`${out}/images/reduced-v2-error.png`,animations:'allow'});
  await writeFile(`${out}/raw/reduced-visual-v2.json`,JSON.stringify({at:new Date().toISOString(),browser:browser.version(),reducedMotion:await page.evaluate(()=>matchMedia('(prefers-reduced-motion:reduce)').matches),events:await page.evaluate(()=>window.avatarEvents)},null,2));
  await context.close();
}finally{await browser.close();}
