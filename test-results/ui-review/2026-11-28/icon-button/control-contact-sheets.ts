import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {chromium} from '@playwright/test';
const base=path.resolve('test-results/ui-review/2026-11-28/icon-button');const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1200,height:900}});const scans:any[]=[];
for(const engine of ['chromium','firefox','webkit']){
 const dir=path.join(base,engine,'native-control');const r=JSON.parse(await fs.readFile(path.join(dir,'results.json'),'utf8'));
 const command=spawnSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-loglevel','error','-i',r.video,'-vf','crop=220:100:20:200',path.join(dir,'frame-%03d.png')],{encoding:'utf8'});
 if(command.status!==0)throw new Error(command.stderr);
 const files=(await fs.readdir(dir)).filter(f=>/^frame-\d+\.png$/.test(f));const items=await Promise.all(files.map(async(f,i)=>({f,i,url:`data:image/png;base64,${(await fs.readFile(path.join(dir,f))).toString('base64')}`})));
 await page.setContent(`<html><head><style>body{margin:8px;font:11px sans-serif}main{display:grid;grid-template-columns:repeat(6,190px);gap:5px}figure{margin:0;border:1px solid #aaa}img{display:block;width:190px;height:86px}figcaption{height:18px}</style></head><body><h1>${engine}: screenshot-free control; native 25fps frames</h1><main>${items.map(x=>`<figure><img src="${x.url}"><figcaption>${x.i+1}; ~${(x.i/25).toFixed(2)}s</figcaption></figure>`).join('')}</main></body></html>`);
 const uniform=await page.locator('img').evaluateAll(async nodes=>{const results=[];for(const n of nodes){const img=n as HTMLImageElement;await img.decode();const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const ctx=canvas.getContext('2d')!;ctx.drawImage(img,0,0);const d=ctx.getImageData(0,0,canvas.width,canvas.height).data;let same=true;for(let i=4;i<d.length;i+=4){if(d[i]!==d[0]||d[i+1]!==d[1]||d[i+2]!==d[2]){same=false;break;}}results.push(same);}return results;});
 await page.screenshot({path:path.join(dir,'native-contact-sheet.png'),fullPage:true});scans.push({engine,frames:files.length,uniformFrames:uniform.flatMap((u,i)=>u?[i+1]:[])});
}
await fs.writeFile(path.join(base,'native-control-frame-scan.json'),JSON.stringify(scans,null,2));await browser.close();console.log(JSON.stringify(scans));
