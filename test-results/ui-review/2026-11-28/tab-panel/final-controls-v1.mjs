import { chromium,expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({headless:true});
const result={startedAt:new Date().toISOString(),closure:null,contrast:null};
try{
 const page=await browser.newPage({viewport:{width:1000,height:900}});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v2.html?mode=dialog',{waitUntil:'networkidle'});
 await page.locator('#open-dialog').click();await page.getByRole('button',{name:'Panel help',exact:true}).click();await page.getByRole('textbox',{name:'Nested help input',exact:true}).fill('independent nested control');
 await page.keyboard.press('Escape');await expect(page.getByRole('dialog',{name:'Nested panel help',exact:true})).toBeHidden();
 await page.getByRole('textbox',{name:'Dialog panel input',exact:true}).fill('outside child remains usable');
 await page.keyboard.press('Escape');
 const immediate=await page.getByRole('dialog').count();
 await expect(page.getByRole('dialog',{name:'Panel integration',exact:true})).toBeHidden();
 await page.waitForTimeout(550);
 result.closure={immediateCount:immediate,eventualRoleCount:await page.getByRole('dialog').count(),remainingDOM:await page.locator('[data-testid="integration-dialog"]').count(),focus:await page.evaluate(()=>document.activeElement?.id||document.activeElement?.textContent)};
 // Independent contrast calculation on actual inherited text/background in ordinary themes.
 result.contrast=[];
 for(const params of ['mode=static','mode=static&dark=1','mode=static&dark=1&brand=expressive']){
  await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v2.html?${params}`,{waitUntil:'networkidle'});
  const color=await page.getByTestId('panel-a').evaluate(x=>({foreground:getComputedStyle(x).color,background:getComputedStyle(document.querySelector('[data-harness-version]')).backgroundColor}));
  const lum=s=>{const rgb=s.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{const n=v/255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)});return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];};
  const a=lum(color.foreground),b=lum(color.background);
  result.contrast.push({params,...color,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)});
 }
}catch(e){result.error={message:String(e),stack:e.stack};}
finally{await browser.close();result.finishedAt=new Date().toISOString();await writeFile(`${out}final-controls-v1-results.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));}
