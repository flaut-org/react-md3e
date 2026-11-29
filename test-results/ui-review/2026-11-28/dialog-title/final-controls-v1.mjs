import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const out=path.resolve('test-results/ui-review/2026-11-28/dialog-title');
const harness='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-title/harness-v1.html';
const audit=JSON.parse(await readFile(path.join(out,'raw','audit-v1.json'),'utf8'));
const browser=await chromium.launch();
const output={startedAt:new Date().toISOString(),longControls:[],nativeDense:[]};
for(const scale of [1,2]) {
 const page=await browser.newPage({viewport:{width:320,height:740}});
 await page.goto(`${harness}?mode=long&scale=${scale}`,{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 await page.getByTestId('open').click();
 await page.waitForTimeout(700);
 const measure=()=>page.evaluate(()=>{
   const popup=document.querySelector('[data-testid="popup"]'),title=document.querySelector('[data-testid="title"]'),text=document.querySelector('[data-testid="headline-text"]');
   const box=el=>{const r=el.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom};};
   const range=document.createRange();range.selectNodeContents(text);
   return{popup:box(popup),title:box(title),text:box(text),lines:range.getClientRects().length,scrollTop:popup.scrollTop,overflowY:getComputedStyle(popup).overflowY,font:getComputedStyle(title).fontSize};
 });
 const before=await measure();
 await page.mouse.move(160,150);
 await page.mouse.wheel(0,-2000);
 await page.waitForTimeout(250);
 const afterWheel=await measure();
 await page.keyboard.press('PageUp');
 await page.waitForTimeout(150);
 const afterPageUp=await measure();
 await page.screenshot({path:path.join(out,'images',`chromium-long-control-scale-${scale}.png`)});
 output.longControls.push({scale,before,afterWheel,afterPageUp});
 await page.close();
}
const page=await browser.newPage();
await page.goto(harness,{waitUntil:'networkidle'});
const normal=audit.motion.find(m=>m.reducedMotion==='no-preference');
const url=`http://127.0.0.1:6206/${path.relative(process.cwd(),normal.video)}`;
for(const [name,start] of [['entry',0.76],['exit',1.50]]) {
 const dense=await page.evaluate(async({url,start})=>{
  const video=document.createElement('video');video.src=url;video.muted=true;
  await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=reject;});
  const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=1280;
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1280,1280);
  const times=Array.from({length:25},(_,i)=>start+i*.02);
  for(const [i,time] of times.entries()) {
   video.currentTime=time;await new Promise(resolve=>{video.onseeked=resolve;});
   const x=(i%5)*256,y=Math.floor(i/5)*256;
   ctx.drawImage(video,x,y+16,256,240);ctx.fillStyle='black';ctx.font='12px monospace';ctx.fillText(`${time.toFixed(3)}s`,x+4,y+12);
  }
  return{times,png:canvas.toDataURL('image/png')};
 },{url,start});
 const pngPath=path.join(out,'images',`native-normal-${name}-dense.png`);
 await writeFile(pngPath,Buffer.from(dense.png.split(',')[1],'base64'));
 output.nativeDense.push({name,times:dense.times,path:pngPath});
}
await browser.close();
output.finishedAt=new Date().toISOString();
await writeFile(path.join(out,'raw','final-controls-v1.json'),JSON.stringify(output,null,2));
console.log(JSON.stringify(output.longControls,null,2));
