import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/calendar-day/';
const run=JSON.parse(await fs.readFile(path.join(root,'investigation-results-v2.json')));
const browser=await chromium.launch({headless:true});
const decoded=[];
for(const item of run.cases){
 const page=await browser.newPage({viewport:{width:1280,height:1000}});
 await page.goto(base+'harness.html');await page.locator('#ordinary').waitFor();
 const data=await page.evaluate(async({url})=>{
  document.body.replaceChildren();
  const video=document.createElement('video');video.muted=true;video.src=url;video.playsInline=true;document.body.append(video);
  const sheet=document.createElement('canvas');sheet.width=1200;sheet.height=3000;
  const ctx=sheet.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,sheet.width,sheet.height);
  const calendarSheet=document.createElement('canvas');calendarSheet.width=1200;calendarSheet.height=3000;
  const cc=calendarSheet.getContext('2d');cc.fillStyle='#ffffff';cc.fillRect(0,0,calendarSheet.width,calendarSheet.height);
  const frames=[];
  await new Promise((resolve,reject)=>{video.addEventListener('loadedmetadata',resolve,{once:true});video.addEventListener('error',()=>reject(new Error(video.error?.message)),{once:true});});
  const done=new Promise((resolve,reject)=>{video.addEventListener('ended',resolve,{once:true});video.addEventListener('error',()=>reject(new Error(video.error?.message)),{once:true});});
  let i=0;
  const frame=(now,meta)=>{
   const col=i%10,row=Math.floor(i/10),x=col*120,y=row*150;
   ctx.drawImage(video,296,170,64,80,x,y,96,120);ctx.fillStyle='#000000';ctx.font='12px sans-serif';ctx.fillText(`${i}: ${meta.mediaTime.toFixed(3)}s`,x,y+137);
   cc.drawImage(video,24,816,64,62,x,y,110,106);cc.fillStyle='#000000';cc.font='12px sans-serif';cc.fillText(`${i}: ${meta.mediaTime.toFixed(3)}s`,x,y+123);
   frames.push({i,mediaTime:meta.mediaTime,expectedDisplayTime:meta.expectedDisplayTime,presentedFrames:meta.presentedFrames});i++;
   if(!video.ended){video.requestVideoFrameCallback(frame);}
  };
  video.requestVideoFrameCallback(frame);await video.play();await done;
  function trim(canvas){const out=document.createElement('canvas');out.width=1200;out.height=Math.ceil(i/10)*150;out.getContext('2d').drawImage(canvas,0,0);return out.toDataURL('image/png');}
  return{duration:video.duration,width:video.videoWidth,height:video.videoHeight,frames,controlled:trim(sheet),calendar:trim(calendarSheet)};
 },{url:base+item.video});
 for(const kind of ['controlled','calendar']){await fs.writeFile(path.join(root,`${item.label}-${kind}-native-v4-sheet.png`),Buffer.from(data[kind].split(',')[1],'base64'));delete data[kind];}
 decoded.push({label:item.label,video:item.video,...data});await page.close();
}
await browser.close();await fs.writeFile(path.join(root,'native-decoding-v4.json'),JSON.stringify(decoded,null,2));
console.log(decoded.map(x=>({label:x.label,frames:x.frames.length,duration:x.duration})));
