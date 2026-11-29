import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
const base=path.resolve('test-results/ui-review/2026-11-28/icon-button');
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1200,height:1000}});
for (const engine of ['chromium','firefox','webkit']){
  const files=(await fs.readdir(path.join(base,engine))).filter(f=>/^motion-native-\d+\.png$/.test(f));
  const items=await Promise.all(files.map(async(f,i)=>`<figure><img src="data:image/png;base64,${(await fs.readFile(path.join(base,engine,f))).toString('base64')}"><figcaption>${engine} native frame ${i+1}; ~${(3.5+i/25).toFixed(2)}s</figcaption></figure>`));
  await page.setContent(`<html><head><style>body{margin:8px;font:12px sans-serif}main{display:grid;grid-template-columns:repeat(5,220px);gap:8px}figure{margin:0;border:1px solid #aaa}img{display:block;width:220px;height:100px}figcaption{height:24px}</style></head><body><h1>${engine}: native 25fps video samples, cropped motion target + neighbor</h1><main>${items.join('')}</main></body></html>`);
  await page.screenshot({path:path.join(base,engine,'native-motion-contact-sheet.png'),fullPage:true});
}
await browser.close();
