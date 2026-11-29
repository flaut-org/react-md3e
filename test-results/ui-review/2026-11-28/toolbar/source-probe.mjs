import fs from 'node:fs/promises';
import { chromium } from 'playwright';
const output='test-results/ui-review/2026-11-28/toolbar';
const browser=await chromium.launch();
try {
  const page=await browser.newPage({viewport:{width:1440,height:1000}});
  const metadata=[];
  for(const section of ['overview','specs','guidelines','accessibility']) {
    const url=`https://m3.material.io/components/toolbars/${section}`;
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForFunction(()=>document.body.innerText.includes('Toolbars')&&document.body.innerText.length>1500,{timeout:20000}).catch(()=>{});
    await page.waitForTimeout(2500);
    const body=await page.locator('body').innerText();
    await fs.writeFile(`${output}/source-local/md3-${section}.txt`,body);
    const entries=await page.locator('img').evaluateAll(imgs=>imgs.map(i=>({alt:i.alt,src:i.src})).filter(i=>i.alt));
    metadata.push({url,status:response.status(),title:await page.title(),bodyLength:body.length,accessedAt:new Date().toISOString(),images:entries});
    console.log(JSON.stringify({section,title:await page.title(),bodyLength:body.length,relevant:body.slice(0,12000)}));
  }
  await fs.writeFile(`${output}/source-access-control.json`,JSON.stringify(metadata,null,2));
} finally {await browser.close();}
