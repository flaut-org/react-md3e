import { firefox } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
const run=promisify(execFile),dir=new URL('./',import.meta.url).pathname;
await mkdir('/private/tmp/react-md3e-qa-firefox-popover',{recursive:true});
const browser=await firefox.launch({env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover'}});
const metadata=[];
for(const mode of ['popover-no-recorder','bare-no-recorder']){
 const context=await browser.newContext({viewport:{width:360,height:480},recordVideo:{dir:`${dir}/videos`,size:{width:360,height:480}}});
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness-v2.html?motion=standard&edge=bottom-right',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 if(mode==='bare-no-recorder'){
  await page.evaluate(()=>{const trigger=document.querySelector('#options-trigger');let panel;trigger.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();if(panel){panel.remove();panel=null;}else{panel=document.createElement('div');panel.id='bare-paint-panel';panel.style.cssText='position:fixed;left:28px;top:256px;width:320px;height:162px;background:#ece6f0;border-radius:16px;box-sizing:border-box;padding:16px';panel.textContent='Bare popup';document.body.append(panel);}},true);});
 }
 const before=await page.evaluate(()=>performance.now());await page.locator('#options-trigger').click();const opened=await page.evaluate(()=>({time:performance.now(),product:document.querySelectorAll('[data-md3-popover]').length,bare:document.querySelectorAll('#bare-paint-panel').length}));
 await page.waitForTimeout(700);await page.keyboard.press('Escape');await page.waitForTimeout(500);
 const video=page.video();await page.close();await context.close();await video.saveAs(`${dir}/videos/firefox-${mode}.webm`);
 metadata.push({mode,before,opened,note:'No screenshots and no rAF/ResizeObserver motion recorder during clip.'});
 const pieces=[];const times=[0.68,0.76,0.84,0.92,1.00,1.08,1.16,1.24,1.32,1.40,1.48,1.56];
 for(const[i,t]of times.entries()){
  const file=`${dir}/native-frames/firefox-${mode}-${t.toFixed(2)}.png`;
  await run('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-loglevel','error','-ss',String(t),'-i',`${dir}/videos/firefox-${mode}.webm`,'-frames:v','1','-y',file]);
  const raw=await sharp(file).png().toBuffer();const label=Buffer.from(`<svg width="360" height="24"><rect width="360" height="24" fill="white"/><text x="4" y="17" font-size="13">${mode} ${t.toFixed(2)}s</text></svg>`);
  const tile=await sharp({create:{width:360,height:504,channels:4,background:'white'}}).composite([{input:label,left:0,top:0},{input:raw,left:0,top:24}]).png().toBuffer();pieces.push({input:tile,left:(i%4)*360,top:Math.floor(i/4)*504});
 }
 await sharp({create:{width:1440,height:1512,channels:4,background:'white'}}).composite(pieces).png().toFile(`${dir}/images/firefox-${mode}-contact.png`);
}
await browser.close();await writeFile(`${dir}/raw/paint-control.json`,JSON.stringify(metadata,null,2));
