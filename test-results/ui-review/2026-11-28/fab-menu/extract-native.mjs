import { readFile, mkdir, readdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
const base=new URL('./',import.meta.url).pathname;
const data=JSON.parse(await readFile(`${base}investigation-results.json`,'utf8'));
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1011/ffmpeg-mac';
const manifest=[];
for(const row of data) {
  const dir=`${base}native-frames/${row.name}`;
  await mkdir(dir,{recursive:true});
  const output=execFileSync(ffmpeg,['-hide_banner','-loglevel','info','-i',row.videoPath,'-t','1.8','-vsync','0',`${dir}/frame-%03d.png`],{encoding:'utf8',stdio:['ignore','pipe','pipe']});
  const frames=(await readdir(dir)).filter(f=>f.endsWith('.png')).sort();
  const selected=[7,8,9,10,11,12,13,14,15,16,18,22,26,30,34,38].filter(i=>i<frames.length);
  const tiles=[];
  for(const [n,index] of selected.entries()) {
    const path=`${dir}/${frames[index]}`;
    const image=await sharp(path).extract({left:600,top:300,width:400,height:500}).resize(320,400).png().toBuffer();
    tiles.push({input:image,left:(n%4)*320,top:Math.floor(n/4)*424+24});
    const label=Buffer.from(`<svg width="320" height="24"><rect width="320" height="24" fill="white"/><text x="5" y="17" font-family="Arial" font-size="14">Native frame ${index+1}: ${row.engine} ${row.count}</text></svg>`);
    tiles.push({input:label,left:(n%4)*320,top:Math.floor(n/4)*424});
  }
  const contact=`${base}${row.name}-native-contact.png`;
  await sharp({create:{width:1280,height:Math.ceil(selected.length/4)*424,channels:3,background:'white'}}).composite(tiles).png().toFile(contact);
  manifest.push({name:row.name,video:row.videoPath,frames:frames.length,selected:selected.map(i=>`${dir}/${frames[i]}`),contact,ffmpegOutput:output});
}
await writeFile(`${base}native-manifest.json`,JSON.stringify(manifest,null,2));
console.log(manifest.map(x=>({name:x.name,frames:x.frames,contact:x.contact})));
