import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const dir=path.dirname(new URL(import.meta.url).pathname);
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const audit=JSON.parse(await readFile(path.join(dir,'raw/audit-results.json'),'utf8'));
const metadata=[];
for(const row of audit.motion){
  const name=`${row.engine}-${row.scheme}-${row.reducedMotion}`;
  const video=path.join(dir,'videos',`${name}.webm`);
  let info;
  try{execFileSync(ffmpeg,['-hide_banner','-i',video],{encoding:'utf8'});}catch(error){info=String(error.stderr);}
  const m=info.match(/Duration: (\d+):(\d+):([\d.]+)/);
  if(!m)throw new Error(`No duration ${name}`);
  const duration=Number(m[1])*3600+Number(m[2])*60+Number(m[3]);
  const times=Array.from({length:12},(_,i)=>Math.max(0,duration-1.4+i*.1));
  const framesDir=path.join(dir,'images','native',name);await mkdir(framesDir,{recursive:true});
  const composite=[];
  for(const [i,time] of times.entries()){
    const frame=path.join(framesDir,`frame-${String(i).padStart(2,'0')}.png`);
    execFileSync(ffmpeg,['-v','error','-ss',time.toFixed(3),'-i',video,'-frames:v','1','-y',frame]);
    const crop=await sharp(frame).extract({left:0,top:65,width:900,height:190}).png().toBuffer();
    const col=i%2,y=Math.floor(i/2)*220;
    const title=Buffer.from(`<svg width="900" height="30"><rect width="900" height="30" fill="white"/><text x="10" y="21" font-size="16" fill="black">${name}: native video t=${time.toFixed(2)}s</text></svg>`);
    composite.push({input:title,left:col*900,top:y},{input:crop,left:col*900,top:y+30});
  }
  const output=path.join(dir,'images',`${name}-native-contact.png`);
  await sharp({create:{width:1800,height:1320,channels:4,background:'white'}}).composite(composite).png().toFile(output);
  metadata.push({name,video:row.videoPath,duration,times,contactSheet:path.relative(process.cwd(),output),note:'Unaltered native frames, cropped to row+panel region; real-clock screenshot-free control actions precede final image. t is clip time; no subframe/continuous certainty.'});
}
await writeFile(path.join(dir,'raw/native-contact-metadata.json'),JSON.stringify(metadata,null,2));
console.log(JSON.stringify(metadata.map(m=>({name:m.name,duration:m.duration,contactSheet:m.contactSheet})),null,2));
