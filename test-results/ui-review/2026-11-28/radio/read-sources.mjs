import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const root='test-results/ui-review/2026-11-28/radio/';
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const rows=[];
for(const section of ['overview','specs','guidelines','accessibility']) {
 const url=`https://m3.material.io/components/radio-button/${section}`;
 const response=await page.goto(url,{waitUntil:'networkidle'});
 await page.waitForTimeout(3500);
 const title=await page.title();
 const body=await page.locator('body').innerText();
 rows.push({section,url,status:response?.status(),title,accessedAt:new Date().toISOString(),body});
 await page.screenshot({path:root+`sources/md3-${section}.png`,fullPage:true});
}
await writeFile(root+'sources/md3-access.json',JSON.stringify(rows,null,2));
console.log(rows.map(({body,...r})=>({...r,bodyLength:body.length,excerpt:body.slice(-8500)})));
await browser.close();
