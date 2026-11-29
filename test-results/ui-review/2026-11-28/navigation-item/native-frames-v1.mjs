import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { chromium } from 'playwright';

const root='test-results/ui-review/2026-11-28/navigation-item';
const results=JSON.parse(await readFile(`${root}/motion-v1-results.json`,'utf8'));
const ffmpeg='/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
await mkdir(`${root}/artifacts/native-frames`,{recursive:true});
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1200,height:900}});
const sheets=[];
for(const item of results.cases){
  const images=[];
  const offsets=item.reduced?[-.15,.12]:[-.3,-.15,-.05,.05,.15,.3];
  for(const phase of ['selection','expansion']){
    for(const [index,delta]of offsets.entries()){
      const seconds=Math.max(0,item[`${phase}WallOffset`]/1000+delta);
      const file=`${root}/artifacts/native-frames/${item.slug}-${phase}-${index}.png`;
      execFileSync(ffmpeg,['-loglevel','error','-y','-ss',seconds.toFixed(3),'-i',`${root}/artifacts/videos/${item.slug}.webm`,'-frames:v','1',file]);
      images.push({file,phase,seconds:seconds.toFixed(3),delta});
    }
  }
  const html=`<!doctype html><html><head><meta charset="utf-8"><title>${item.slug} native frames</title><style>body{margin:0;background:#ddd;font:14px system-ui}h1{font-size:18px;margin:8px}section{display:grid;grid-template-columns:repeat(${item.reduced?2:3},1fr);gap:6px}figure{margin:0;background:white}figcaption{padding:4px}img{display:block;width:100%}</style></head><body><h1>${item.slug} — native recorded frames; video offsets approximate, raw sequence retained</h1><section>${images.map(i=>`<figure><figcaption>${i.phase} video ${i.seconds}s (${i.delta>=0?'+':''}${i.delta}s approx. action)</figcaption><img src="data:image/png;base64,${execFileSync('/bin/cat',[i.file]).toString('base64')}" /></figure>`).join('')}</section></body></html>`;
  const contact=`${root}/artifacts/${item.slug}-native-contact.png`;
  await writeFile(`${root}/artifacts/${item.slug}-native-contact.html`,html);
  await page.setContent(html);await page.locator('img').last().waitFor();await page.screenshot({path:contact,fullPage:true});
  sheets.push({slug:item.slug,contact,images});
}
const staticSets=[
  {name:'visual-core-contact',suffixes:['storybook','focus','poly-disabled-control']},
  {name:'visual-boundary-contact',suffixes:['corrected-boundary','boundary-bar','touch']},
  {name:'visual-integration-contact',suffixes:['nested','drawer-dark-brand-rtl','forced-control']}
];
for(const set of staticSets){
  const images=[];
  for(const suffix of set.suffixes){for(const engine of ['chromium','firefox','webkit']){const file=`${root}/artifacts/${engine}-${suffix}.png`;images.push({file,label:`${engine}: ${suffix}`});}}
  const html=`<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#ddd;font:15px system-ui}h1{font-size:18px;margin:8px}section{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}figure{margin:0;background:white}figcaption{padding:4px}img{display:block;width:100%;}</style></head><body><h1>NavigationItem ${set.name}; scaled diagnostic originals retained</h1><section>${images.map(i=>`<figure><figcaption>${i.label}</figcaption><img src="data:image/png;base64,${execFileSync('/bin/cat',[i.file]).toString('base64')}" /></figure>`).join('')}</section></body></html>`;
  await writeFile(`${root}/artifacts/${set.name}.html`,html);await page.setContent(html);await page.screenshot({path:`${root}/artifacts/${set.name}.png`,fullPage:true});
  sheets.push({contact:`${root}/artifacts/${set.name}.png`,images});
}
await browser.close();await writeFile(`${root}/contact-index.json`,JSON.stringify(sheets,null,2));console.log(JSON.stringify(sheets.map(s=>s.contact)));
