import { chromium } from '@playwright/test';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
const out=resolve('test-results/ui-review/2026-11-28/menu');
const local=resolve(out,'source-local-only');
await mkdir(local,{recursive:true});
const result:any={startedAt:new Date().toISOString(),kind:'exact official Menu article and pinned HTTPS access control',componentUiObserved:false,articles:[],references:[],localOnlyDoNotPublish:[]};
const browser=await chromium.launch({headless:true});result.browser=browser.version();
const page=await browser.newPage({viewport:{width:1440,height:1000}});
for(const section of ['overview','specs','guidelines','accessibility']){
  const url=`https://m3.material.io/components/menus/${section}`;
  const row:any={url,requestedAt:new Date().toISOString(),tlsErrorsIgnored:false};
  try{
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});row.status=response?.status();
    row.finalURL=page.url();row.responseHeaders={lastModified:response?.headers()['last-modified']??null,etag:response?.headers().etag??null};
    const pattern=section==='specs'?'Menu.{0,12}Common|Container height|Container shape|Element spacing|Container color':section==='guidelines'?'submenu|cascad|gaps|leading icon':section==='accessibility'?'keyboard|screen reader|focus|disabled':'November 2025|baseline|horizontal';
    await page.waitForFunction(({pattern})=>document.title.toLowerCase().includes('menu')&&document.body.innerText.length>1800&&new RegExp(pattern,'i').test(document.body.innerText),{pattern},{timeout:30000});
    row.articleReadyAt=new Date().toISOString();
    const text=await page.evaluate(()=>({title:document.title,body:document.body.innerText,main:document.querySelector('main')?.textContent??null,headings:Array.from(document.querySelectorAll('h1,h2,h3,h4')).map(n=>(n.textContent||'').trim()),articles:document.querySelectorAll('article').length,mainCount:document.querySelectorAll('main').length}));
    const file=`${section}.rendered.txt`;await writeFile(resolve(local,file),text.body);result.localOnlyDoNotPublish.push(`test-results/ui-review/2026-11-28/menu/source-local-only/${file}`);
    row.title=text.title;row.visibleBodyChars=text.body.length;row.headings=text.headings;row.mainCount=text.mainCount;row.articleCount=text.articles;
    row.contentSha256=createHash('sha256').update(text.body).digest('hex');
    if(section==='specs'||section==='guidelines'){
      const image=`${section}.reference.png`;await page.screenshot({path:resolve(local,image),fullPage:false});row.localReferenceImage=image;result.localOnlyDoNotPublish.push(`test-results/ui-review/2026-11-28/menu/source-local-only/${image}`);
    }
    row.completedAt=new Date().toISOString();
  }catch(error){row.error=String(error);row.finalURL=page.url();row.observedAt=new Date().toISOString();const text=await page.locator('body').innerText().catch(()=> '');await writeFile(resolve(local,`${section}.failed.txt`),text);result.localOnlyDoNotPublish.push(`test-results/ui-review/2026-11-28/menu/source-local-only/${section}.failed.txt`);}
  result.articles.push(row);await writeFile(resolve(local,'raw-access.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({section,status:row.status,finalURL:row.finalURL,chars:row.visibleBodyChars,error:row.error}));
}
await browser.close();
const run=promisify(execFile);
for(const ref of [
{name:'androidx-MenuTokens.kt',revision:'33b3d2d28722bf91670634ab0e707192330de497',url:'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/MenuTokens.kt'},
{name:'androidx-Menu.kt',revision:'33b3d2d28722bf91670634ab0e707192330de497',url:'https://raw.githubusercontent.com/androidx/androidx/33b3d2d28722bf91670634ab0e707192330de497/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Menu.kt'},
{name:'m3e-MenuElement.ts',revision:'54bb59c2a8270dd6fde905b68761d3e968cad81a',url:'https://raw.githubusercontent.com/matraic/m3e/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src/menu/MenuElement.ts'},
{name:'m3e-MenuItemElementBase.ts',revision:'54bb59c2a8270dd6fde905b68761d3e968cad81a',url:'https://raw.githubusercontent.com/matraic/m3e/54bb59c2a8270dd6fde905b68761d3e968cad81a/packages/web/src/menu/MenuItemElementBase.ts'}
]){
  const row:any={...ref,requestedAt:new Date().toISOString(),tlsValidation:true};const file=resolve(local,ref.name);
  try{
    const response=await run('curl',['--location','--fail','--silent','--show-error','--max-time','30','--dump-header',file+'.headers','--output',file,'--write-out','%{json}',ref.url]);const stats=JSON.parse(response.stdout);const source=await readFile(file);row.status=stats.http_code;row.finalURL=stats.url_effective;row.bytes=source.length;row.sha256=createHash('sha256').update(source).digest('hex');row.completedAt=new Date().toISOString();
  }catch(error){row.error=String(error);row.completedAt=new Date().toISOString();}
  result.references.push(row);result.localOnlyDoNotPublish.push(`test-results/ui-review/2026-11-28/menu/source-local-only/${ref.name}`,`test-results/ui-review/2026-11-28/menu/source-local-only/${ref.name}.headers`);console.log(JSON.stringify({reference:ref.name,status:row.status,bytes:row.bytes,error:row.error}));
}
result.finishedAt=new Date().toISOString();result.localOnlyDoNotPublish.push('test-results/ui-review/2026-11-28/menu/source-local-only/raw-access.json');await writeFile(resolve(local,'raw-access.json'),JSON.stringify(result,null,2));console.log('SOURCE ACCESS COMPLETE');
