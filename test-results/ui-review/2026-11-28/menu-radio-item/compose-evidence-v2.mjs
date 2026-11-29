import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const dir=new URL('.',import.meta.url);await mkdir(new URL('native-frames/',dir),{recursive:true});
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const label=(text,width)=>Buffer.from(`<svg width="${width}" height="28"><rect width="100%" height="100%" fill="#eee"/><text x="8" y="20" font-size="15" font-family="Arial">${text}</text></svg>`);
const log=[];
for(const engine of ['chromium','firefox','webkit']){
  const entries=[['initial',{left:0,top:115,width:310,height:390}],['keyboard-focus',{left:0,top:115,width:310,height:390}],['rtl-dark-vibrant',{left:700,top:115,width:300,height:390}],['forced-colors',{left:0,top:115,width:310,height:390}],['narrow-large-text',{left:0,top:100,width:310,height:460}],['resized-short',{left:0,top:0,width:310,height:320}]];
  const pieces=[];let height=0;
  for(let i=0;i<entries.length;i++){
    const [slug,box]=entries[i];const file=new URL(`images/${engine}-${slug}.png`,dir);const crop=await sharp(file.pathname).extract(box).png().toBuffer();const column=i%3,row=Math.floor(i/3);const y=row*520;pieces.push({input:label(`${engine}: ${slug}`,320),left:column*320,top:y});pieces.push({input:crop,left:column*320,top:y+28});height=Math.max(height,y+520);
  }
  const dest=new URL(`images/${engine}-visual-contact.png`,dir);await sharp({create:{width:960,height,channels:4,background:'#fff'}}).composite(pieces).png().toFile(dest.pathname);log.push({contact:`images/${engine}-visual-contact.png`,represents:entries.map(([slug])=>`images/${engine}-${slug}.png`)});
}
const motion=JSON.parse(await readFile(new URL('motion-results-v2.json',dir),'utf8'));
for(const run of motion.runs){
  const prefix=`${run.browser}-${run.mode}`;const times=run.mode.startsWith('reduce')?[0.32,0.48,0.64,1.60]:[0.32,0.40,0.48,0.56,0.64,0.72,1.52,1.64];const pieces=[];
  for(let i=0;i<times.length;i++){
    const time=times[i];const filename=`${prefix}-${time.toFixed(2)}.png`;const dest=new URL(`native-frames/${filename}`,dir);const result=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss',String(time),'-c:v','libvpx-vp9','-i',new URL(run.video,dir).pathname,'-frames:v','1',dest.pathname],{encoding:'utf8'});if(result.status!==0)throw Error(result.stderr);
    const crop=await sharp(dest.pathname).extract({left:0,top:110,width:300,height:270}).png().toBuffer();const x=(i%4)*300,y=Math.floor(i/4)*305;pieces.push({input:label(`${prefix} t=${time}s`,300),left:x,top:y});pieces.push({input:crop,left:x,top:y+28});
  }
  const contact=`images/${prefix}-native-contact.png`;await sharp({create:{width:1200,height:Math.ceil(times.length/4)*305,channels:4,background:'#fff'}}).composite(pieces).png().toFile(new URL(contact,dir).pathname);log.push({contact,represents:times.map(t=>`native-frames/${prefix}-${t.toFixed(2)}.png`),note:'Native decoded video frame crops at original scale, labelled; no simulated animation or time fixture.'});
}
await writeFile(new URL('contact-provenance.json',dir),JSON.stringify(log,null,2));console.log(log.map(x=>x.contact).join('\n'));
