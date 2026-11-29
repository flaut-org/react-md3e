import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/navigation-rail';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage();
const results = [];
for (const tab of ['specs','guidelines','accessibility']) {
 const url = `https://m3.material.io/components/navigation-rail/${tab}`;
 const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForTimeout(5000);
 const text = await page.locator('body').innerText();
 await writeFile(`${dir}/source-local/official-${tab}.txt`,text);
 results.push({url,status:response.status(),title:await page.title(),accessedAt:new Date().toISOString(),length:text.length,headings:await page.locator('h1,h2,h3').allTextContents()});
 console.log(tab,text.slice(0,18000));
}
const rev='0fb269260ea4c1e7b27b58500699ab07cefdca83';
for(const file of ['NavigationRailCollapsedTokens.kt','NavigationRailExpandedTokens.kt','NavigationRailVerticalItemTokens.kt','NavigationRailHorizontalItemTokens.kt']){
 const url=`https://raw.githubusercontent.com/androidx/androidx/${rev}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${file}`;
 const r=await fetch(url); const t=await r.text(); await writeFile(`${dir}/source-local/${file}`,t);
 results.push({url,status:r.status,revision:rev,accessedAt:new Date().toISOString(),bytes:t.length});
 console.log(file,t.slice(0,10000));
}
await writeFile(`${dir}/source-access-control.json`,JSON.stringify({references:results,figma:'Not accessed; no node provided and full Figma parity not requested',webTextShell:'m3 web.open returns JavaScript shell; actual Chromium content loaded as recorded'},null,2));
await browser.close();
