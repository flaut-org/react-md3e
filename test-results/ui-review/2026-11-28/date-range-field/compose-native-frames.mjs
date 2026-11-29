import sharp from 'sharp';
import {readFile,writeFile} from 'node:fs/promises';
const d='test-results/ui-review/2026-11-28/date-range-field';
const names=['motion-outlined-no-preference','motion-filled-no-preference','motion-outlined-reduce','motion-filled-reduce'];
const layers=[];
for(const [r,name] of names.entries()){
 for(let i=0;i<5;i++){
 const x=(i%3)*620,y=r*460+Math.floor(i/3)*220+30;
 layers.push({input:await sharp(`${d}/native-frames/${name}-${i}.png`).extract({left:0,top:105,width:620,height:180}).png().toBuffer(),left:x,top:y});
 const svg=`<svg width="620" height="28"><rect width="620" height="28" fill="white"/><text x="8" y="20" font-size="16" fill="black">${name} | native frame ${i}</text></svg>`;layers.push({input:Buffer.from(svg),left:x,top:y-28});
 }
}
await sharp({create:{width:1860,height:1840,channels:3,background:'white'}}).composite(layers).png().toFile(`${d}/native-motion-contact.png`);
