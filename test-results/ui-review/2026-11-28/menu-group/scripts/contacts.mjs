import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const root=new URL('../',import.meta.url).pathname;
const browser=await chromium.launch();
try{
 async function sheet(items,name,columns=3,width=400){
  const page=await browser.newPage({viewport:{width:columns*width,height:700},deviceScaleFactor:1});
  const tiles=await Promise.all(items.map(async([path,label])=>`<figure><figcaption>${label}</figcaption><img src="data:image/png;base64,${(await readFile(root+path)).toString('base64')}"></figure>`));
  await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(${columns},${width}px);font:14px Arial;background:#ddd}figure{margin:0;padding:4px;border:1px solid #888;box-sizing:border-box;background:white}figcaption{height:24px}img{display:block;width:100%;height:auto}</style>${tiles.join('')}`);await page.evaluate(()=>Promise.all([...document.images].map(x=>x.decode())));await page.screenshot({path:root+`artifacts/${name}.png`,fullPage:true});await page.close();
 }
 await sheet(['grouped','standard','single','zero','dark-rtl','forced'].map(x=>[`artifacts/chromium-${x}.png`,x]),'contact-states');
 await sheet(['chromium','firefox','webkit'].map(x=>[`artifacts/${x}-hidden.png`,`${x}: hidden group stays visible`]),'contact-hidden');
 await sheet(['long-enlarged','long-rtl-short','resize'].map(x=>[`artifacts/chromium-${x}.png`,x]),'contact-boundaries',3,360);
 const frames=JSON.parse(await readFile(root+'artifacts/native-frame-index.json','utf8'));
 for(const mode of ['no-preference','reduce'])await sheet(frames.filter(x=>x.mode===mode).map(x=>[x.path,x.label]),`contact-motion-${mode}`,mode==='reduce'?3:5,320);
}finally{await browser.close();}
