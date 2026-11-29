import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const out='test-results/ui-review/2026-11-28/side-sheet';
const b=await chromium.launch();const p=await b.newPage();const records=[];
for (const url of ['https://m3.material.io/components/side-sheets/specs','https://m3.material.io/components/side-sheets/guidelines','https://m3.material.io/components/side-sheets/accessibility']) {
 try {const r=await p.goto(url,{waitUntil:'domcontentloaded',timeout:40000}); await p.waitForTimeout(5000);const body=await p.locator('body').innerText();await writeFile(`${out}/source-local/${url.split('/').at(-1)}.txt`,body);records.push({url,status:r?.status(),title:await p.title(),accessedAt:new Date().toISOString(),characters:body.length,links:await p.locator('a').evaluateAll(els=>els.map(a=>({text:a.textContent,url:a.href})).filter(a=>/side|sheet|spec|guideline/i.test(a.text)))});console.log(url+'\n'+body.slice(-20000));}catch(e){records.push({url,error:e.message});}
}
await writeFile(`${out}/source-access-control.json`,JSON.stringify({records,wholesaleTextLocalOnly:true},null,2));await b.close();
