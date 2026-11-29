import sharp from 'sharp';
import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/navigation-rail/artifacts/native-v1';
const m=JSON.parse(await readFile(dir+'/manifest.json','utf8'));
const groups=[...new Set(m.frames.map(f=>f.group))],sheets=[];
for(const group of groups){
 const fs=m.frames.filter(f=>f.group===group);const columns=group==='intrinsic'?4:group==='touch'?4:3,width=280,height=group==='touch'?502:210,label=44;
 const composites=[];
 for(let i=0;i<fs.length;i++){
  const f=fs[i],r=Math.floor(i/columns),c=i%columns;
  const labelText=f.label.replaceAll('&','&amp;').replaceAll('<','&lt;');
  const parts=labelText.split(' | ');
  const tag=parts[0].replace('no-preference','normal').replace('chromium-','Cr ').replace('firefox-','FF ').replace('webkit-','WK ').replace('standard-expressive','standard exp').replace('modal-expressive','modal exp');
  const svg=Buffer.from(`<svg width="${width}" height="${label}"><rect width="100%" height="100%" fill="white"/><text x="4" y="14" font-family="Arial" font-size="11" fill="black">${tag}</text><text x="4" y="30" font-family="Arial" font-size="11" fill="black">${parts[1]}</text></svg>`);
  composites.push({input:svg,left:c*width,top:r*(height+label)});
  composites.push({input:await sharp(f.path).resize(width,height,{fit:'contain',background:'#ddd'}).png().toBuffer(),left:c*width,top:r*(height+label)+label});
 }
 const path=dir+'/sheet-'+group+'.png';await sharp({create:{width:columns*width,height:Math.ceil(fs.length/columns)*(height+label),channels:3,background:'#ddd'}}).composite(composites).png().toFile(path);sheets.push({group,path,frames:fs.map(f=>f.path)});
}
await writeFile(dir+'/sheets.json',JSON.stringify(sheets,null,2));console.log(sheets.map(s=>s.path).join('\n'));
