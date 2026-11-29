import {chromium,firefox,webkit} from '@playwright/test';
import {writeFile,mkdir} from 'node:fs/promises';
const rows=[];
for(const[engine,launcher]of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-popover',{recursive:true});
 const browser=await launcher.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover'}}:{});
 const page=await browser.newPage({viewport:{width:1000,height:800}});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness-v2.html?mode=dialog',{waitUntil:'networkidle'});
 await page.locator('#outer-opener').focus();await page.keyboard.press('Enter');await page.waitForTimeout(550);
 await page.locator('#options-trigger').click();await page.waitForTimeout(450);
 await page.keyboard.press('Escape');await page.waitForTimeout(20);await page.keyboard.press('Escape');await page.waitForTimeout(700);
 rows.push({engine,childOpen:await page.getByTestId('popup').isVisible(),parentOpen:await page.getByRole('dialog',{name:'Parent dialog',exact:true}).isVisible(),focus:await page.evaluate(()=>document.activeElement?.id),events:await page.evaluate(()=>window.qa.events)});
 await browser.close();
}
await writeFile(new URL('./raw/rapid-layer-final.json',import.meta.url),JSON.stringify({at:new Date().toISOString(),note:'Re-evaluates initial20ms nested Escape sequence after full700ms parent exit; keyboard opener avoids native pointer-blur artifact.',rows},null,2));
console.log(rows.map(r=>({engine:r.engine,child:r.childOpen,parent:r.parentOpen,focus:r.focus})));
