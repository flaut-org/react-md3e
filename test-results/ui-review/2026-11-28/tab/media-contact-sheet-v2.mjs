import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
const dir=path.resolve('test-results/ui-review/2026-11-28/tab');
const frameDir=path.join(dir,'native-frames');await mkdir(frameDir,{recursive:true});
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const rows=[];
for(const name of ['chromium','firefox','webkit']){
 const data=JSON.parse(await readFile(path.join(dir,`${name}-matrix.json`),'utf8'));
 for(const motion of ['normal','reduced'])rows.push({name:`${name}-${motion}`,video:data.observations[`${name}-${motion}`].video});
}
const control=JSON.parse(await readFile(path.join(dir,'chromium-reduced-control.json'),'utf8'));rows.push({name:'chromium-reduced-control',video:control.video});
const metadata=[];
for(const row of rows){
 const inputs=[];const frames=[];
 const times=[0.50,0.65,0.80,0.95,1.10,1.25,1.40,1.55,1.70,1.85,2.00,2.20,2.40,2.60];
 for(const [index,time] of times.entries()){
  const file=path.join(frameDir,`${row.name}-${String(index).padStart(2,'0')}.png`);
  execFileSync(ffmpeg,['-loglevel','error','-y','-ss',String(time),'-c:v','libvpx-vp9','-i',path.resolve(row.video),'-frames:v','1',file],{stdio:'pipe'});
  const crop=await sharp(file).extract({left:8,top:104,width:736,height:82}).png().toBuffer();
  const left=(index%2)*752;const top=Math.floor(index/2)*112;
  const label=Buffer.from(`<svg width="752" height="26"><rect width="752" height="26" fill="#fff"/><text x="8" y="18" font-size="13" font-family="Arial">${row.name} — native video seek ${time.toFixed(2)} s</text></svg>`);
  inputs.push({input:label,left,top},{input:crop,left:left+8,top:top+26});frames.push({time,file:path.relative(process.cwd(),file)});
 }
 const sheet=path.join(dir,`${row.name}-native-contact.png`);
 await sharp({create:{width:1504,height:Math.ceil(times.length/2)*112,channels:3,background:'#ddd'}}).composite(inputs).png().toFile(sheet);
 metadata.push({name:row.name,video:row.video,sheet:path.relative(process.cwd(),sheet),frames,crop:{left:8,top:104,width:736,height:82},note:'Individual seeks from original native WebM; no retiming, interpolation or altered content. Contact sheet uses unscaled crop at native resolution plus external labels.'});
}
await writeFile(path.join(dir,'native-frame-access.json'),JSON.stringify(metadata,null,2));console.log(metadata.map(m=>({name:m.name,sheet:m.sheet,frames:m.frames.length})));
