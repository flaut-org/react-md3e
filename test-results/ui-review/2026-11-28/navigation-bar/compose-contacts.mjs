import {chromium} from '@playwright/test';
import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/navigation-bar';const manifest=JSON.parse(await readFile(dir+'/native-frames-manifest.json','utf8'));const browser=await chromium.launch();const page=await browser.newPage();
async function compose(name,tiles,width,height){const inputs=[];for(const tile of tiles){inputs.push({...tile,data:'data:image/png;base64,'+(await readFile(tile.path)).toString('base64')});}const url=await page.evaluate(async({inputs,width,height})=>{const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,width,height);ctx.font='14px sans-serif';ctx.fillStyle='black';for(const t of inputs){const img=new Image();img.src=t.data;await img.decode();ctx.fillText(t.label,t.x+8,t.y+16);if(t.crop){ctx.drawImage(img,...t.crop,t.x,t.y+23,t.crop[2],t.crop[3])}else{const factor=Math.min(t.maxWidth/img.width,t.maxHeight/img.height);ctx.drawImage(img,t.x,t.y+23,img.width*factor,img.height*factor)}}return canvas.toDataURL('image/png')},{inputs,width,height});await writeFile(dir+'/artifacts/'+name+'.png',Buffer.from(url.split(',')[1],'base64'));}
try{
for(const engine of ['chromium','firefox','webkit']){
 for(const mode of ['normal','reduced']){
 const rows=manifest.filter(r=>r.browser===engine&&r.mode===mode&&!r.error);await compose(`${engine}-${mode}-native-contact`,rows.map((r,i)=>({path:r.path,label:`${engine} ${mode}: native video ${r.time.toFixed(2)}s`,x:(i%2)*800,y:Math.floor(i/2)*140,crop:[0,82,800,110]})),1600,1120);
 }
 const names=['storybook-flexible','baseline320','text2top','text2inline','darkRtl','keyboard-focus','dialog-integration','forced-colors'];await compose(`${engine}-static-contact`,names.map((s,i)=>({path:`${dir}/artifacts/${engine}-${s}.png`,label:`${engine}: ${s}`,x:(i%2)*800,y:Math.floor(i/2)*470,maxWidth:790,maxHeight:440})),1600,1880);
}
await compose('overflow-comparison-contact',['inline-long-ltr','inline-long-rtl','auto-five-scaled'].flatMap((s,i)=>['home-unreachable','safe-center-control'].map((suffix,col)=>({path:`${dir}/artifacts/chromium-${s}-${suffix}.png`,label:`Chromium ${s}: ${suffix}`,x:col*600,y:i*300,crop:[0,20,s==='auto-five-scaled'?600:390,250]}))),1200,900);
}finally{await browser.close()}
console.log('Wrote 10 contact sheets from retained screenshots/native decoded frames.');
