import { firefox } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const base=path.dirname(fileURLToPath(import.meta.url));
await mkdir('/private/tmp/react-md3e-qa-firefox-card-media',{recursive:true});
const browser=await firefox.launch({headless:true,env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-card-media'}});
const context=await browser.newContext({viewport:{width:800,height:600},recordVideo:{dir:path.join(base,'raw','firefox-paint-control-video'),size:{width:800,height:600}}});
const page=await context.newPage();
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/card-media/harness-v2.html',{waitUntil:'load'});
await page.waitForFunction(()=>document.getElementById('motion-media')?.naturalWidth>0);
await page.evaluate(()=>{
  const css=document.createElement('style');css.textContent='main>h1,main>section {display:none} main>section[aria-label="Constraints and motion"]{display:block;position:fixed;top:100px;left:20px;width:740px;background:white;padding:16px} #constraints>:not(#motion-parent){display:none} #controls{position:fixed;top:0;left:10px;right:10px;background:white;z-index:20}';document.head.append(css);
  const parent=document.createElement('div');parent.id='bare-paint-parent';parent.style.cssText='position:fixed;left:400px;top:183px;width:260px;transition:width 300ms linear;';
  const card=document.createElement('div');card.id='bare-paint-card';card.style.cssText='width:100%;overflow:hidden;border-radius:12px;background:#e8e0ed;';
  const image=document.createElement('img');image.id='bare-paint-media';image.src=document.getElementById('motion-media').src;image.alt='Equivalent native paint control';image.style.cssText='display:block;width:100%;max-width:100%;height:100px;object-fit:cover';
  const content=document.createElement('div');content.id='bare-paint-content';content.textContent='Native coupled content.';content.style.cssText='padding:16px;line-height:24px';card.append(image,content);parent.append(card);document.body.append(parent);
  let compact=false;document.getElementById('resize').addEventListener('click',()=>{compact=!compact;parent.style.width=compact?'180px':'260px';});
  const label=document.createElement('p');label.textContent='Library media (left) / bare native image (right)';label.style.cssText='position:fixed;bottom:20px;left:20px;background:white;font:20px sans-serif';document.body.append(label);scrollTo(0,0);
});
await page.waitForTimeout(250);
const actions=[];
for(let i=0;i<3;i++){actions.push(await page.evaluate(()=>({time:performance.now(),utc:new Date().toISOString()})));await page.locator('#resize').click();await page.waitForTimeout(600);}
const video=page.video();await context.close();const videoPath=await video.path();await browser.close();
await writeFile(path.join(base,'raw','firefox-paint-control.json'),JSON.stringify({browser:'firefox',actions,video:videoPath},null,2));
