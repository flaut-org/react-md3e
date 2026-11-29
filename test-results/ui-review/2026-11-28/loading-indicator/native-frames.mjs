import sharp from 'sharp';
import {spawnSync} from 'node:child_process';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';await mkdir(path.join(dir,'native-frames'),{recursive:true});
const times=[.4,.95,1.5,2.05,2.6,3.15,3.7,4.25,4.8,5.35,5.9,6.45,7,7.55,8.1,9.2];const records=[];
for(const name of ['chromium','firefox','webkit']){
 const tiles=[];for(const [i,t] of times.entries()){
 const output=path.join(dir,'native-frames',`${name}-${i}.png`);const result=spawnSync(ffmpeg,['-y','-ss',String(t),'-i',path.join(dir,`${name}-motion.webm`),'-frames:v','1',output],{encoding:'utf8'});if(result.status!==0){records.push({name,time:t,error:result.stderr});continue;}
 const original=await sharp(output).extract({left:24,top:64,width:208,height:210}).png().toBuffer();const label=Buffer.from(`<svg width="208" height="24"><rect width="208" height="24" fill="white"/><text x="8" y="17" font-size="13" font-family="Arial">${name} · native ${t.toFixed(2)}s</text></svg>`);const tile=await sharp({create:{width:208,height:234,channels:3,background:'white'}}).composite([{input:label,top:0,left:0},{input:original,top:24,left:0}]).png().toBuffer();tiles.push({input:tile,left:i%4*208,top:Math.floor(i/4)*234});records.push({name,time:t,path:path.relative(process.cwd(),output)});
 }
 await sharp({create:{width:832,height:936,channels:3,background:'white'}}).composite(tiles).png().toFile(path.join(dir,`${name}-native-contact.png`));
}
await writeFile(path.join(dir,'native-frame-index.json'),JSON.stringify({createdAt:new Date().toISOString(),method:'Exact ffmpeg native video seeks, no timing/pose alteration; crops and labels only in contact sheets',frames:records},null,2));console.log('Extracted native contacts',records.length);
