import { chromium, firefox } from '@playwright/test';
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir = path.resolve('test-results/ui-review/2026-11-28/menu-divider');
const results = [];
for (const [name, engine] of [['chromium', chromium], ['firefox', firefox]]) {
  const browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-menu-divider' } } : {}) });
  const context = await browser.newContext({ viewport: { width: 1000, height: 760 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-divider/harness-v1.html?dark', { waitUntil: 'networkidle' });
  await page.locator('#main-opener').click();
  await page.waitForTimeout(700);
  await page.emulateMedia({ forcedColors: 'active' });
  await page.evaluate(() => {
    const wrapper = document.createElement('section');
    wrapper.id = 'forced-line-controls';
    wrapper.style.cssText = 'position:fixed;left:350px;top:200px;width:240px;background:Canvas;padding:20px;color:CanvasText';
    wrapper.innerHTML = '<p>Background CanvasText</p><div id="bare-bg-auto" style="height:1px;background-color:CanvasText"></div><p>Border CanvasText</p><div id="bare-border-auto" style="border-top:1px solid CanvasText"></div><p>Background none</p><div id="bare-bg-none" style="height:1px;background-color:CanvasText;forced-color-adjust:none"></div>';
    document.body.append(wrapper);
  });
  await page.waitForTimeout(800);
  const geometry = await page.evaluate(() => Object.fromEntries(['main-separator', 'bare-bg-auto', 'bare-border-auto', 'bare-bg-none'].map((id) => { const n = document.getElementById(id); const r = n.getBoundingClientRect(),s=getComputedStyle(n); return [id,{x:r.x,y:r.y,width:r.width,height:r.height,color:s.color,bg:s.backgroundColor,border:s.borderTop,opacity:s.opacity,visibility:s.visibility,display:s.display,adjust:s.forcedColorAdjust}]; })));
  const screenshot = path.join(dir, 'images', `${name}-forced-line-control.png`);
  await page.screenshot({path:screenshot,animations:'allow'});
  const {data,info} = await sharp(screenshot).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const pixel=(x,y)=>Array.from(data.subarray((Math.floor(y)*info.width+Math.floor(x))*4,(Math.floor(y)*info.width+Math.floor(x))*4+4));
  const pixels=Object.fromEntries(Object.entries(geometry).map(([id,r])=>[id,{center:pixel(r.x+r.width/2,r.y),above:pixel(r.x+r.width/2,r.y-2),below:pixel(r.x+r.width/2,r.y+2),rows:[-1,0,1,2].map(d=>({y:Math.floor(r.y)+d,rgba:pixel(r.x+r.width/2,Math.floor(r.y)+d)}))}]));
  results.push({engine:name,version:browser.version(),at:new Date().toISOString(),geometry,pixels,screenshot:path.relative(process.cwd(),screenshot)});
  await context.close();
  await browser.close();
}
await writeFile(path.join(dir,'forced-line-control.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
