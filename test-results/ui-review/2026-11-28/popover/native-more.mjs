import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const run=promisify(execFile), dir=new URL('./',import.meta.url).pathname;
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
for(const [engine,mode,times] of [['webkit','no-preference',[1.04,1.08,1.12,1.16,1.20,1.24]],['webkit','reduce',[1.08,1.20,1.40]],['firefox','no-preference',[1.00,1.04,1.08,1.12,1.16,1.20]]]){
 const pieces=[];
 for(const [i,t] of times.entries()){
  const file=`${dir}/native-frames/${engine}-${mode}-${t.toFixed(2)}-detail.png`;
  await run(ffmpeg,['-loglevel','error','-ss',String(t),'-i',`${dir}/videos/${engine}-${mode}.webm`,'-frames:v','1','-y',file]);
  const crop=await sharp(file).extract({left:150,top:270,width:380,height:220}).png().toBuffer();
  const label=Buffer.from(`<svg width="380" height="24"><rect width="380" height="24" fill="white"/><text x="4" y="17" font-size="14">${engine} ${mode} native ${t.toFixed(2)}s</text></svg>`);
  const tile=await sharp({create:{width:380,height:244,channels:4,background:'white'}}).composite([{input:label,left:0,top:0},{input:crop,left:0,top:24}]).png().toBuffer();
  pieces.push({input:tile,left:(i%3)*380,top:Math.floor(i/3)*244});
 }
 await sharp({create:{width:1140,height:Math.ceil(times.length/3)*244,channels:4,background:'white'}}).composite(pieces).png().toFile(`${dir}/images/${engine}-${mode}-native-detail.png`);
}
for(const engine of ['chromium','firefox','webkit']){
 const pieces=[]; const times=[0.60,0.76,0.84,0.92,1.00,1.08,1.20,1.40,1.80];
 for(const [i,t]of times.entries()){
  const file=`${dir}/native-frames/${engine}-standard-edge-${t.toFixed(2)}.png`;
  await run(ffmpeg,['-loglevel','error','-ss',String(t),'-i',`${dir}/videos/${engine}-standard-edge.webm`,'-frames:v','1','-y',file]);
  const raw=await sharp(file).png().toBuffer();
  const label=Buffer.from(`<svg width="360" height="24"><rect width="360" height="24" fill="white"/><text x="4" y="17" font-size="14">${engine} standard edge ${t.toFixed(2)}s</text></svg>`);
  const tile=await sharp({create:{width:360,height:504,channels:4,background:'white'}}).composite([{input:label,left:0,top:0},{input:raw,left:0,top:24}]).png().toBuffer();
  pieces.push({input:tile,left:(i%3)*360,top:Math.floor(i/3)*504});
 }
 await sharp({create:{width:1080,height:1512,channels:4,background:'white'}}).composite(pieces).png().toFile(`${dir}/images/${engine}-standard-edge-native-contact.png`);
}
await writeFile(`${dir}/raw/native-more-metadata.json`,JSON.stringify({at:new Date().toISOString(),note:'Additional native-frame timing selected after seeing first contacts; criteria unchanged. Full original native frames retained; labelled unscaled crops for large desktop, full 360x480 for edge.'},null,2));
