import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-list/harness.html';
const results={recordedAt:new Date().toISOString(),touch:null,contrast:[]};
const browser=await chromium.launch();
try{
  const touch=await browser.newContext({viewport:{width:320,height:700},isMobile:true,hasTouch:true});
  const p=await touch.newPage();await p.goto(base);await p.locator('[data-harness-version="tab-list-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);
  const before=await p.locator('#main-tab-0').getAttribute('aria-selected');await p.locator('#main-tab-2').tap();await p.waitForTimeout(500);
  results.touch={before,after:await p.locator('#main-tab-2').getAttribute('aria-selected'),events:await p.evaluate(()=>window.qaEvents),viewport:await p.evaluate(()=>({innerWidth,clientWidth:document.documentElement.clientWidth}))};
  await p.screenshot({path:path.join(dir,'images','chromium-mobile-new-selection.png')});await touch.close();
  const context=await browser.newContext({viewport:{width:900,height:650}});const page=await context.newPage();
  for(const query of ['', 'variant=secondary&color=dark&brand=forest']){
    await page.goto(`${base}?${query}`);await page.locator('[data-harness-version="tab-list-v1"]').waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(700);
    const colors=await page.locator('#main-list').evaluate(row=>({background:getComputedStyle(row).backgroundColor,tabs:[...row.querySelectorAll('[role="tab"]')].map(t=>({label:t.textContent,color:getComputedStyle(t).color}))}));
    const lum=value=>{const channels=value.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;};
    const bg=lum(colors.background);results.contrast.push({query,colors,ratios:colors.tabs.map(t=>{const fg=lum(t.color);return {label:t.label,ratio:(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)};})});
  }
  await context.close();
}finally{await browser.close();await writeFile(path.join(dir,'raw/final-controls.json'),JSON.stringify(results,null,2));}
console.log(JSON.stringify(results,null,2));
