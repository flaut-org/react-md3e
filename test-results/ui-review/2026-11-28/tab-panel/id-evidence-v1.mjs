import { chromium } from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1000,height:650}});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/tab-panel/harness-v2.html?mode=static&ids=panel',{waitUntil:'networkidle'});
 const data=await page.evaluate(()=>{
  const tab=document.querySelector('[role="tab"][aria-selected="true"]'),panel=document.querySelector('[role="tabpanel"]');
  const facts={selectedTabId:tab.id,selectedTabAriaControls:tab.getAttribute('aria-controls'),controlsTargetExists:!!document.getElementById(tab.getAttribute('aria-controls')),visiblePanelId:panel.id,panelAriaLabelledby:panel.getAttribute('aria-labelledby')};
  const aside=document.createElement('aside');aside.style.cssText='position:absolute;left:24px;top:330px;max-width:850px;padding:20px;border:2px solid #b3261e;background:white;color:#222;font:18px/1.6 monospace';
  const heading=document.createElement('h2');heading.textContent='Observed DOM — diagnostic overlay';heading.style.cssText='font:600 22px sans-serif;margin:0 0 16px';aside.append(heading);
  for(const [key,value]of Object.entries(facts)){const row=document.createElement('div');row.textContent=`${key}: ${String(value)}`;aside.append(row);}
  document.body.append(aside);return facts;
 });
 await writeFile(`${out}id-finding-observed-dom.json`,JSON.stringify({observedAt:new Date().toISOString(),facts:data,harness:'harness-v2',scenario:'consumer panel id only'},null,2));
 await page.screenshot({path:`${out}artifacts/custom-panel-id-dom-evidence.png`});
}finally{await browser.close();}
