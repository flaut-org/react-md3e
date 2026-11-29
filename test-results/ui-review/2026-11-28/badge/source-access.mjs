import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/badge';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage();
const sources = [];
for (const section of ['overview','specs','guidelines','accessibility']) {
 const url = `https://m3.material.io/components/badges/${section}`;
 const resp = await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
 await page.waitForFunction(()=>document.body.innerText.includes('Badge') && document.body.innerText.length>1800,{timeout:20000}).catch(()=>{});
 await page.waitForTimeout(1200);
 const body = await page.locator('body').innerText();
 const out = {url,status:resp.status(),title:await page.title(),accessedAt:new Date().toISOString(),body};
 sources.push(out);
 console.log(section, resp.status(),body.length);
}
await writeFile(`${dir}/official-source-local.json`,JSON.stringify(sources,null,2));
await browser.close();
