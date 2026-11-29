import { spawnSync, execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import sharp from 'sharp';
const dir='test-results/ui-review/2026-11-28/date-range-picker';const ff='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';await fs.mkdir(`${dir}/clean-native-frames`,{recursive:true});
const rows=JSON.parse(await fs.readFile(`${dir}/clean-motion-summary.json`,'utf8'));
for(const mode of['no-preference','reduce']){
 const video=`${dir}/clean-${mode}-native.webm`;const probe=spawnSync(ff,['-hide_banner','-i',video],{encoding:'utf8'});await fs.writeFile(`${dir}/clean-native-frames/${mode}-probe.txt`,probe.stderr);
 const origin=new Date(probe.stderr.match(/creation_time\s+: ([^\n]+)/)[1].trim()).getTime();
 const files=[];for(const phase of['entry','input','window','exit']){const action=rows.find(r=>r.reducedMotion===mode&&r.name===phase);const offset=(new Date(action.wall).getTime()-origin)/1000;for(const delta of[.12,.24,.36]){const file=`${mode}-${phase}-${delta.toFixed(2)}.png`;execFileSync(ff,['-hide_banner','-loglevel','error','-ss',String(offset+delta),'-i',video,'-frames:v','1',`${dir}/clean-native-frames/${file}`]);files.push(file);}}
 const comp=[];for(let i=0;i<files.length;i++){const im=await sharp(`${dir}/clean-native-frames/${files[i]}`).resize(480,333).png().toBuffer();const label=Buffer.from(`<svg width="480" height="25"><rect width="480" height="25" fill="white"/><text x="5" y="18" font-family="sans-serif" font-size="13">${files[i]}</text></svg>`);comp.push({input:im,left:(i%3)*480,top:Math.floor(i/3)*358+25},{input:label,left:(i%3)*480,top:Math.floor(i/3)*358});}await sharp({create:{width:1440,height:Math.ceil(files.length/3)*358,channels:3,background:'white'}}).composite(comp).png().toFile(`${dir}/clean-native-frames/${mode}-contact.png`);
}
