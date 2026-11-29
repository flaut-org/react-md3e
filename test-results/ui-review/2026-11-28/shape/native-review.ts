import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import path from 'node:path';
import { chromium, webkit } from '@playwright/test';

const run=promisify(execFile);
const root=path.resolve('test-results/ui-review/2026-11-28/shape');
const supplement=JSON.parse(await readFile(path.join(root,'raw','supplement-v2.json'),'utf8'));
const browser=await chromium.launch();
const result:any={};
for(const engine of ['chromium','firefox','webkit']){
  const dir=path.join(root,'raw',`native-${engine}`);await mkdir(dir,{recursive:true});
  const video=supplement[`native-${engine}`].video;
  const ff=await run('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-y','-i',video,'-vf','crop=150:170:15:150','-frames:v','45',path.join(dir,'frame-%03d.png')]);
  await writeFile(path.join(dir,'decode.log'),ff.stderr);
  const files=(await readdir(dir)).filter(n=>n.endsWith('.png')).sort();
  const imgs=await Promise.all(files.map(async(name,i)=>`<figure><img src="data:image/png;base64,${(await readFile(path.join(dir,name))).toString('base64')}"/><figcaption>Native frame ${i+1}</figcaption></figure>`));
  const page=await browser.newPage({viewport:{width:1440,height:1050}});await page.setContent(`<html><head><title>${engine} native frames</title><style>body{font:14px sans-serif;margin:8px}main{display:grid;grid-template-columns:repeat(9,150px);gap:6px}figure{margin:0}img{width:150px;height:170px}figcaption{font-size:11px}</style></head><body><h1>${engine}: native video frames, unchanged real-clock circle to heart</h1><main>${imgs.join('')}</main></body></html>`);await page.screenshot({path:path.join(root,'images',`native-${engine}-contact.png`),fullPage:true});await page.close();result[engine]={video,frames:files.length,contact:`images/native-${engine}-contact.png`,decode:`raw/native-${engine}/decode.log`};
}
await browser.close();
const wk=await webkit.launch();const p=await wk.newPage();await p.setContent('<button id="a">Before</button><div aria-hidden="true">Decoration</div><button id="b">After</button>');await p.locator('#a').focus();await p.keyboard.press('Tab');result.nativeWebkit={tab:await p.evaluate(()=>document.activeElement?.id)};await p.locator('#a').focus();await p.keyboard.press('Alt+Tab');result.nativeWebkit.altTab=await p.evaluate(()=>document.activeElement?.id);await p.locator('#b').click();result.nativeWebkit.click=await p.evaluate(()=>document.activeElement?.id);await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/shape/harness-v2.html');await p.locator('[data-harness-version="shape-v2"]').waitFor();await p.locator('#change').focus();await p.keyboard.press('Alt+Tab');result.nativeWebkit.harnessAltTab=await p.evaluate(()=>document.activeElement?.id);await wk.close();await writeFile(path.join(root,'raw','native-review.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
