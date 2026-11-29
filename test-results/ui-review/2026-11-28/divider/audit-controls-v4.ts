import { chromium,firefox,webkit } from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('test-results/ui-review/2026-11-28/divider');await mkdir(path.join(root,'images/v4'),{recursive:true});
const r:any={startedAt:new Date().toISOString(),harness:'divider-v4',engines:[]};
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const){
  const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-divider'}}:{})});
  const c=await browser.newContext({viewport:{width:1000,height:700},deviceScaleFactor:2});const p=await c.newPage();
  await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/divider/harness-v4.html',{waitUntil:'networkidle'});await p.locator('[data-harness-version="divider-v4"]').waitFor();
  const geometry=await p.evaluate(()=>Array.from(document.querySelectorAll('[data-parent]')).map(n=>{const d=n.querySelector('hr')!;const a=n.getBoundingClientRect(),b=d.getBoundingClientRect();return{id:n.getAttribute('data-parent'),parent:{x:a.x,y:a.y,width:a.width,height:a.height,bottom:a.bottom},divider:{x:b.x,y:b.y,width:b.width,height:b.height,bottom:b.bottom},overflow:Math.max(0,a.y-b.y,b.bottom-a.bottom),font:getComputedStyle(n).fontSize,minHeight:getComputedStyle(d).minHeight,marginTop:getComputedStyle(d).marginTop,marginBottom:getComputedStyle(d).marginBottom};}));
  await p.screenshot({path:path.join(root,`images/v4/${name}-font-and-insets.png`),fullPage:true});
  r.engines.push({name,version:browser.version(),geometry});await c.close();await browser.close();
}
r.finishedAt=new Date().toISOString();await writeFile(path.join(root,'raw/audit-controls-v4.json'),JSON.stringify(r,null,2));process.stdout.write(JSON.stringify(r.engines));
