import { chromium, firefox, webkit } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness-v4.html';
const rows=[];
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]]){
  let browser;
  try{
    await mkdir('/private/tmp/react-md3e-qa-firefox-date-picker',{recursive:true});
    browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-date-picker'}}:{})});
    const c=await browser.newContext({viewport:{width:320,height:700},hasTouch:true,...(name==='firefox'?{}:{isMobile:true})});
    const page=await c.newPage();await page.goto(base+'?variant=responsive');await page.locator('[data-harness-version="date-picker-v3"]').waitFor();await page.evaluate(()=>document.fonts.ready);
    await page.locator('[aria-haspopup="dialog"]').tap();await page.waitForTimeout(700);
    const compact=await page.evaluate(()=>({marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),overlay:!!document.querySelector('vite-error-overlay'),width:innerWidth,clientWidth:document.documentElement.clientWidth,calendar:document.querySelector('[data-md3-calendar]')?.getBoundingClientRect().toJSON(),day:document.querySelector('[data-date="2024-02-08"]')?.getBoundingClientRect().toJSON()}));
    await page.screenshot({path:path.join(dir,`compact-${name}.png`)});
    await page.locator('[data-date="2024-02-29"]').tap();await page.getByRole('button',{name:'OK',exact:true}).tap();await page.locator('[data-picker-mode]').waitFor({state:'detached'});
    rows.push({scenario:'compact cross '+name,version:browser.version(),compact,value:await page.locator('input[name="departure"]').inputValue()});
    await c.close();
    if(name==='chromium'){
      const c=await browser.newContext({viewport:{width:1280,height:900}});const page=await c.newPage();
      await page.goto(base+'?dir=rtl&locale=ar-EG&scheme=dark&theme=forest&motion=standard');await page.locator('[data-harness-version="date-picker-v3"]').waitFor();await page.locator('[aria-haspopup="dialog"]').click();await page.waitForTimeout(700);
      await page.keyboard.press('ArrowRight');const focused=await page.evaluate(()=>document.activeElement?.getAttribute('data-date'));await page.keyboard.press('Enter');await page.getByRole('button',{name:'OK',exact:true}).click();await page.locator('[data-picker-mode]').waitFor({state:'detached'});
      rows.push({scenario:'RTL navigation and forest-standard',focused,value:await page.locator('input[name="departure"]').inputValue(),events:await page.evaluate(()=>window.__events)});
      for(const host of ['early','late']){
        await page.goto(base+'?host='+host);
        await page.locator('[data-harness-version="date-picker-v3"]').waitFor();
        if(host==='late'){await page.getByRole('button',{name:'Mount portal host',exact:true}).click();await page.locator('#custom-host').waitFor({state:'attached'});}
        await page.locator('[aria-haspopup="dialog"]').click();await page.waitForTimeout(700);
        rows.push({scenario:'DPK-11 retained rerun '+host,actual:await page.locator('[data-picker-mode]').evaluate(e=>({inside:!!e.closest('#custom-host'),scheme:getComputedStyle(e).colorScheme})),hostPresent:await page.locator('#custom-host').count()});
      }
      const prod=await c.newPage();await prod.goto('http://127.0.0.1:3100/streaming');await prod.getByRole('textbox',{name:'Streamed date picker',exact:true}).waitFor();
      rows.push({scenario:'production streaming',value:await prod.getByRole('textbox',{name:'Streamed date picker',exact:true}).inputValue()});
      await c.close();
      const nojs=await browser.newContext({javaScriptEnabled:false});const np=await nojs.newPage();await np.goto('http://127.0.0.1:3100/date-pickers');const field=np.getByRole('textbox',{name:'Server picker',exact:true});rows.push({scenario:'production no JavaScript SSR',value:await field.inputValue(),fontSize:await field.evaluate(e=>getComputedStyle(e).fontSize),overlayCount:await np.locator('[data-picker-mode]').count()});await nojs.close();
    }
  }catch(error){rows.push({name,error:String(error)});}
  finally{if(browser){await browser.close();}}
}
await writeFile(path.join(dir,'final-checks.json'),JSON.stringify(rows,null,2));console.log(JSON.stringify(rows,null,2));
