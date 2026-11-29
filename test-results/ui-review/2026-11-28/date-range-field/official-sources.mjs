import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/date-range-field';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1365,height:1000}});
const urls = [
'https://m3.material.io/components/date-pickers/guidelines',
'https://m3.material.io/components/date-pickers/specs',
'https://m3.material.io/components/date-pickers/accessibility',
'https://developer.android.com/develop/ui/compose/components/datepickers'
];
const meta=[];
try {
for (let i=0;i<urls.length;i++) {
const response=await page.goto(urls[i],{waitUntil:'domcontentloaded',timeout:45000});
await page.waitForTimeout(3500);
const body=await page.locator('body').innerText();
await writeFile(`${dir}/source-local/official-${i}.txt`,body);
meta.push({url:urls[i],actualUrl:page.url(),status:response?.status(),title:await page.title(),accessedAt:new Date().toISOString(),bodyLength:body.length});
console.log(JSON.stringify({url:urls[i],body:body.slice(0,15000)}));
}
await writeFile(`${dir}/source-access-control.json`,JSON.stringify(meta,null,2));
} finally {await browser.close();}
