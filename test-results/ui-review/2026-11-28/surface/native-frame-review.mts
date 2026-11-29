import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const base=dirname(fileURLToPath(import.meta.url));const out=join(base,'evidence');const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1280,height:900}});
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/surface/native-repro.html');
const meta:any={video:'evidence/video/page@d6ff0de492b206e62c6f80868b010d69.webm',method:'Chromium native video decode and canvas extraction; bundled ffmpeg lacked vp9 decoder',frames:[]};
for(const time of [2.6,3.2,3.8]){
  const data=await page.evaluate(async time=>{
    let video=document.querySelector('video');if(!video){video=document.createElement('video');video.src='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/surface/evidence/video/page@d6ff0de492b206e62c6f80868b010d69.webm';video.preload='auto';document.body.append(video);await new Promise<void>((resolve,reject)=>{video!.onloadeddata=()=>resolve();video!.onerror=()=>reject(new Error('native decode failed'));});}
    await new Promise<void>(resolve=>{video!.onseeked=()=>resolve();video!.currentTime=time;});
    const canvas=document.createElement('canvas');canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext('2d')!.drawImage(video,0,0);return{png:canvas.toDataURL('image/png').split(',')[1],time:video.currentTime,width:video.videoWidth,height:video.videoHeight,duration:video.duration};
  },time);
  const filename=`native-video-${String(time).replace('.','_')}.png`;await writeFile(join(out,filename),Buffer.from(data.png!,'base64'));const{png,...rest}=data;meta.frames.push({filename,...rest});
}
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/surface/harness.html');await page.locator('[data-harness-version="surface-v1"]').waitFor();await page.locator('#popover-trigger').click();await page.locator('#popup-action').waitFor();await page.waitForTimeout(600);await page.screenshot({path:join(out,'chromium-nested-popup-settled.png')});meta.popup=await page.locator('#nested-popup-surface').evaluate(n=>({background:getComputedStyle(n).backgroundColor,color:getComputedStyle(n).color,radius:getComputedStyle(n).borderRadius}));
await browser.close();await writeFile(join(out,'native-frame-review.json'),JSON.stringify(meta,null,2));console.log(JSON.stringify(meta));
