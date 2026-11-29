import fs from 'node:fs/promises';
import sharp from 'sharp';
const dir='test-results/ui-review/2026-11-28/date-range-picker/native-frames';
for(const prefix of ['normal','reduced']){
 const files=(await fs.readdir(dir)).filter(f=>f.startsWith(prefix+'-')&&f.endsWith('.png')&&!f.includes('contact'));
 const composites=[];
 for(let i=0;i<files.length;i++){
  const buffer=await sharp(`${dir}/${files[i]}`).resize(480,333).png().toBuffer();
  const label=Buffer.from(`<svg width="480" height="25"><rect width="480" height="25" fill="white"/><text x="5" y="18" font-family="sans-serif" font-size="14">${files[i]}</text></svg>`);
  composites.push({input:buffer,left:(i%3)*480,top:Math.floor(i/3)*358+25},{input:label,left:(i%3)*480,top:Math.floor(i/3)*358});
 }
 await sharp({create:{width:1440,height:Math.ceil(files.length/3)*358,channels:3,background:'white'}}).composite(composites).png().toFile(`${dir}/${prefix}-native-contact.png`);
}
