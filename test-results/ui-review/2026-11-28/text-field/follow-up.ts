import { chromium,firefox,webkit } from '@playwright/test';
import { mkdir,writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.resolve('test-results/ui-review/2026-11-28/text-field');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/harness.html';
const result={start:new Date().toISOString(),prefix:[],boundaries:[],production:{}};
const box=async locator=>locator.evaluate(e=>{const r=e.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};});
for(const [name,engine] of Object.entries({chromium,firefox,webkit})) {
  const browser=await engine.launch(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-text-field'}}:{});
  const context=await browser.newContext({viewport:{width:1000,height:800}}); const page=await context.newPage();
  await page.goto(base); await page.locator('#wide-start').waitFor(); await page.evaluate(()=>document.fonts.ready);
  for(const id of ['wide-start','wide-start-filled']) {
    const root=page.locator(`[data-md3-text-field]:has(#${id})`); await root.scrollIntoViewIfNeeded();
    await root.screenshot({path:path.join(dir,`${name}-${id}-rest.png`),animations:'allow'});
    result.prefix.push({browser:name,id,state:'rest',leading:await box(root.locator('[data-md3-field-leading]')),label:await box(root.locator('label')),input:await box(page.locator(`#${id}`))});
    await page.locator(`#${id}`).click(); await page.waitForTimeout(500);
    await root.screenshot({path:path.join(dir,`${name}-${id}-focus.png`),animations:'allow'});
    result.prefix.push({browser:name,id,state:'focus',leading:await box(root.locator('[data-md3-field-leading]')),label:await box(root.locator('label')),input:await box(page.locator(`#${id}`))});
    await page.locator(`#${id}`).blur();
  }
  if(name==='chromium') {
    await page.goto(base); await page.locator('#outlined').waitFor();
    await page.locator('#outlined').focus(); await page.keyboard.press('Tab'); result.keyboardNext=await page.evaluate(()=>document.activeElement?.id);
    const label=page.locator('label[for="outlined"]'); const r=await label.boundingBox(); await page.mouse.click(r.x+r.width/2,r.y+r.height/2); result.labelClickFocus=await page.evaluate(()=>document.activeElement?.id);
    const field=page.locator('#textarea'); await field.scrollIntoViewIfNeeded(); const before=await box(field); await page.mouse.move(before.right-3,before.bottom-3); await page.mouse.down(); await page.mouse.move(before.right-3,before.bottom+60,{steps:10}); await page.mouse.up(); result.resize={before,after:await box(field)};
    const errors=[]; page.on('pageerror',e=>errors.push(e.message));
    const response=await page.goto('http://127.0.0.1:3100/fields'); result.production.status=response.status(); await page.locator('[data-md3-field-input]').first().waitFor(); result.production.hydrationErrors=errors; await page.screenshot({path:path.join(dir,'production-fields.png'),fullPage:true,animations:'allow'});
    const request=await context.request.get('http://127.0.0.1:3100/fields'); const html=await request.text(); await writeFile(path.join(dir,'production-fields.html'),html); result.production.serverInputCount=(html.match(/data-md3-field-input/g)||[]).length; result.production.serverLabelCount=(html.match(/data-md3-field-label/g)||[]).length;
    const mobile=await browser.newContext({viewport:{width:320,height:700},hasTouch:true,isMobile:true}); const p=await mobile.newPage();
    for(const [label,params] of [['compact','width=280'],['rtl-large','width=280&dir=rtl&scale=2'],['narrow','width=160'],['dark','scheme=dark'],['large','scale=2']]) {
      await p.goto(`${base}?${params}`); await p.locator('#filled').waitFor(); await p.evaluate(()=>document.fonts.ready);
      const overflow=await p.evaluate(()=>({innerWidth,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth}));
      await p.screenshot({path:path.join(dir,`boundary-v2-${label}.png`),fullPage:true,animations:'allow'});
      await p.locator('#filled').tap(); await p.locator('#filled').pressSequentially('Touch');
      result.boundaries.push({label,params,overflow,touchValue:await p.locator('#filled').inputValue()});
    }
    await mobile.close();
  }
  await context.close(); await browser.close();
}
await writeFile(path.join(dir,'follow-up.json'),JSON.stringify(result,null,2)); console.log(JSON.stringify(result,null,2));
