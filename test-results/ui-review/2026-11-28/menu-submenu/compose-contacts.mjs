import sharp from 'sharp';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const dir=fileURLToPath(new URL('./artifacts/',import.meta.url));
const labelBuffer=(s)=>Buffer.from(`<svg width="500" height="30"><rect width="500" height="30" fill="white"/><text x="7" y="20" font-size="14" fill="black">${s}</text></svg>`);
async function sheet(out,files,native=false){const items=[];const cols=3;const tileH=native?340:350;for(let i=0;i<files.length;i++){const file=files[i];const buf=native?await sharp(dir+file).extract({left:155,top:155,width:500,height:310}).png().toBuffer():await sharp(dir+file).resize({width:495,height:320,fit:'inside'}).png().toBuffer();items.push({input:labelBuffer(file.split('/').at(-1)),left:(i%cols)*500,top:Math.floor(i/cols)*tileH});items.push({input:buf,left:(i%cols)*500,top:Math.floor(i/cols)*tileH+30});}await sharp({create:{width:1500,height:tileH*Math.ceil(files.length/cols),channels:3,background:'white'}}).composite(items).png().toFile(dir+out);}
for(const name of ['normal-targeted','standard-targeted','reduced'])await sheet(`${name}-native-contact.png`,Array.from({length:name==='reduced'?3:6},(_,i)=>`native-frames/${name}-${i}.png`),true);
await sheet('states-contact.png',['chromium-keyboard-complete.png','firefox-keyboard-complete.png','webkit-keyboard-complete.png','chromium-rtl-dark-vibrant.png','chromium-constrained.png','chromium-long-short.png','chromium-touch.png','chromium-forced-colors.png','chromium-nested.png']);
await sheet('anomalies-contact.png',['storybook-shift-tab-before.png','storybook-shift-tab-after.png','chromium-hover-preventOpen.png','chromium-hover-cancelOpen.png','chromium-container-earlyHost.png','chromium-container-late-attached.png']);
