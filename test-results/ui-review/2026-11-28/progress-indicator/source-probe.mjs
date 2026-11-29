import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url);
const revision='009564af4f3f92df06e213711cb5327ceabc4e47';
const files=['ProgressIndicator.kt','WavyProgressIndicator.kt','tokens/CircularProgressIndicatorTokens.kt','tokens/LinearProgressIndicatorTokens.kt'];
const access=[];
for (const f of files){
 const url=`https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${f}`;
 try { const r=await fetch(url); const t=await r.text(); await writeFile(new URL('source-local/'+f.replaceAll('/','-'),root),t); access.push({url,status:r.status,revision,accessedAt:new Date().toISOString(),length:t.length}); } catch(e){access.push({url,error:String(e)});}
}
const b=await chromium.launch({headless:true}); const p=await b.newPage({viewport:{width:1440,height:1000}});
for(const tab of ['overview','specs','guidelines']){
 const url=`https://m3.material.io/components/progress-indicators/${tab}`;
 try {const r=await p.goto(url,{waitUntil:'networkidle',timeout:45000}); await p.waitForTimeout(3500); const txt=await p.locator('body').innerText(); await writeFile(new URL(`source-local/md3-${tab}.txt`,root),txt); const links=await p.locator('main a').evaluateAll(a=>a.map(e=>({text:e.textContent,url:e.href}))); access.push({url:p.url(),status:r?.status(),title:await p.title(),accessedAt:new Date().toISOString(),bodyChars:txt.length,links}); console.log(tab,txt.slice(-13000));}catch(e){access.push({url,error:String(e)});}
}
await b.close(); await writeFile(new URL('source-access-control.json',root),JSON.stringify(access,null,2)); console.log(access);
