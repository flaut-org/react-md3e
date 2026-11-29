import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('test-results/ui-review/2026-11-28/fab');
const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});page.setDefaultTimeout(8000);
const results:any={startedAt:new Date().toISOString(),browser:browser.version(),pages:[],images:[]};
for(const slug of ['specs','guidelines','accessibility']){
 const url=`https://m3.material.io/components/floating-action-button/${slug}`;
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});await page.getByRole('heading',{name:'Floating action buttons (FABs)',exact:true}).waitFor();await page.waitForTimeout(1500);
 const data=await page.evaluate(()=>({title:document.title,text:document.body.innerText,headings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(n=>({tag:n.tagName,text:n.textContent?.trim(),id:n.id})),tables:[...document.querySelectorAll('table')].map(n=>n.innerText),iframes:[...document.querySelectorAll('iframe')].map(n=>({title:n.title,src:n.src})),images:[...document.querySelectorAll('img')].map(n=>({alt:n.alt,src:n.currentSrc,width:n.naturalWidth,height:n.naturalHeight})),buttons:[...document.querySelectorAll('button')].map(n=>({text:n.textContent?.trim(),label:n.getAttribute('aria-label')}))}));
 await writeFile(path.join(out,`official-reconcile-${slug}-local.json`),JSON.stringify(data,null,2));
 const imageNames:string[]=[];
 const targets=slug==='specs'?['States','Measurements']:slug==='guidelines'?['Usage','Placement']:['Interaction & style','Keyboard navigation'];
 for(const heading of targets){const target=page.getByRole('heading',{name:heading,exact:true});if(await target.count()){await target.first().scrollIntoViewIfNeeded();await page.waitForTimeout(120);const name=`source-reconcile-${slug}-${heading.toLowerCase().replace(/[^a-z]+/g,'-')}.png`;await page.screenshot({path:path.join(out,name),animations:'allow'});imageNames.push(name);results.images.push(name);}}
 if(slug==='specs'){
  const imgs=page.locator('img');for(let i=0;i<await imgs.count();i++){const img=imgs.nth(i);const alt=await img.getAttribute('alt')||'';if(/FAB size measurements|FAB padding measurements/i.test(alt)){await img.scrollIntoViewIfNeeded();await page.waitForTimeout(80);const name=`source-reconcile-measurement-${i}.png`;await img.screenshot({path:path.join(out,name)});imageNames.push(name);results.images.push(name);}}
 }
 results.pages.push({url,status:response?.status(),finalURL:page.url(),accessedAt:new Date().toISOString(),title:data.title,headings:data.headings,tables:data.tables,iframes:data.iframes,images:data.images.filter(i=>/measure|state|size/i.test(i.alt)),capturedImages:imageNames});
 await writeFile(path.join(out,'source-browser-raw-results-local.json'),JSON.stringify(results,null,2));
}
await browser.close();console.log(JSON.stringify(results,null,2));
