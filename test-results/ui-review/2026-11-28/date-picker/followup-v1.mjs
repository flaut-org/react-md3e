import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);
const html=(await readFile(path.join(dir,'harness-v2.html'),'utf8')).replace('<html>','<html lang="en">');
await writeFile(path.join(dir,'harness-v3.html'),html,{flag:'wx'});
const browser=await chromium.launch({headless:true});const rows=[];const pages=[];
async function fresh(q=''){
  const c=await browser.newContext({viewport:{width:1280,height:900}});const page=await c.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/date-picker/harness-v3.html?'+q);
  await page.locator('[data-harness-version="date-picker-v2"]').waitFor();await page.evaluate(()=>document.fonts.ready);
  const gate=await page.evaluate(()=>({marker:document.querySelector('[data-harness-version]')?.getAttribute('data-harness-version'),overlay:!!document.querySelector('vite-error-overlay'),width:innerWidth,clientWidth:document.documentElement.clientWidth,lang:document.documentElement.lang}));
  if(gate.overlay||gate.width!==1280||gate.lang!=='en'){throw new Error('bad fixture');}
  pages.push(c);return page;
}
const active=p=>p.evaluate(()=>({html:document.activeElement?.outerHTML.slice(0,500),inPicker:!!document.activeElement?.closest('[data-picker-mode]'),expanded:document.querySelector('[aria-haspopup="dialog"]')?.getAttribute('aria-expanded')}));
try{
  for(const entry of ['pointer','keyboard']){
    const p=await fresh('empty=true');
    if(entry==='pointer'){await p.locator('[aria-haspopup="dialog"]').click();}
    else{await p.locator('#before').focus();await p.keyboard.press('Tab');await p.keyboard.press('Alt+ArrowDown');}
    await p.locator('[data-picker-mode]').waitFor();
    await p.waitForFunction(()=>document.querySelector('[data-picker-mode]')?.getAnimations({subtree:true}).every(a=>a.playState!=='running'));
    const trail=[];for(let i=0;i<15;i++){await p.keyboard.press(i<10?'Tab':'Shift+Tab');await p.waitForTimeout(100);trail.push(await active(p));}
    await p.keyboard.press('Escape');await p.locator('[data-picker-mode]').waitFor({state:'detached'});
    rows.push({scenario:'settled focus '+entry,trail,final:await active(p),events:await p.evaluate(()=>window.__events)});
  }
  const p=await fresh();await p.locator('[aria-haspopup="dialog"]').click();await p.waitForTimeout(650);
  const hit=await p.locator('[data-picker-actions] button').evaluateAll(es=>es.map(e=>{
    const r=e.getBoundingClientRect();const x=r.x+r.width/2;const found=[];
    for(let y=r.y-6;y<=r.bottom+6;y+=.5){const target=document.elementFromPoint(x,y);if(target===e||e.contains(target)){found.push(y);}}
    return {text:e.textContent,rect:r.toJSON(),hitMinY:Math.min(...found),hitMaxY:Math.max(...found),effectiveHeight:Math.max(...found)-Math.min(...found)+.5,pseudo:{before:getComputedStyle(e,'::after').top,after:getComputedStyle(e,'::after').bottom}};
  }));
  const ok=await p.getByRole('button',{name:'OK',exact:true}).boundingBox();
  await p.mouse.click(ok.x+ok.width/2,ok.y-3);await p.locator('[data-picker-mode]').waitFor({state:'detached'});
  rows.push({scenario:'actual expanded action target',hit,events:await p.evaluate(()=>window.__events)});
  await p.locator('[aria-haspopup="dialog"]').click();await p.waitForTimeout(650);
  const axe=await new AxeBuilder({page:p}).analyze();
  await writeFile(path.join(dir,'axe-corrected-document.json'),JSON.stringify(axe,null,2));
  rows.push({scenario:'axe corrected fixture',violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.html)}))});
  for(const host of ['early','late']){
    const p=await fresh('host='+host);
    if(host==='late'){await p.getByRole('button',{name:'Mount portal host',exact:true}).click();await p.locator('#custom-host').waitFor();}
    for(const run of ['first','reopen']){
      await p.locator('#date-form [aria-haspopup="dialog"]').click();await p.waitForTimeout(650);
      rows.push({scenario:'container '+host+' '+run,actual:await p.locator('[data-picker-mode]').evaluate(e=>({insideCustomHost:!!e.closest('#custom-host'),parent:e.parentElement?.outerHTML.slice(0,300),scheme:getComputedStyle(e).colorScheme,color:getComputedStyle(e).backgroundColor})),events:await p.evaluate(()=>window.__events)});
      if(run==='first'){await p.screenshot({path:path.join(dir,`container-${host}.png`)});}
      await p.keyboard.press('Escape');await p.locator('[data-picker-mode]').waitFor({state:'detached'});
    }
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
await writeFile(path.join(dir,'followup-v1.json'),JSON.stringify(rows,null,2));
console.log(JSON.stringify(rows.map(r=>({...r,events:r.events?.filter(e=>['open','close','accept','change'].includes(e.type))})),null,2));
