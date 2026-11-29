import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('test-results/ui-review/2026-11-28/divider');
const r=JSON.parse(await readFile(path.join(root,'raw/v2/audit-v2.json'),'utf8'));
const b=await chromium.launch({headless:true});
const p=await b.newPage();
await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/divider/harness-v3.html',{waitUntil:'networkidle'});
const log:any[]=[];
for(const engine of r.engines){for(const v of engine.videos){
  const data=JSON.parse(await readFile(path.join(root,`raw/v2/${v.key}-rapid-motion.json`),'utf8'));
  const start=Math.max(0,data.frames[0].time/1000-.10);
  const rel=path.relative(process.cwd(),v.path);
  const result=await p.evaluate(async({src,start,key})=>{
    const video=document.createElement('video');video.src=src;video.muted=true;video.preload='auto';document.body.append(video);
    await new Promise<void>((resolve,reject)=>{video.onloadeddata=()=>resolve();video.onerror=()=>reject(new Error('Native video decode failed'));});
    const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=880;const ctx=canvas.getContext('2d')!;ctx.fillStyle='white';ctx.fillRect(0,0,1600,880);
    const samples:any[]=[];
    for(let i=0;i<16;i++){
      const t=start+i*.05;
      await new Promise<void>((resolve,reject)=>{video.onseeked=()=>resolve();video.onerror=()=>reject(new Error('Native seek failed'));video.currentTime=t;});
      const x=(i%4)*400,y=Math.floor(i/4)*220;
      ctx.fillStyle='white';ctx.fillRect(x,y,400,220);ctx.fillStyle='black';ctx.font='14px sans-serif';ctx.fillText(`${key} ${t.toFixed(2)}s`,x+5,y+16);
      ctx.drawImage(video,0,750,500,250,x,y+20,400,200);
      samples.push({requested:t,currentTime:video.currentTime,readyState:video.readyState,videoWidth:video.videoWidth,videoHeight:video.videoHeight});
    }
    video.remove();return{data:canvas.toDataURL('image/png'),samples,duration:video.duration};
  },{src:`http://127.0.0.1:6206/${rel}`,start,key:v.key});
  const out=`images/v2/${v.key}-native-rapid-sheet.png`;
  await writeFile(path.join(root,out),Buffer.from(result.data.split(',')[1],'base64'));log.push({key:v.key,source:rel,output:out,start,duration:result.duration,samples:result.samples});
}}
await writeFile(path.join(root,'raw/native-rapid-frame-extraction-browser.json'),JSON.stringify(log,null,2));await b.close();process.stdout.write(JSON.stringify(log.map(x=>({key:x.key,frames:x.samples.length,start:x.start,duration:x.duration}))));
