import {chromium} from '@playwright/test';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const root='test-results/ui-review/2026-11-28/tooltip';
const local=path.join(root,'source-access-local');
await mkdir(local,{recursive:true});
const startedAt=new Date().toISOString();
const initialHash=createHash('sha256').update(await readFile(path.join(root,'initial-inventory.md'))).digest('hex');
const control={component:'Tooltip',purpose:'Bounded official-source-access correction only; no library UI rerun unless newly accessible guidance changes a criterion.',startedAt,worktreeHead:'7d51532e4ab8785c9ccca063079a47de7272f435',initialInventorySha256Before:initialHash,exposure:'Original Tooltip results are already known. This is post-observation reference consultation, not blind discovery.',browser:null,sources:[],findingDelta:null,localOnlyDoNotPublish:[]};
await writeFile(path.join(root,'source-access-control.json'),JSON.stringify(control,null,2));
const browser=await chromium.launch({headless:true});control.browser={name:'Chromium',version:browser.version()};
const context=await browser.newContext({viewport:{width:1440,height:1080}});
for(const pageName of ['specs','guidelines','accessibility']){
 const page=await context.newPage();const url='https://m3.material.io/components/tooltips/'+pageName;const row={kind:'official rendered MD3 article',requestedUrl:url,requestedAt:new Date().toISOString(),revision:null,revisionMeaning:'Site does not expose a versioned revision; null means unknown.',articleReady:false};control.sources.push(row);
 try{
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});row.finalUrl=page.url();row.httpStatus=response?.status()??null;row.responseAt=new Date().toISOString();
  await page.waitForFunction(()=>{const article=document.querySelector('article')||document.querySelector('main')||document.querySelector('[role="main"]');const text=(article||document.body).innerText;return text.length>1500&&/tooltips/i.test(text)&&/plain/i.test(text)&&/rich/i.test(text);},{},{timeout:45000});
  let previous='',stable=0;for(let attempt=0;attempt<12&&stable<3;attempt++){const text=await page.locator('body').innerText();stable=text===previous?stable+1:0;previous=text;await page.waitForTimeout(300);}
  const data=await page.evaluate(()=>{const candidates=[...document.querySelectorAll('article, main, [role="main"]')].map((el)=>({tag:el.tagName,role:el.getAttribute('role'),length:el.innerText.length,text:el.innerText}));return{title:document.title,bodyText:document.body.innerText,candidates,headings:[...document.querySelectorAll('h1,h2,h3,h4,[role="heading"]')].map(el=>el.textContent?.trim()).filter(Boolean),images:[...document.images].map(i=>({src:i.currentSrc||i.src,alt:i.alt,width:i.naturalWidth,height:i.naturalHeight})),links:[...document.querySelectorAll('a[href]')].map(a=>({text:a.textContent?.trim(),url:a.href})).filter(a=>a.text)}});
  row.articleReady=true;row.articleReadyAt=new Date().toISOString();row.title=data.title;row.bodyCharacterCount=data.bodyText.length;row.articleCandidates=data.candidates.map(({text,...meta})=>meta);row.headings=data.headings;row.facts=[];
  const textPath=path.join(local,pageName+'-rendered-whole.txt');const dataPath=path.join(local,pageName+'-reference-data-whole.json');const imagePath=path.join(local,pageName+'-reference-page.png');await writeFile(textPath,data.bodyText);await writeFile(dataPath,JSON.stringify(data,null,2));await page.screenshot({path:imagePath,fullPage:true,animations:'allow'});row.localOnlyDoNotPublish=[textPath,dataPath,imagePath];control.localOnlyDoNotPublish.push(...row.localOnlyDoNotPublish);
  console.log(JSON.stringify({page:pageName,url:row.finalUrl,status:row.httpStatus,ready:row.articleReady,title:row.title,length:row.bodyCharacterCount,articleCandidates:row.articleCandidates,headings:row.headings}));
 }catch(e){row.error=String(e);row.finishedAt=new Date().toISOString();console.log(JSON.stringify(row));}
 await writeFile(path.join(root,'source-access-control.json'),JSON.stringify(control,null,2));await page.close();
}
const revision='009564af4f3f92df06e213711cb5327ceabc4e47';
for(const filename of ['tokens/PlainTooltipTokens.kt','tokens/RichTooltipTokens.kt','Tooltip.kt']){
 const url='https://raw.githubusercontent.com/androidx/androidx/'+revision+'/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/'+filename;const row={kind:'pinned AndroidX direct HTTPS',requestedUrl:url,requestedAt:new Date().toISOString(),revision};control.sources.push(row);
 try{const response=await context.request.get(url,{timeout:45000});row.finalUrl=response.url();row.httpStatus=response.status();row.responseAt=new Date().toISOString();const body=await response.text();row.characterCount=body.length;row.sha256=createHash('sha256').update(body).digest('hex');const file=path.join(local,path.basename(filename));await writeFile(file,body);row.localOnlyDoNotPublish=[file];control.localOnlyDoNotPublish.push(file);row.facts=[];console.log(JSON.stringify({file:filename,status:row.httpStatus,length:body.length,revision}));}catch(e){row.error=String(e);console.log(JSON.stringify(row));}
 await writeFile(path.join(root,'source-access-control.json'),JSON.stringify(control,null,2));
}
await context.close();await browser.close();control.consultationFinishedAt=new Date().toISOString();control.initialInventorySha256After=createHash('sha256').update(await readFile(path.join(root,'initial-inventory.md'))).digest('hex');await writeFile(path.join(root,'source-access-control.json'),JSON.stringify(control,null,2));
