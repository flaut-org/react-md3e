import { chromium, firefox, webkit } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
const all=[];
for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  await mkdir('/private/tmp/react-md3e-qa-firefox-card-media',{recursive:true});
  const browser=await type.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-card-media'}}:{})});
  const page=await browser.newPage({viewport:{width:1000,height:700}});
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-media/harness-v2.html',{waitUntil:'load'});
  await page.waitForFunction(()=>document.getElementById('natural')?.naturalWidth>0);
  await page.evaluate(()=>{
    const div=document.createElement('div');div.id='bare-corner-card';div.style.cssText='position:fixed;left:400px;top:200px;width:320px;border-radius:12px;overflow:hidden;background:#ddd;z-index:20';
    const img=document.createElement('img');img.id='bare-corner-img';img.src=document.getElementById('natural').src;img.alt='Bare native rounded clip control';img.style.cssText='display:block;width:100%;max-width:100%;object-fit:cover';div.append(img);document.body.append(div);scrollTo(0,0);
    window.cornerClicks=[];
    for(const id of ['natural','bare-corner-img']){document.getElementById(id).addEventListener('click',()=>window.cornerClicks.push(id));}
  });
  await page.waitForTimeout(150);
  const result={browser:name,version:browser.version(),cases:[]};
  for(const id of ['natural-card','bare-corner-card']){
    const data=await page.locator(`#${id}`).evaluate(n=>{const r=n.getBoundingClientRect();return{rect:r.toJSON(),radius:getComputedStyle(n).borderRadius,overflow:getComputedStyle(n).overflow,point:{x:r.x+1,y:r.y+1},hit:document.elementFromPoint(r.x+1,r.y+1)?.id};});
    await page.mouse.click(data.point.x,data.point.y);result.cases.push({id,...data});
  }
  result.clicks=await page.evaluate(()=>window.cornerClicks);
  await page.screenshot({path:path.join(base,'images',`${name}-corner-native-control.png`),animations:'allow'});
  await browser.close();all.push(result);
}
await writeFile(path.join(base,'raw','corner-controls.json'),JSON.stringify(all,null,2));
