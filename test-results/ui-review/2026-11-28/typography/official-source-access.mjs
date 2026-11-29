import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';

const root=path.dirname(fileURLToPath(import.meta.url));
const local=path.join(root,'official-source-local');
await mkdir(local,{recursive:true});
const urls=[
  ['type-scale','https://m3.material.io/styles/typography/type-scale-tokens'],
  ['applying-type','https://m3.material.io/styles/typography/applying-type'],
  ['overview','https://m3.material.io/styles/typography/overview'],
];
const start=new Date().toISOString();
const original=JSON.parse(await readFile(path.join(root,'summary.json'),'utf8'));
await writeFile(path.join(root,'source-access-preflight.json'),JSON.stringify({savedAt:start,scope:'Official-source access closure only; no new library-component UI observation or broad rerun.',originalDiscoverySavedAt:original.discoverySavedAt,originalFirstComponentUiAt:original.firstUiCheckAt,priorExposure:'Initial audit used web extractor which returned JavaScript shell; parent later disclosed real Chromium homepage loads. Exact Typography articles have not been read in a browser by this reviewer before this control.',plannedExactUrls:urls.map(x=>x[1]),originalInventoryPreserved:true,plannedCriteriaChange:'No criteria change unless accessible exact article adds a justified relevant requirement.'},null,2));
const browser=await chromium.launch({headless:true});
const output={startedAt:start,browser:{name:'Chromium',version:browser.version(),platform:process.platform,arch:process.arch},pages:[]};
for(const [slug,url] of urls) {
  const page=await browser.newPage({viewport:{width:1365,height:1000},locale:'en-US'});
  const failedRequests=[],logs=[];
  page.on('requestfailed',r=>failedRequests.push({url:r.url(),error:r.failure()?.errorText}));
  page.on('pageerror',e=>logs.push(e.message));
  const entry={slug,exactURL:url,navigationStartedAt:new Date().toISOString(),access:'UNVERIFIED',httpStatus:null,finalURL:null,articleReadyAt:null};
  try {
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
    entry.httpStatus=response?.status()??null;
    await page.waitForFunction(()=>{
      const txt=document.body.innerText;
      return txt.length>1800&&document.title.toLowerCase().includes('typography');
    },null,{timeout:20000});
    await page.evaluate(()=>document.fonts.ready);
    const metadata=await page.evaluate(()=>({title:document.title,bodyLength:document.body.innerText.length,mainCount:document.querySelectorAll('main').length,articleCount:document.querySelectorAll('article').length,headings:[...document.querySelectorAll('h1,h2,h3,h4')].map(n=>({tag:n.tagName,text:n.innerText})),links:[...document.querySelectorAll('a[href]')].filter(n=>/typograph|type.scale|applying.type/i.test(n.getAttribute('href')+' '+n.innerText)).map(n=>({text:n.innerText,url:n.href})),articleText:[...document.querySelectorAll('main,article')].map(n=>n.innerText)}));
    entry.articleReadyAt=new Date().toISOString();
    entry.finalURL=page.url();
    entry.access='RENDERED_REFERENCE_PENDING_REVIEW';
    entry.metadata=metadata;
    await writeFile(path.join(local,`${slug}-body.txt`),await page.locator('body').innerText());
    await page.screenshot({path:path.join(local,`${slug}-reference.png`),fullPage:true,animations:'disabled'});
    entry.localOnlyDoNotPublish=[`test-results/ui-review/2026-11-28/typography/official-source-local/${slug}-body.txt`,`test-results/ui-review/2026-11-28/typography/official-source-local/${slug}-reference.png`];
  } catch(error) {
    entry.error=error.message;
    entry.finalURL=page.url();
    await writeFile(path.join(local,`${slug}-failure-body.txt`),await page.locator('body').innerText().catch(()=>''));
    entry.localOnlyDoNotPublish=[`test-results/ui-review/2026-11-28/typography/official-source-local/${slug}-failure-body.txt`];
  }
  entry.failedRequests=failedRequests;
  entry.pageErrors=logs;
  output.pages.push(entry);
  console.log(JSON.stringify({slug,status:entry.httpStatus,finalURL:entry.finalURL,access:entry.access,readyAt:entry.articleReadyAt,title:entry.metadata?.title,bodyLength:entry.metadata?.bodyLength,headings:entry.metadata?.headings,error:entry.error}));
  await page.close();
}
output.completedAt=new Date().toISOString();
await writeFile(path.join(local,'browser-access-raw.json'),JSON.stringify(output,null,2));
await browser.close();
