import{chromium}from'playwright';import fs from'node:fs/promises';
const d='test-results/ui-review/2026-11-28/button';const b=await chromium.launch();const out={checkedAt:new Date().toISOString(),engine:`Chromium ${b.version()}`,pages:[]};
for(const tab of['styles','specs','guidelines']){
 const p=await b.newPage({viewport:{width:1280,height:900}});const requestedURL=`https://m3.material.io/components/buttons/${tab}`;const failed=[];p.on('requestfailed',r=>failed.push({url:r.url(),failure:r.failure()?.errorText}));
 const response=await p.goto(requestedURL,{waitUntil:'domcontentloaded',timeout:45000});await p.waitForFunction(()=>document.body.innerText.length>1800,{timeout:30000}).catch(()=>{});await p.waitForTimeout(1500);
 const body=await p.locator('body').innerText();await fs.writeFile(`${d}/official-${tab}-body.txt`,body);await fs.writeFile(`${d}/official-${tab}-page.html`,await p.content());
 const meta={requestedURL,status:response?.status(),finalURL:p.url(),title:await p.title(),accessDate:new Date().toISOString(),visibleBodyCharacters:body.length,headings:await p.locator('h1,h2,h3').allTextContents(),failedRequests:failed.length};
 out.pages.push(meta);await fs.writeFile(`${d}/official-${tab}-links.json`,JSON.stringify(await p.locator('a').evaluateAll(links=>links.map(l=>({text:l.textContent,url:l.href}))),null,2));await p.screenshot({path:`${d}/official-${tab}-initial.png`});await p.close();
}
await b.close();await fs.writeFile(`${d}/official-access-metadata.json`,JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2));
