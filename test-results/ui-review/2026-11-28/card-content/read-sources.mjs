import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/card-content';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1280,height:900}});
const rows=[];
for (const section of ['specs','guidelines','accessibility']) {
  const url=`https://m3.material.io/components/cards/${section}`;
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForTimeout(5000);
  const body=await page.locator('body').innerText();
  await writeFile(`${dir}/source-local/md3-${section}.txt`,body);
  const headings=await page.locator('h1,h2,h3').allTextContents();
  const row={url,status:response?.status(),accessedAt:new Date().toISOString(),title:await page.title(),bodyLength:body.length,headings,revision:'Unversioned live official web guidance; accessed timestamp recorded',sourceLocalOnly:`${dir}/source-local/md3-${section}.txt`};
  rows.push(row);
  console.log(JSON.stringify(row));
}
await writeFile(`${dir}/source-access-control.json`,JSON.stringify(rows,null,2));
await browser.close();
