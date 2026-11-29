import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const out=path.join(dir,'native-frames');await mkdir(out,{recursive:true});
const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const index=[];
for(const type of ['normal','reduced']){
  const timeline=JSON.parse(await readFile(path.join(dir,'motion-clean',`${type}-video-timeline.json`),'utf8'));
  for(const second of [.48,.56,.64,.72,.88,1.05,1.72,1.88,3.18,3.38]){
    const name=`${type}-${second.toFixed(2)}.png`;
    execFileSync(ff,['-y','-ss',String(second),'-i',timeline.videoPath,'-frames:v','1',path.join(out,name)],{stdio:'pipe'});
    index.push({file:`native-frames/${name}`,source:timeline.videoPath,seekSeconds:second,note:'Decoded retained native VP9 video frame, no animation/style/clock modification. Video offset includes startup, not exact rAF synchronization.'});
  }
}
await writeFile(path.join(out,'index.json'),JSON.stringify(index,null,2));
const groups={
  'native-normal-contact.png':['0.48','0.56','0.64','0.72','0.88','1.05'].map(t=>`native-frames/normal-${t}.png`),
  'native-reduced-contact.png':['0.48','0.56','0.64','0.72','0.88','1.05'].map(t=>`native-frames/reduced-${t}.png`),
  'native-mode-exit-contact.png':['normal','reduced'].flatMap(m=>['1.72','1.88','3.38'].map(t=>`native-frames/${m}-${t}.png`)),
  'integration-contact.png':['nested-docked.png','constrained-docked.png','firefox-modal.png','webkit-modal.png','boundary.png','production-next.png'],
  'cross-compact-contact.png':['compact-chromium.png','compact-firefox.png','compact-webkit.png'],
};
const browser=await chromium.launch({headless:true});
const p=await browser.newPage();await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness-v4.html');
for(const [name,files] of Object.entries(groups)){
  const data=await p.evaluate(async files=>{
    const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=Math.ceil(files.length/2)*477;
    const c=canvas.getContext('2d');c.fillStyle='#e5e5e5';c.fillRect(0,0,canvas.width,canvas.height);c.font='16px monospace';
    for(let i=0;i<files.length;i++){
      const img=new Image();img.src=new URL(files[i],location.href).href;await img.decode();
      const scale=Math.min(640/img.width,450/img.height),w=img.width*scale,h=img.height*scale,x=(i%2)*640,y=Math.floor(i/2)*477;
      c.drawImage(img,x+(640-w)/2,y+25,w,h);c.fillStyle='black';c.fillText(files[i],x+8,y+18);
    }
    return canvas.toDataURL('image/png').split(',')[1];
  },files);
  await writeFile(path.join(dir,name),Buffer.from(data,'base64'));
}
await browser.close();console.log('20 native frames and five labelled contact sheets');
