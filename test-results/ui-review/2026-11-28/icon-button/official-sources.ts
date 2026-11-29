import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from '@playwright/test';
const out=path.resolve('test-results/ui-review/2026-11-28/icon-button');
const names=['XSmallIconButtonTokens','MediumIconButtonTokens','LargeIconButtonTokens','XLargeIconButtonTokens','StandardIconButtonTokens','FilledIconButtonTokens','FilledTonalIconButtonTokens','OutlinedIconButtonTokens'];
const fetched=await Promise.all(names.map(async name=>{const url=`https://raw.githubusercontent.com/androidx/androidx/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/${name}.kt`;try{const r=await fetch(url);const text=await r.text();await fs.writeFile(path.join(out,`${name}.kt`),text);return{name,url,status:r.status};}catch(e){return{name,url,error:String(e)};}}));
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:1000}});let material:any;
try{const r=await page.goto('https://m3.material.io/components/icon-buttons/specs',{timeout:20000,waitUntil:'domcontentloaded'});await page.waitForTimeout(3000);const text=await page.locator('body').innerText();await fs.writeFile(path.join(out,'official-md3-browser.txt'),text);await page.screenshot({path:path.join(out,'official-md3-browser.png'),animations:'allow'});material={status:r?.status(),length:text.length,url:page.url()};}catch(e){material={error:String(e)};}
await browser.close();await fs.writeFile(path.join(out,'official-access.json'),JSON.stringify({date:new Date().toISOString(),fetched,material},null,2));console.log(JSON.stringify({fetched,material}));
