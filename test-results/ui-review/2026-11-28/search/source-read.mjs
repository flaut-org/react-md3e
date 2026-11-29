import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
const root = 'test-results/ui-review/2026-11-28/search';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const records=[];
for (const part of ['specs','guidelines','accessibility']) {
 const url=`https://m3.material.io/components/search/${part}`;
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForTimeout(6000);
 const content=await page.locator('body').innerText();
 await fs.writeFile(`${root}/source-local/md3-${part}.txt`,content);
 records.push({url,status:response.status(),title:await page.title(),accessedAt:new Date().toISOString(),bodyCharacters:content.length,revision:'unversioned live website',method:'real Chromium JavaScript-rendered page'});
 console.log(part,content.slice(-22000));
}
const url='https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SearchBar.kt';
const response=await fetch(url);
const body=await response.text();
await fs.writeFile(`${root}/source-local/SearchBar.kt`,body);
records.push({url,status:response.status,accessedAt:new Date().toISOString(),revision:'89d9aa6a5b9fc6e4847002be42f3c6891b091c9e',bodyCharacters:body.length,method:'direct HTTPS'});
await fs.writeFile(`${root}/source-access-control.json`,JSON.stringify(records,null,2));
await browser.close();
