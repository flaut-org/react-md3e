import {writeFile} from 'node:fs/promises';
import {chromium} from '@playwright/test';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1365,height:1000},locale:'en-US'});
const views=[];
const cases=[
 ['type-scale','https://m3.material.io/styles/typography/type-scale-tokens',['M3 type scale','Emphasized type styles','Language height support']],
 ['applying-type','https://m3.material.io/styles/typography/applying-type',['Applying type','Using padding and bounding boxes','Color & contrast']],
 ['overview','https://m3.material.io/styles/typography/overview',['Updates']],
];
for(const [slug,url,headings] of cases) {
  await page.goto(url,{waitUntil:'domcontentloaded'});
  for(const [i,heading] of headings.entries()) {
    const target=page.getByRole('heading',{name:heading,exact:true});
    await target.waitFor();
    await target.scrollIntoViewIfNeeded();
    await page.evaluate(()=>document.fonts.ready);
    const file=`official-source-local/${slug}-view-${i+1}.png`;
    await page.screenshot({path:new URL(file,import.meta.url).pathname,animations:'disabled'});
    views.push({exactURL:url,finalURL:page.url(),heading,file:`test-results/ui-review/2026-11-28/typography/${file}`,capturedAt:new Date().toISOString(),localOnlyDoNotPublish:true});
  }
}
await writeFile(new URL('official-source-local/viewport-views.json',import.meta.url),JSON.stringify(views,null,2));
await browser.close();
console.log(JSON.stringify(views.map(v=>({heading:v.heading,file:v.file,capturedAt:v.capturedAt}))));
