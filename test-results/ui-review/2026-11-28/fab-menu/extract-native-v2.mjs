import { readFile, mkdir, readdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
const base=new URL('./',import.meta.url).pathname;
const data=JSON.parse(await readFile(`${base}investigation-results.json`,'utf8'));
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const manifest=[];
for(const row of data) {
  const dir=`${base}native-frames/${row.name}`;
  await mkdir(dir,{recursive:true});
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-i',row.videoPath,'-fps_mode','passthrough',`${dir}/frame-%03d.png`],{encoding:'utf8',stdio:['ignore','pipe','pipe']});
  const frames=(await readdir(dir)).filter(f=>f.endsWith('.png')).sort();
  const contacts=[];
  for(const phase of ['entry','exit']) {
    const selected=(phase==='entry'?[7,8,9,10,11,12,13,14,15,16,18,22,26,30,34,38]:[40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,72]).filter(i=>i<frames.length);
    const tiles=[];
    for(const [n,index] of selected.entries()) {
      const path=`${dir}/${frames[index]}`;
      const image=await sharp(path).extract({left:600,top:300,width:400,height:500}).resize(320,400).png().toBuffer();
      tiles.push({input:image,left:(n%4)*320,top:Math.floor(n/4)*424+24});
      const label=Buffer.from(`<svg width="320" height="24"><rect width="320" height="24" fill="white"/><text x="5" y="17" font-family="Arial" font-size="14">Native frame ${index+1}: ${row.engine} ${row.count}</text></svg>`);
      tiles.push({input:label,left:(n%4)*320,top:Math.floor(n/4)*424});
    }
    const contact=`${base}${row.name}-native-${phase}.png`;
    await sharp({create:{width:1280,height:Math.ceil(selected.length/4)*424,channels:3,background:'white'}}).composite(tiles).png().toFile(contact);
    contacts.push({phase,selected:selected.map(i=>`${dir}/${frames[i]}`),contact});
  }
  manifest.push({name:row.name,video:row.videoPath,frames:frames.length,contacts});
}
const tiles=[];
for(const [i,name] of ['theme-light-primary','theme-light-secondary','theme-light-tertiary','theme-dark-primary','theme-dark-secondary','theme-dark-tertiary'].entries()) {
  const buffer=await sharp(`${base}${name}.png`).extract({left:680,top:480,width:320,height:320}).png().toBuffer();
  tiles.push({input:buffer,left:(i%3)*320,top:Math.floor(i/3)*344+24});
  tiles.push({input:Buffer.from(`<svg width="320" height="24"><rect width="320" height="24" fill="white"/><text x="5" y="17" font-family="Arial" font-size="14">${name}</text></svg>`),left:(i%3)*320,top:Math.floor(i/3)*344});
}
await sharp({create:{width:960,height:688,channels:3,background:'white'}}).composite(tiles).png().toFile(`${base}theme-contact.png`);
await writeFile(`${base}native-manifest.json`,JSON.stringify(manifest,null,2));
console.log(manifest.map(x=>({name:x.name,frames:x.frames})));
