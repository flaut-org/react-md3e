import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const results=[];
for(const [name,engine] of Object.entries({chromium,firefox,webkit})) {
  const browser=await engine.launch({env:{...process.env,...(name==='firefox'?{CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-typography'}:{})}});
  const page=await browser.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/typography/tab-control.html');
  await page.waitForSelector('[data-harness-version="typography-tab-v1"]');
  const paths={};
  for(const prefix of ['type','plain']) {
    await page.locator(`#${prefix}-start`).focus();
    await page.keyboard.press('Tab');
    paths[prefix]=await page.evaluate(()=>({tag:document.activeElement?.tagName,id:document.activeElement?.id,role:document.activeElement?.getAttribute('role')}));
  }
  results.push({browser:name,version:browser.version(),paths,status:paths.type.tag===paths.plain.tag&&paths.type.id.replace('type-','')===paths.plain.id.replace('plain-','')?'PASS':'FAIL'});
  if(name==='webkit') await page.screenshot({path:new URL('webkit-tab-native-control.png',import.meta.url).pathname});
  await browser.close();
}
await writeFile(new URL('tab-control-results.json',import.meta.url),JSON.stringify(results,null,2));
console.log(JSON.stringify(results));
