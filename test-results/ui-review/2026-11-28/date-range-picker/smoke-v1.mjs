import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/date-range-picker';
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000}});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
const firstUiCheckAt=new Date().toISOString();
await fs.writeFile(`${dir}/execution-start.json`,JSON.stringify({firstUiCheckAt,browser:browser.version(),inventory:'initial-inventory.md'},null,2));
try{
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-daterangepicker--modal&viewMode=story',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Choose date range'}).click();
  await page.waitForTimeout(800);
  await page.screenshot({path:`${dir}/storybook-modal.png`});
  await fs.writeFile(`${dir}/storybook-smoke.json`,JSON.stringify({body:await page.locator('body').innerText(),dialogs:await page.getByRole('dialog').count(),errors},null,2));
}catch(e){await fs.writeFile(`${dir}/storybook-attempt-error.json`,JSON.stringify({error:String(e),body:await page.locator('body').innerText(),errors},null,2));}
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-range-picker/harness.html?variant=modal',{waitUntil:'networkidle'});
await page.waitForTimeout(500);
await fs.writeFile(`${dir}/harness-initial.json`,JSON.stringify({body:await page.locator('body').innerText(),buttons:await page.getByRole('button').evaluateAll(els=>els.map(el=>({text:el.textContent,label:el.getAttribute('aria-label')}))),marker:await page.locator('[data-harness-version]').getAttribute('data-harness-version'),overlay:await page.locator('vite-error-overlay').count(),errors},null,2));
await page.getByRole('button',{name:'Choose date range'}).click();
await page.waitForTimeout(800);
await page.screenshot({path:`${dir}/harness-modal.png`});
await fs.writeFile(`${dir}/harness-modal.json`,JSON.stringify({body:await page.locator('body').innerText(),buttons:await page.getByRole('button').evaluateAll(els=>els.map(el=>({text:el.textContent,label:el.getAttribute('aria-label')}))),errors},null,2));
await browser.close();
