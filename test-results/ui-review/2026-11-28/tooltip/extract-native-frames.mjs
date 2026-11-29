import {readdir,mkdir,writeFile,unlink} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import sharp from 'sharp';
const root='test-results/ui-review/2026-11-28/tooltip/motion';const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';const manifest=[];
for(const entry of await readdir(root,{withFileTypes:true})){
 if(!entry.isDirectory())continue;
 const folder=path.join(root,entry.name);const files=await readdir(folder);const clip=files.find(f=>f.endsWith('.webm'));if(!clip)continue;
 const raw=path.join(folder,'native-frames');await mkdir(raw,{recursive:true});const proc=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-i',path.join(folder,clip),path.join(raw,'frame-%03d.png')],{encoding:'utf8'});if(proc.status!==0){manifest.push({folder,error:proc.stderr});continue;}
 const frames=(await readdir(raw)).filter(f=>f.endsWith('.png')).sort();const indices=[...new Set([.17,.23,.27,.31,.36,.58,.66,.73].map(f=>Math.min(frames.length-1,Math.max(0,Math.floor(frames.length*f)))))];const inputs=[];const selected=[];
 for(const [i,index] of indices.entries()){
  const file=path.join(raw,frames[index]);const input=await sharp(file).resize(320,240).png().toBuffer();const col=i%4,row=Math.floor(i/4);inputs.push({input,left:col*320,top:row*264+24});
  const label=Buffer.from(`<svg width="320" height="24"><rect width="320" height="24" fill="white"/><text x="4" y="17" font-family="sans-serif" font-size="13">Native frame ${index+1}/${frames.length}</text></svg>`);inputs.push({input:label,left:col*320,top:row*264});selected.push(file);
 }
 const contactSheet=path.join(folder,'native-contact-sheet.png');await sharp({create:{width:1280,height:528,channels:3,background:'white'}}).composite(inputs).png().toFile(contactSheet);
 for(const frame of frames){const file=path.join(raw,frame);if(!selected.includes(file))await unlink(file);}
 manifest.push({folder,clip:path.join(folder,clip),nativeFrameCount:frames.length,selected,contactSheet});
}
await writeFile('test-results/ui-review/2026-11-28/tooltip/native-frames-manifest.json',JSON.stringify(manifest,null,2));
