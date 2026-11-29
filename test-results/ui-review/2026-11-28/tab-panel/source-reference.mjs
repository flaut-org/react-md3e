import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const out = new URL('./', import.meta.url).pathname;
const browser = await chromium.launch({headless:true});
const context = await browser.newContext({ viewport:{width:1440,height:1000} });
const page = await context.newPage();
const records=[];
for (const section of ['overview','guidelines','accessibility']) {
  const url=`https://m3.material.io/components/tabs/${section}`;
  try {
    const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await page.waitForTimeout(5500);
    const body=await page.locator('body').innerText();
    await writeFile(`${out}source-local/md3-${section}.txt`,body);
    records.push({url,status:response?.status(),accessedAt:new Date().toISOString(),title:await page.title(),bodyCharacters:body.length,sourceSavedLocalOnly:`source-local/md3-${section}.txt`, relevantExcerpt:body.split('\n').filter(x=>/content|panel|focus|screen reader|swip|navigation/i.test(x)).slice(0,12)});
  } catch(error){records.push({url,error:String(error),accessedAt:new Date().toISOString()});}
}
await writeFile(`${out}source-access-control.json`,JSON.stringify({records},null,2));
await browser.close();
