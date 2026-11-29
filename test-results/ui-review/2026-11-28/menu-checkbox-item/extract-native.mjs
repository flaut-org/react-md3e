import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from '@playwright/test';
const root=new URL('./',import.meta.url);const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const metadata=JSON.parse(await readFile(new URL('motion-touch-v2-results.json',root),'utf8'));const selected=[];
for(const [motion,phase,offsets]of [['no-preference','opening',[60,100,160]],['no-preference','closing',[50,100]],['reduce','opening',[100]]]){
const rec=metadata.records.find(x=>x.reducedMotion===motion&&x.phase===phase);
for(const offset of offsets){const name=`native-frame-${motion}-${phase}-${offset}.png`;const time=(rec.actionVideoMs+offset)/1000;execFileSync(ffmpeg,['-y','-ss',String(time),'-i',rec.video,'-frames:v','1',new URL(`artifacts/${name}`,root).pathname],{stdio:'pipe'});selected.push({name,time,phase,motion,offset});}}
await writeFile(new URL('native-frames-metadata.json',root),JSON.stringify(selected,null,2));
const html=`<!doctype html><html><style>body{font:16px sans-serif;margin:10px;background:#eee}.grid{display:grid;grid-template-columns:repeat(3,340px);gap:12px}.crop{width:340px;height:350px;overflow:hidden;position:relative;background:white}.crop img{position:absolute;left:0;top:-90px;max-width:none;width:1000px;height:900px}p{margin:4px;background:white}</style><body><h1>MenuCheckboxItem native video frames</h1><p>Native pixel crops; source videos and full PNGs retained. Times are clip-relative.</p><div class="grid">${selected.map(x=>`<div><p>${x.motion} ${x.phase} +${x.offset}ms<br>clip ${x.time.toFixed(3)}s</p><div class="crop"><img src="artifacts/${x.name}"></div></div>`).join('')}</div></body></html>`;
await writeFile(new URL('native-contact.html',root),html);
const browser=await chromium.launch();try{const page=await browser.newPage({viewport:{width:1080,height:930}});await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-checkbox-item/native-contact.html');await page.locator('img').last().waitFor();await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));await page.screenshot({path:new URL('artifacts/native-motion-contact.png',root).pathname,fullPage:true});}finally{await browser.close();}
console.log(JSON.stringify(selected,null,2));
