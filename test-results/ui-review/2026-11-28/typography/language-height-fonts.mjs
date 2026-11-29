import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1280,height:1000}});
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/language-height.html');
await page.waitForSelector('[data-harness-version="typography-language-v1"]');
await page.evaluate(()=>document.fonts.ready);
const cdp=await page.context().newCDPSession(page);
await cdp.send('DOM.enable');
await cdp.send('CSS.enable');
const {root}=await cdp.send('DOM.getDocument');
const rows=[];
for(const lang of ['th','hi']) {
  for(const kind of ['type','native-fixed','native-normal']) {
    const id=`${lang}-${kind}`;
    const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:`#${id}`});
    rows.push({id,...await cdp.send('CSS.getPlatformFontsForNode',{nodeId})});
  }
}
await writeFile(new URL('language-height-platform-fonts.json',import.meta.url),JSON.stringify({capturedAt:new Date().toISOString(),browser:browser.version(),correction:'Original optional CDP font probe omitted CSS.enable. Original failure preserved; this metadata-only control enables DOM/CSS agents. Same immutable UI fixture and criteria.',rows},null,2));
await browser.close();
console.log(JSON.stringify(rows));
