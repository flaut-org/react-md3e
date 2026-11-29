import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';
const dir=fileURLToPath(new URL('./artifacts/',import.meta.url));
const frameDir=`${dir}contact-frames/`;await mkdir(frameDir,{recursive:true});
const data=JSON.parse(await readFile(new URL('./artifacts/motion-native-v1.json',import.meta.url),'utf8'));
const browser=await chromium.launch({headless:true});const output=[];
try{const page=await browser.newPage();await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/harness.html');
 for(const row of data.runs){
  execFileSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-loglevel','error','-i',row.videoPath,'-vf','crop=420:170:16:16','-frames:v','50',`${frameDir}${row.label}-%03d.png`]);
  const url=await page.evaluate(async(label)=>{const c=document.createElement('canvas');c.width=2100;c.height=1960;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#000';ctx.font='20px sans-serif';ctx.fillText(`${label} — native 25fps; crop x16 y16, 420×170; no pixel rescaling`,8,24);for(let i=0;i<50;i++){const img=new Image();img.src=`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/search-bar/artifacts/contact-frames/${label}-${String(i+1).padStart(3,'0')}.png`;await img.decode();const x=(i%5)*420;const y=40+Math.floor(i/5)*192;ctx.fillStyle='#000';ctx.font='14px sans-serif';ctx.fillText(`native t≈${(i/25).toFixed(2)}s`,x+4,y+15);ctx.drawImage(img,x,y+20);}return c.toDataURL('image/png');},row.label);
  const file=`${row.label}-native-contact.png`;await writeFile(`${dir}${file}`,Buffer.from(url.split(',')[1],'base64'));output.push({label:row.label,contact:`artifacts/${file}`,sourceVideo:row.videoPath,frameCount:50,nativeFrameCadenceMs:40,limitation:'Video wall-clock seek offsets in native-frames-index are approximate; this sheet preserves sequential frame order and actual paint states without action alignment inference.'});console.log(file);
 }
}finally{await browser.close();}
await writeFile(new URL('./artifacts/native-contact-index.json',import.meta.url),JSON.stringify(output,null,2));
