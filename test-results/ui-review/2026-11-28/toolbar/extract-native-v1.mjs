import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
const root='test-results/ui-review/2026-11-28/toolbar';
const frameDir=root+'/native-frames-v1';await fs.mkdir(frameDir,{recursive:true});
const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const records=[];
for(const [name,times]of Object.entries({'embedded-expressive':[0.9,1.05,1.2,1.7,1.85,2.0],'fab-expressive':[0.9,1.05,1.12,1.22,1.75,1.9],'vertical-fab-expressive':[0.9,1.05,1.2,1.7,1.85,2.0],'fab-standard':[0.9,1.05,1.2,1.7,1.85,2.0],'fab-reduced':[0.9,1.05,1.2,1.7,1.85,2.0],'hide-start':[0.85,1.0,1.12,1.7,1.82,1.95],'hide-top':[0.85,1.0,1.12,1.7,1.82,1.95],'hide-bottom':[0.85,1.0,1.12,1.7,1.82,1.95],'hide-end':[0.85,1.0,1.12,1.7,1.82,1.95]})){
 const compose=[];
 for(const [i,t]of times.entries()){
  const frame=frameDir+'/'+name+'-'+t.toFixed(2)+'.png';execFileSync(ff,['-hide_banner','-loglevel','error','-ss',String(t),'-i',root+'/'+name+'.webm','-frames:v','1',frame]);
  const x=i%2*1000,y=Math.floor(i/2)*432;
  const label=Buffer.from(`<svg width="1000" height="32"><rect width="1000" height="32" fill="white"/><text x="12" y="22" font-family="sans-serif" font-size="17" fill="black">${name} / native t=${t.toFixed(2)}s / unscaled top400px of 1000x800</text></svg>`);
  compose.push({input:label,left:x,top:y},{input:await sharp(frame).extract({left:0,top:0,width:1000,height:400}).toBuffer(),left:x,top:y+32});
  records.push({video:root+'/'+name+'.webm',timeSeconds:t,frame,contact:root+'/'+name+'-native-contact.png'});
 }
 await sharp({create:{width:2000,height:1296,channels:3,background:'white'}}).composite(compose).png().toFile(root+'/'+name+'-native-contact.png');
}
await fs.writeFile(root+'/native-frame-extraction.json',JSON.stringify(records,null,2));console.log('Extracted '+records.length+' native frames into nine contacts');
