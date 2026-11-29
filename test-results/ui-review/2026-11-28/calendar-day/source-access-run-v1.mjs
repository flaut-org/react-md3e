import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});
const output={scope:'Rendered official Material DatePicker source access for CalendarDay audit; original shell-only conclusion is not treated as source unavailability',startedAt:new Date().toISOString(),browser:browser.version(),pages:[]};
for(const part of ['specs','guidelines','accessibility']){
 const url=`https://m3.material.io/components/date-pickers/${part}`;const row={requestedURL:url,part,accessDate:new Date().toISOString()};
 try{
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});row.httpStatus=response?.status();
  try{await page.waitForFunction(()=>{const b=document.body?.innerText||'';return b.length>2000&&/date picker/i.test(b)&&!/This website requires JavaScript\.$/.test(b.trim());},{timeout:15000});row.articleReady=true;}catch(e){row.articleReady=false;row.readinessError=String(e);}
  await page.waitForTimeout(1200);row.finalURL=page.url();row.title=await page.title();
  const content=await page.evaluate(()=>({text:document.body.innerText,articleCount:document.querySelectorAll('article').length,mainTextLength:document.querySelector('main')?.innerText.length??0,headings:[...document.querySelectorAll('h1,h2,h3')].map(x=>x.textContent?.trim()).filter(Boolean),datePickerLinks:[...document.querySelectorAll('a[href]')].map(a=>({text:a.textContent?.trim(),href:a.href})).filter(x=>/date-pickers\/(specs|guidelines|accessibility)/.test(x.href))}));
  row.textLength=content.text.length;row.articleCount=content.articleCount;row.mainTextLength=content.mainTextLength;row.headings=content.headings;row.datePickerLinks=content.datePickerLinks;
  await fs.writeFile(path.join(root,`official-date-picker-${part}.article.local.txt`),content.text);
  row.localReadOnlyPayload=`official-date-picker-${part}.article.local.txt`;console.log(JSON.stringify({...row,headings:row.headings.slice(0,25)}));
 }catch(e){row.error=String(e);row.finalURL=page.url();console.log(JSON.stringify(row));}
 output.pages.push(row);await fs.writeFile(path.join(root,'source-access-raw.local.json'),JSON.stringify(output,null,2));
}
await browser.close();output.finishedAt=new Date().toISOString();await fs.writeFile(path.join(root,'source-access-raw.local.json'),JSON.stringify(output,null,2));
