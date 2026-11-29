import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('test-results/ui-review/2026-11-28/dialog-title');
const amendment={amendedAt:new Date().toISOString(),id:'DT-A01',invariants:['DT-01','DT-04'],timing:'after observation',source:'https://www.w3.org/TR/accname-1.1/#mapping_additional_nd_te',revision:'W3C Recommendation18December2018, accessed2026-11-28',reason:'Initial explicit-label exception was imprecise. With both valid aria-labelledby and aria-label, labelledby has precedence; hidden referenced headings may still supply names. Do not report that standard behavior as a separate bug. Native hidden rendering invariant stays unchanged.'};
await writeFile(path.join(out,'raw','name-oracle-amendment.json'),JSON.stringify(amendment,null,2));
const browser=await chromium.launch();
const cases=[];
for(const mode of ['hidden','full-hidden']) {
 const page=await browser.newPage({viewport:{width:320,height:740}});
 await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-title/harness-v1.html?mode=${mode}`,{waitUntil:'networkidle'});
 await page.getByTestId('open').click();
 await page.waitForTimeout(650);
 const aria=await page.getByTestId('popup').ariaSnapshot();
 const data=await page.getByTestId('popup').evaluate(el=>({label:el.getAttribute('aria-label'),labelledby:el.getAttribute('aria-labelledby'),heading:el.querySelector('h2')?.outerHTML}));
 const focus=[];
 for(let i=0;i<7;i++) {await page.keyboard.press('Tab');await page.waitForTimeout(100);focus.push(await page.evaluate(()=>document.activeElement?.getAttribute('data-testid')||document.activeElement?.tagName));}
 cases.push({mode,aria,data,tabSequence:focus});
 await page.close();
}
await browser.close();
await writeFile(path.join(out,'raw','name-source-control-v1.json'),JSON.stringify({amendment,cases,finishedAt:new Date().toISOString()},null,2));
console.log(JSON.stringify(cases,null,2));
