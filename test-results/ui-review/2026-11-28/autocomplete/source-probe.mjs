import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
const dir='test-results/ui-review/2026-11-28/autocomplete';
const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1365,height:1000}});
const urls=['https://m3.material.io/components/menus/guidelines','https://m3.material.io/components/menus/specs','https://m3.material.io/components/text-fields/specs','https://m3.material.io/components/text-fields/guidelines'];
const records=[];
for(let i=0;i<urls.length;i++){
 const url=urls[i];
 try {
 const response=await p.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
 await p.waitForTimeout(4500);
 const body=await p.locator('body').innerText();
 await fs.writeFile(`${dir}/source-local/md3-${i}.txt`,body);
 const headings=await p.locator('h1,h2,h3').allTextContents();
 records.push({url,status:response.status(),title:await p.title(),at:new Date().toISOString(),chars:body.length,headings});
 console.log(JSON.stringify({...records.at(-1),excerpt:body.slice(0,1900)}));
 }catch(e){records.push({url,error:String(e),at:new Date().toISOString()});console.log(JSON.stringify(records.at(-1)));}
}
await fs.writeFile(`${dir}/raw/source-access.json`,JSON.stringify(records,null,2));
await b.close();
