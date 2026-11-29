import {readdir,mkdir,writeFile}from'node:fs/promises';
import{spawnSync}from'node:child_process';
import sharp from'sharp';
const d=new URL('./',import.meta.url).pathname;
const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const decoded=[];
for(const file of (await readdir(d+'videos')).filter(f=>f.endsWith('.webm')).sort()){
 const key=file.replace('.webm','');const dir=d+'native-sequences/'+key;await mkdir(dir,{recursive:true});
 const p=spawnSync(ff,['-i',d+'videos/'+file,'-vf','crop=170:180:20:210,scale=255:270',dir+'/frame-%03d.png'],{encoding:'utf8'});
 await writeFile(dir+'/decode.log',p.stderr||'');
 if(p.status!==0)throw Error('Native decode failed: '+key);
 const files=(await readdir(dir)).filter(f=>f.endsWith('.png')).sort();decoded.push({key,frames:files.length,fps:25});
 // Initial transition plus later rapid-retarget frames; full decoded sequence retained.
 const indices=[12,14,16,17,18,19,20,21,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52].filter(i=>i<files.length);
 const layers=[];const cols=6,w=255,h=292;
 for(let n=0;n<indices.length;n++){
  const i=indices[n],x=n%cols*w,y=Math.floor(n/cols)*h;
  layers.push({input:dir+'/'+files[i],left:x,top:y+22});
  layers.push({input:Buffer.from(`<svg width="255" height="22"><rect width="255" height="22" fill="white"/><text x="4" y="16" font-size="12">frame${i+1} ${(i/25).toFixed(2)}s</text></svg>`),left:x,top:y});
 }
 await sharp({create:{width:cols*w,height:Math.ceil(indices.length/cols)*h,channels:3,background:'white'}}).composite(layers).png().toFile(d+key+'-native-contact.png');
}
await writeFile(d+'native-decoded.json',JSON.stringify(decoded,null,2));
