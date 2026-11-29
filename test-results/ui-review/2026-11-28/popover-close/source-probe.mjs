import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: {width: 1280, height: 900} });
const pages = [
 ['md3-buttons','https://m3.material.io/components/buttons/specs'],
 ['baseui-popover','https://base-ui.com/react/components/popover'],
 ['w3c-button','https://www.w3.org/WAI/ARIA/apg/patterns/button/'],
 ['html-button','https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element']
];
const metadata=[];
for (const [id,url] of pages) {
 const page = await context.newPage();
 try {
  const response= await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
  await page.waitForTimeout(id==='md3-buttons'?6500:1000);
  const body=await page.locator('body').innerText();
  await writeFile(`test-results/ui-review/2026-11-28/popover-close/source-local/${id}.txt`,body);
  const snippets=id==='md3-buttons'?body.split('\n').filter(l=>/height|48|32|40|56|96|136|small|focus|disabled|touch|target|shape/i.test(l)).slice(0,55):[];
  metadata.push({id,url,finalUrl:page.url(),status:response?.status(),title:await page.title(),bodyCharacters:body.length,accessedAt:new Date().toISOString(),snippets});
 } catch(error) { metadata.push({id,url,error:String(error),accessedAt:new Date().toISOString()}); }
 await page.close();
}
await writeFile('test-results/ui-review/2026-11-28/popover-close/source-access-control.json',JSON.stringify(metadata,null,2));
console.log(JSON.stringify(metadata,null,2));
await browser.close();
