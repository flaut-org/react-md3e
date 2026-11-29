import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/navigation-bar';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1440,height:1000}});
const sources=[];
try {
  for (const tab of ['overview','specs','guidelines','accessibility']) {
    const url=`https://m3.material.io/components/navigation-bar/${tab}`;
    try {
      const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
      await page.waitForTimeout(5000);
      const text=await page.locator('body').innerText();
      await writeFile(`${dir}/source-local/md3-${tab}.txt`,text);
      const headings=await page.locator('h1,h2,h3').allTextContents();
      sources.push({url,status:response?.status(),title:await page.title(),accessedAt:new Date().toISOString(),characters:text.length,headings});
    } catch(error) {sources.push({url,error:String(error),accessedAt:new Date().toISOString()});}
  }
  const revision='0fb269260ea4c1e7b27b58500699ab07cefdca83';
  for (const path of ['ShortNavigationBar.kt','tokens/NavigationBarHorizontalItemTokens.kt','tokens/NavigationBarVerticalItemTokens.kt']) {
    const url=`https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${path}`;
    try {
      const response=await fetch(url);
      const body=await response.text();
      await writeFile(`${dir}/source-local/${path.replaceAll('/','-')}`,body);
      sources.push({url,revision,status:response.status,characters:body.length,accessedAt:new Date().toISOString()});
    } catch(error) {sources.push({url,error:String(error)});}
  }
} finally {await browser.close();await writeFile(`${dir}/source-access-control.json`,JSON.stringify(sources,null,2));}
console.log(JSON.stringify(sources));
