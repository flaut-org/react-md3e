import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const browser=await chromium.launch({headless:true});const rows=[];const pages=[];
async function fresh(q=''){
  const c=await browser.newContext({viewport:{width:1280,height:900}});const page=await c.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness-v4.html?'+q);
  await page.locator('[data-harness-version="date-picker-v3"]').waitFor();await page.evaluate(()=>document.fonts.ready);
  const gate=await page.evaluate(()=>({marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),overlay:!!document.querySelector('vite-error-overlay'),width:innerWidth,clientWidth:document.documentElement.clientWidth,lang:document.documentElement.lang}));
  if(gate.overlay||gate.width!==1280||gate.lang!=='en'){throw new Error('bad fixture');}
  pages.push(c);return page;
}
const active=p=>p.evaluate(()=>({html:document.activeElement?.outerHTML.slice(0,500),inPicker:!!document.activeElement?.closest('[data-picker-mode]'),expanded:document.querySelector('[aria-haspopup="dialog"]')?.getAttribute('aria-expanded')}));
try{
  for(const host of ['early','late']){
    const p=await fresh('host='+host);
    if(host==='late'){await p.getByRole('button',{name:'Mount portal host',exact:true}).click();await p.locator('#custom-host').waitFor({state:'attached'});}
    for(const run of ['first','reopen']){
      await p.locator('#date-form [aria-haspopup="dialog"]').click();await p.waitForTimeout(650);
      rows.push({scenario:'container '+host+' '+run,actual:await p.locator('[data-picker-mode]').evaluate(e=>({insideCustomHost:!!e.closest('#custom-host'),parent:e.parentElement?.outerHTML.slice(0,300),scheme:getComputedStyle(e).colorScheme,color:getComputedStyle(e).backgroundColor})),events:await p.evaluate(()=>window.__events)});
      if(run==='first'){await p.screenshot({path:path.join(dir,`container-${host}.png`)});}
      await p.keyboard.press('Escape');await p.locator('[data-picker-mode]').waitFor({state:'detached'});
    }
  }
  for(const width of [320,359,360,376]){
    const c=await browser.newContext({viewport:{width,height:700},isMobile:true,hasTouch:true});pages.push(c);const p=await c.newPage();
    await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness-v4.html?variant=responsive');
    await p.locator('[data-harness-version="date-picker-v3"]').waitFor();await p.evaluate(()=>document.fonts.ready);
    await p.locator('[aria-haspopup="dialog"]').tap();await p.waitForTimeout(700);
    const actual=await p.evaluate(()=>{
      const cal=document.querySelector('[data-md3-calendar]');const panel=document.querySelector('[data-picker-mode]');
      const days=[...document.querySelectorAll('[data-date]')].filter(e=>e.getAttribute('data-date')>='2024-02-04'&&e.getAttribute('data-date')<='2024-02-10').map(e=>{
        const r=e.getBoundingClientRect(),found=[];
        for(let x=r.x-4;x<r.right+4;x+=.5){const hit=document.elementFromPoint(x,r.y+r.height/2);if(e===hit||e.contains(hit)){found.push(x);}}
        return {date:e.getAttribute('data-date'),rect:r.toJSON(),hitWidth:Math.max(...found)-Math.min(...found)+.5,hitMinX:Math.min(...found),hitMaxX:Math.max(...found)};
      });return {width:innerWidth,clientWidth:document.documentElement.clientWidth,mode:panel?.getAttribute('data-picker-mode'),cal:cal?.getBoundingClientRect().toJSON(),days};
    });
    if(width===320){await p.screenshot({path:path.join(dir,'compact-320-targets.png')});}
    rows.push({scenario:'narrow calendar targets '+width,actual});
    if(actual.days.length){await p.locator('[data-date="2024-02-29"]').tap();await p.getByRole('button',{name:'OK',exact:true}).tap();await p.locator('[data-picker-mode]').waitFor({state:'detached'});rows.push({scenario:'narrow selected '+width,value:await p.locator('input[name="departure"]').inputValue()});}
  }
  const production=await browser.newPage({viewport:{width:1280,height:900}});pages.push(production.context());const errors=[];
  production.on('pageerror',e=>errors.push(String(e)));production.on('console',m=>{if(m.type()==='error'){errors.push(m.text());}});
  const response=await production.goto('http://127.0.0.1:3100/date-pickers');await production.getByRole('textbox',{name:'Server picker',exact:true}).waitFor();
  const serverHtml=await response.text();await writeFile(path.join(dir,'production-server.html'),serverHtml);
  await production.getByRole('textbox',{name:'Server picker',exact:true}).locator('..').getByRole('button',{name:/^Choose date/}).click();
  await production.locator('[data-picker-mode]').waitFor();await production.waitForTimeout(650);
  await production.locator('[data-picker-mode] [data-date="2024-02-29"]').click();await production.locator('[data-picker-mode]').waitFor({state:'detached'});
  const text=await production.getByRole('textbox',{name:'Server picker',exact:true}).inputValue();
  await production.screenshot({path:path.join(dir,'production-next.png')});
  const rsc=await production.request.get('http://127.0.0.1:3100/date-pickers',{headers:{RSC:'1'}});
  const rscText=await rsc.text();await writeFile(path.join(dir,'production-rsc.txt'),rscText);
  rows.push({scenario:'production Next',status:response.status(),serverHasPicker:serverHtml.includes('Server picker'),serverHasDate:serverHtml.includes('02/29/2024'),valueAfterRealSelection:text,rscStatus:rsc.status(),rscContentType:rsc.headers()['content-type'],rscHasPicker:rscText.includes('Server picker'),rscHasClientReference:rscText.includes('DatePicker'),errors});
}catch(e){rows.push({fatal:String(e)});console.log(String(e));}
finally{for(const c of pages){await c.close();}await browser.close();}
await writeFile(path.join(dir,'followup-v2.json'),JSON.stringify(rows,null,2));
console.log(JSON.stringify(rows.map(r=>({scenario:r.scenario,actual:r.actual,value:r.value,status:r.status,errors:r.errors,fatal:r.fatal})),null,2));
