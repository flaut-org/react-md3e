import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
await fs.mkdir(path.join(dir, 'source-local'), {recursive:true});
const browser = await chromium.launch({headless:true});
const results=[];
try {
  for (const suffix of ['overview','specs','guidelines','accessibility']) {
    const url=`https://m3.material.io/components/segmented-buttons/${suffix}`;
    const page=await browser.newPage({viewport:{width:1440,height:1000}});
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await page.waitForTimeout(4500);
    const text=await page.locator('body').innerText();
    await fs.writeFile(path.join(dir,'source-local',`${suffix}.txt`),text);
    results.push({url,status:response.status(),title:await page.title(),accessedAt:new Date().toISOString(),characters:text.length,revision:'living, no version exposed'});
    console.log(suffix, text.slice(text.indexOf('Overview')+8).slice(0,13000));
    await page.close();
  }
  const revision='009564af4f3f92df06e213711cb5327ceabc4e47';
  for (const file of ['tokens/OutlinedSegmentedButtonTokens.kt','SegmentedButton.kt']) {
    const url=`https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${file}`;
    const response=await fetch(url);
    const body=await response.text();
    await fs.writeFile(path.join(dir,'source-local',path.basename(file)),body);
    results.push({url,status:response.status,revision,accessedAt:new Date().toISOString(),characters:body.length});
    console.log(file,body.slice(0,8000));
  }
} finally {await browser.close();}
await fs.writeFile(path.join(dir,'source-access-control.json'),JSON.stringify(results,null,2));
