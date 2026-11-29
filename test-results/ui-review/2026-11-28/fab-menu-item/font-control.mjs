import { firefox } from 'playwright';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const browser=await firefox.launch({headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-fab-menu-item'}});
const page=await browser.newPage();
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu-item/harness-v1.html?mode=two');await page.waitForSelector('[data-harness-version="fab-menu-item-v1"]');await page.evaluate(()=>document.fonts.ready);
const result=await page.evaluate(async()=>{
  const e=document.createElement('span');e.id='native-font-control';e.style.font='500 16px Roboto,system-ui,sans-serif';e.textContent='Document';document.body.append(e);
  const rows=[];const measure=()=>{const r=e.getBoundingClientRect();rows.push({time:performance.now(),width:r.width,height:r.height,fontReady:document.fonts.check('500 16px Roboto'),fontStatus:document.fonts.status,font:getComputedStyle(e).font});};measure();for(let i=0;i<30;i++){await new Promise(resolve=>requestAnimationFrame(resolve));measure();}return rows;
});
await writeFile(path.join(dir,'font-control.json'),JSON.stringify({at:new Date().toISOString(),rows:result},null,2));console.log(JSON.stringify(result.slice(0,8)));await browser.close();
