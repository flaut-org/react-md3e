import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('test-results/ui-review/2026-11-28/divider');await mkdir(path.join(root,'images/sources'),{recursive:true});
const b=await chromium.launch({headless:true});const p=await b.newPage({viewport:{width:1440,height:1100}});const logs:any[]=[];
for(const section of ['specs','guidelines']){const url=`https://m3.material.io/components/divider/${section}`;try{const response=await p.goto(url,{waitUntil:'networkidle',timeout:45000});await p.waitForTimeout(750);const text=await p.locator('body').innerText();await writeFile(path.join(root,`raw/official-material-${section}.txt`),text);await p.screenshot({path:path.join(root,`images/sources/material-divider-${section}.png`),fullPage:true});logs.push({url,status:response?.status(),title:await p.title(),characters:text.length,accessedAt:new Date().toISOString()});}catch(e){logs.push({url,error:String(e)});}}
await writeFile(path.join(root,'raw/official-material-access.json'),JSON.stringify(logs,null,2));await b.close();process.stdout.write(JSON.stringify(logs));
