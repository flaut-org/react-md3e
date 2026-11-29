import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);const b=await chromium.launch({headless:true});
const sets={
 'hidden-contact':['chromium-hidden-minimal.png','firefox-hidden-minimal.png','webkit-hidden-minimal.png'],
 'cross-browser-contact':['firefox-content-native.png','webkit-content-native.png','chromium-nested.png','webkit-nested.png','chromium-forced-colors.png','firefox-forced-colors.png','webkit-forced-colors.png','storybook-dark.png'],
 'mobile-contact':['chromium-mobile-control.png','webkit-mobile-control.png'],
 'native-motion-contact':['native-normal-1.04.png','native-normal-1.12.png','native-normal-1.16.png','native-normal-1.20.png','native-normal-1.28.png','native-normal-1.48.png','native-reduced-1.04.png','native-reduced-1.16.png','native-reduced-1.28.png'],
 'native-variants-contact':['native-icontext-0.png','native-icontext-1.png','native-onlyicons-0.png','native-onlyicons-1.png','native-standardpair-0.png','native-standardpair-1.png']
};
try{for(const [name,files] of Object.entries(sets)){const page=await b.newPage({viewport:{width:name==='mobile-contact'?700:1280,height:100},deviceScaleFactor:1});const sources=await Promise.all(files.map(async file=>({file,data:await fs.readFile(path.join(dir,'images',file),'base64')})));const single=name==='hidden-contact';await page.setContent(`<html><body style="margin:0;background:white;font:14px sans-serif;color:black"><h1 style="font-size:20px;padding:12px">ButtonSegment — ${name}</h1><div style="display:grid;grid-template-columns:${single?'1fr':'1fr 1fr'};gap:12px;padding:12px">${sources.map(s=>`<figure style="margin:0;border:1px solid #bbb;padding:8px;overflow:hidden"><figcaption style="padding-bottom:8px">${s.file} — retained native pixels${name.includes('native-')?', video seek/crop':''}</figcaption><img src="data:image/png;base64,${s.data}" style="display:block;max-width:100%;height:auto"></figure>`).join('')}</div></body></html>`);await page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));await page.screenshot({path:path.join(dir,'images',name+'.png'),fullPage:true});await page.close();}}finally{await b.close();}
