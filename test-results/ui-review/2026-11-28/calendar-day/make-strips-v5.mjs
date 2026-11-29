import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
const root=path.resolve('test-results/ui-review/2026-11-28/calendar-day');const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/calendar-day/';
const browser=await chromium.launch({headless:true});const page=await browser.newPage();await page.goto(base+'harness-v2.html');
for(const entry of [
 {out:'selection-normal-calendar-native-strip.png',title:'Calendar: normal selection / deselection',source:'chromium-normal-investigation-calendar-native-v4-sheet.png',frames:[64,65,66,70,77,80]},
 {out:'selection-reduced-calendar-native-strip.png',title:'Calendar: reduced motion control',source:'chromium-reduced-investigation-calendar-native-v4-sheet.png',frames:[64,66,70,78]},
 {out:'selection-normal-webkit-native-strip.png',title:'CalendarDay: normal motion (WebKit)',source:'webkit-normal-investigation-controlled-native-sheet.png',frames:[19,20,21,24,33,35]}
]){
 const data=await page.evaluate(async(e)=>{const img=new Image();img.src=e.base+e.source;await img.decode();const canvas=document.createElement('canvas');canvas.width=e.frames.length*150;canvas.height=190;const c=canvas.getContext('2d');c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='black';c.font='16px sans-serif';c.fillText(e.title,8,22);for(const [i,f]of e.frames.entries()){const sx=(f%10)*120,sy=Math.floor(f/10)*150;c.drawImage(img,sx,sy,120,150,i*150,35,120,150);}return canvas.toDataURL('image/png');},{...entry,base});
 await fs.writeFile(path.join(root,entry.out),Buffer.from(data.split(',')[1],'base64'));
}
await browser.close();
