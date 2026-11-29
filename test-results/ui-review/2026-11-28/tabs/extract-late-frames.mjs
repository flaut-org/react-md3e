import sharp from'sharp';import{execFileSync}from'node:child_process';import{writeFile}from'node:fs/promises';import path from'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',index=[];
for(const[name,times,label]of[
 ['control-webkit-secondary-no-preference',[1.32,1.42,1.5,1.65],'webkit-secondary-peak'],
 ['chromium-expressive-no-preference',[1.6,1.8,2,2.2],'chromium-interruption'],
 ['firefox-expressive-no-preference',[1.6,1.8,2,2.2],'firefox-interruption'],
 ['webkit-expressive-no-preference',[1.6,1.8,2,2.2],'webkit-interruption'],
]){
 const layers=[],frames=[];
 for(const[i,t]of times.entries()){
  const file=`native-frames/${label}-${t.toFixed(2)}.png`;execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-ss',String(t),'-i',path.join(dir,'videos',`${name}.webm`),'-frames:v','1','-y',path.join(dir,file)]);
  const left=i%2*800,top=Math.floor(i/2)*490;const svg=Buffer.from(`<svg width="800" height="30"><rect width="800" height="30" fill="#ddd"/><text x="8" y="20" font-size="14">${name} native t=${t.toFixed(2)}s</text></svg>`);layers.push({input:svg,left,top},{input:path.join(dir,file),left,top:top+30});frames.push(file);
 }
 const contact=`images/native-${label}-contact.png`;await sharp({create:{width:1600,height:980,channels:3,background:'#ddd'}}).composite(layers).png().toFile(path.join(dir,contact));index.push({video:`videos/${name}.webm`,frames,contact});
}
await writeFile(path.join(dir,'raw/late-frame-index.json'),JSON.stringify(index,null,2));
