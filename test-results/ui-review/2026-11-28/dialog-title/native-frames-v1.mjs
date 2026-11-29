import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const out=path.resolve('test-results/ui-review/2026-11-28/dialog-title');
const audit=JSON.parse(await readFile(path.join(out,'raw','audit-v1.json'),'utf8'));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1280,height:800}});
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-title/harness-v1.html',{waitUntil:'networkidle'});
const output=[];
for(const motion of audit.motion) {
  const videoUrl=`http://127.0.0.1:6206/${path.relative(process.cwd(),motion.video)}`;
  const extracted=await page.evaluate(async({url})=>{
    const video=document.createElement('video');
    video.src=url;
    video.muted=true;
    await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=reject;});
    const duration=video.duration;
    const times=Array.from({length:25},(_,i)=>i*duration/25);
    const canvas=document.createElement('canvas');
    canvas.width=1280;canvas.height=1280;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#ffffff';ctx.fillRect(0,0,1280,1280);
    const signatures=[];
    for(const [i,time] of times.entries()) {
      video.currentTime=Math.max(0.001,Math.min(duration-0.02,time));
      await new Promise((resolve)=>{video.onseeked=resolve;});
      const x=(i%5)*256,y=Math.floor(i/5)*256;
      ctx.drawImage(video,x,y+16,256,240);
      ctx.fillStyle='#000000';ctx.font='12px monospace';ctx.fillText(`${time.toFixed(3)}s`,x+4,y+12);
      const pixels=ctx.getImageData(x,y+16,256,240).data;
      let sum=0;for(let p=0;p<pixels.length;p+=64)sum+=pixels[p];
      signatures.push({time,sum});
    }
    return {duration,times,signatures,png:canvas.toDataURL('image/png')};
  },{url:videoUrl});
  const imagePath=path.join(out,'images',`native-${motion.reducedMotion}-contact.png`);
  await writeFile(imagePath,Buffer.from(extracted.png.split(',')[1],'base64'));
  const {png,...metadata}=extracted;
  output.push({mode:motion.reducedMotion,video:motion.video,imagePath,...metadata});
}
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:3100/streaming',{waitUntil:'networkidle'});
await page.locator('[data-fixture="streaming-ready"]').getByRole('button',{name:'Open dark scoped dialog'}).click();
await page.getByRole('heading',{name:'Dark collection',exact:true}).waitFor();
await page.waitForTimeout(650);
const streaming={url:page.url(),aria:await page.getByRole('alertdialog').ariaSnapshot(),title:await page.getByRole('heading',{name:'Dark collection',exact:true}).evaluate(el=>({html:el.outerHTML,font:getComputedStyle(el).fontSize,color:getComputedStyle(el).color})),errors};
await page.screenshot({path:path.join(out,'images','chromium-next-streaming-title.png')});
await writeFile(path.join(out,'raw','native-frames-v1.json'),JSON.stringify({extractedAt:new Date().toISOString(),output,streaming},null,2));
console.log(JSON.stringify({output:output.map(row=>({mode:row.mode,duration:row.duration,imagePath:row.imagePath})),streaming},null,2));
await browser.close();
