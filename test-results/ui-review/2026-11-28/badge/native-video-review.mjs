import { chromium } from '@playwright/test';
import { readdir, stat, writeFile } from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/badge';const browser=await chromium.launch({headless:true});const page=await browser.newPage();
const out=[];
for(const engine of ['chromium','firefox','webkit']){
 const files=await readdir(`${dir}/videos-${engine}`);const sizes=await Promise.all(files.map(async name=>({name,size:(await stat(`${dir}/videos-${engine}/${name}`)).size})));sizes.sort((a,b)=>b.size-a.size);const file=sizes[0].name;
 await page.goto(`http://127.0.0.1:6206/${dir}/harness-v2.html`);await page.evaluate(()=>{document.body.innerHTML='<video id="native" muted controls preload="auto"></video>'});
 await page.locator('video').evaluate((v,src)=>{v.src=src;v.load()},`http://127.0.0.1:6206/${dir}/videos-${engine}/${file}`);await page.locator('video').evaluate(v=>new Promise((resolve,reject)=>{if(v.readyState>=1)return resolve();v.onloadedmetadata=()=>resolve();v.onerror=()=>reject(v.error)}));
 const meta=await page.locator('video').evaluate(v=>({duration:v.duration,width:v.videoWidth,height:v.videoHeight}));const times=[meta.duration*.42,meta.duration*.47,meta.duration*.52,meta.duration*.57,meta.duration*.62,meta.duration*.67];
 const data=await page.locator('video').evaluate(async(v,times)=>{const can=document.createElement('canvas');can.width=1024*3;can.height=900*2;const ctx=can.getContext('2d');for(let i=0;i<times.length;i++){await new Promise(resolve=>{v.onseeked=resolve;v.currentTime=times[i]});ctx.drawImage(v,(i%3)*1024,Math.floor(i/3)*900);ctx.fillStyle='white';ctx.fillRect((i%3)*1024,Math.floor(i/3)*900,160,30);ctx.fillStyle='black';ctx.font='20px sans-serif';ctx.fillText(times[i].toFixed(2)+'s',(i%3)*1024+5,Math.floor(i/3)*900+23);}return can.toDataURL('image/png').split(',')[1]},times);
 await writeFile(`${dir}/${engine}-native-video-overview.png`,Buffer.from(data,'base64'));out.push({engine,file,meta,times});
}
await writeFile(`${dir}/native-video-review.json`,JSON.stringify(out,null,2));await browser.close();
