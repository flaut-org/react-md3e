import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url);
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1280,height:900}});
const records=[];
for (const url of [
  'https://m3.material.io/components/loading-indicator/overview',
  'https://m3.material.io/components/loading-indicator/specs',
  'https://m3.material.io/components/loading-indicator/guidelines',
  'https://www.w3.org/TR/wai-aria-1.2/#progressbar'
]) {
  try {
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForTimeout(5000);
    const body=await page.locator('body').innerText();
    const slug=url.includes('w3.org')?'aria':url.split('/').at(-1);
    await writeFile(new URL(`source-local/${slug}.txt`,root),body);
    records.push({url,finalUrl:page.url(),status:response?.status(),title:await page.title(),characters:body.length,accessedAt:new Date().toISOString()});
    if(slug==='overview') await page.screenshot({path:new URL('source-local/md3-overview.png',root).pathname});
  } catch(error) { records.push({url,error:String(error),accessedAt:new Date().toISOString()}); }
}
await browser.close();
await writeFile(new URL('source-access-control.json',root),JSON.stringify(records,null,2));
console.log(JSON.stringify(records,null,2));
