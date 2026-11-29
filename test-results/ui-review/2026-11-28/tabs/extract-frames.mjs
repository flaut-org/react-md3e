import sharp from 'sharp';
import {execFileSync} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname),ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
await mkdir(path.join(dir,'native-frames'),{recursive:true});
const names=['chromium-expressive-no-preference','chromium-expressive-reduce','chromium-standard-no-preference','chromium-standard-reduce','firefox-expressive-no-preference','firefox-expressive-reduce','webkit-expressive-no-preference','webkit-expressive-reduce','control-chromium-primary-no-preference','control-chromium-primary-reduce','control-chromium-secondary-no-preference','control-chromium-secondary-reduce','control-firefox-secondary-no-preference','control-firefox-secondary-reduce','control-webkit-secondary-no-preference','control-webkit-secondary-reduce'];
const index=[];
for(const name of names){
 let times=name.includes('chromium')?[.8,.9,1.05,1.2]:[.95,1.05,1.18,1.32];
 if(!name.includes('no-preference')){times=name.includes('chromium')?[.75,.85,1,1.25]:[.85,1,1.15,1.35];}
 const layers=[],frames=[];
 for(const[i,t]of times.entries()){
  const file=`native-frames/${name}-${t.toFixed(2)}.png`;
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-ss',String(t),'-i',path.join(dir,'videos',`${name}.webm`),'-frames:v','1','-y',path.join(dir,file)]);
  const left=i%2*800,top=Math.floor(i/2)*490;
  const label=Buffer.from(`<svg width="800" height="30"><rect width="800" height="30" fill="#ddd"/><text x="8" y="20" font-size="14" fill="black">${name} | native t=${t.toFixed(2)}s</text></svg>`);
  layers.push({input:label,left,top},{input:path.join(dir,file),left,top:top+30});frames.push(file);
 }
 const contact=`images/native-${name}-contact.png`;
 await sharp({create:{width:1600,height:980,channels:3,background:'#ddd'}}).composite(layers).png().toFile(path.join(dir,contact));index.push({video:`videos/${name}.webm`,frames,contact});
}
await writeFile(path.join(dir,'raw/native-frame-index.json'),JSON.stringify(index,null,2));console.log(`${index.length} unscaled native-frame contacts generated`);
