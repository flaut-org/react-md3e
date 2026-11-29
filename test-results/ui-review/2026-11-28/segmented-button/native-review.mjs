import {spawnSync} from 'node:child_process';import{readFile,writeFile,readdir}from'node:fs/promises';import{fileURLToPath}from'node:url';import sharp from'sharp';
const dir=fileURLToPath(new URL('./',import.meta.url)),ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const plans={'chromium-expressive':[.68,.76,.88,1.12],'chromium-standard':[.70,.78,.90,1.12],'firefox-expressive':[.80,.88,1.00,1.18],'webkit-expressive':[.90,.98,1.10,1.30],'chromium-reduced':[.68,.80],'firefox-reduced':[.80,.94],'webkit-reduced':[.90,1.02]};
const index=[];
for(const[name,times]of Object.entries(plans)){
 const video=`videos/${name}/`+(await readdir(dir+`videos/${name}`))[0];
 for(const seconds of times){const frame=`native-frames/${name}-${seconds.toFixed(2)}.png`;const r=spawnSync(ff,['-y','-i',dir+video,'-ss',String(seconds),'-frames:v','1',dir+frame],{encoding:'utf8'});index.push({video,seconds,frame,exit:r.status});if(r.status)console.log(r.stderr.slice(-700));}
}
for(const[family,names,cols]of [['normal',Object.keys(plans).filter(n=>!n.includes('reduced')),4],['reduced',Object.keys(plans).filter(n=>n.includes('reduced')),2]]){
 const layers=[];
 for(const[row,name]of names.entries())for(const[col,t]of plans[name].entries()){
  const image=await sharp(dir+`native-frames/${name}-${t.toFixed(2)}.png`).extract({left:0,top:0,width:650,height:220}).toBuffer();
  layers.push({input:image,left:col*650,top:row*244+24});layers.push({input:Buffer.from(`<svg width="650" height="24"><rect width="650" height="24" fill="white"/><text x="8" y="17" font-size="14">${name} native video ${t.toFixed(2)}s</text></svg>`),left:col*650,top:row*244});
 }
 await sharp({create:{width:650*cols,height:244*names.length,channels:3,background:'white'}}).composite(layers).png().toFile(dir+`native-${family}-contact.png`);
}
await writeFile(dir+'native-frame-index.json',JSON.stringify(index,null,2));console.log('Extracted',index.length,'native frames');
