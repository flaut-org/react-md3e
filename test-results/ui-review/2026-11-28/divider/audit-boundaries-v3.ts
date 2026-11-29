import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Divider } from '@flaut-travel/react-md3e/divider';

const root=path.resolve('test-results/ui-review/2026-11-28/divider');
const results:any={startedAt:new Date().toISOString(),harness:'divider-v3',engines:[],checks:[],errors:[]};
const check=(name:string,pass:boolean,detail:any)=>results.checks.push({name,pass,detail});
await mkdir(path.join(root,'images/v3'),{recursive:true});
const ssr = renderToStaticMarkup(createElement(Divider,{orientation:'vertical',decorative:true,id:'ssr-divider'}));
results.ssr={html:ssr,module:import.meta.resolve('@flaut-travel/react-md3e/divider')};
await writeFile(path.join(root,'raw/native-node-ssr.html'),ssr);
check('DIV-X01/native-node-SSR',ssr.startsWith('<hr')&&ssr.includes('aria-hidden="true"')&&ssr.includes('data-orientation="vertical"'),results.ssr);
for(const [name,engine] of [['chromium',chromium],['firefox',firefox],['webkit',webkit]] as const){
  const browser=await engine.launch({headless:true,...(name==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-divider'}}:{})});
  const context=await browser.newContext({viewport:{width:1000,height:1000}});
  const page=await context.newPage();
  const errors:any[]=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/divider/harness-v3.html',{waitUntil:'networkidle'});
  await page.locator('[data-harness-version="divider-v3"]').waitFor();
  const geometry=await page.evaluate(()=>Array.from(document.querySelectorAll('[data-parent]')).map(p=>{const d=p.querySelector('hr')!;const pr=p.getBoundingClientRect(),dr=d.getBoundingClientRect();return{id:p.getAttribute('data-parent'),parent:{x:pr.x,y:pr.y,width:pr.width,height:pr.height,bottom:pr.bottom,right:pr.right},divider:{x:dr.x,y:dr.y,width:dr.width,height:dr.height,bottom:dr.bottom,right:dr.right},computed:{minHeight:getComputedStyle(d).minHeight,marginTop:getComputedStyle(d).marginTop,marginBottom:getComputedStyle(d).marginBottom,height:getComputedStyle(d).height},overflow:Math.max(0,pr.y-dr.y,dr.bottom-pr.bottom)};}));
  for(const g of geometry){
    if(g.id?.startsWith('width-')){check(`${name}/DIV-G01/${g.id}`,Math.abs((g.divider.x-g.parent.x)-16)<.5&&Math.abs((g.parent.right-g.divider.right)-16)<.5&&g.divider.height===1,g);}
    else{check(`${name}/DIV-G03/${g.id}`,g.overflow<=.5,g);}
  }
  const focus:any={};
  for(const kind of ['divider-button','bare-button','divider-input']){
    await page.locator(`#${kind}-before`).focus();await page.keyboard.press('Tab');const forward=await page.evaluate(()=>document.activeElement?.id);
    await page.locator(`#${kind}-after`).focus();await page.keyboard.press('Shift+Tab');const backward=await page.evaluate(()=>document.activeElement?.id);
    focus[kind]={forward,backward};
  }
  await page.locator('#divider-button-before').focus();await page.keyboard.press('Alt+Tab');focus.optionTab=await page.evaluate(()=>document.activeElement?.id);
  check(`${name}/DIV-I01/native-keyboard-control`,focus['divider-button'].forward===focus['bare-button'].forward.replace('bare-button','divider-button')&&focus['divider-input'].forward==='divider-input-after'&&focus['divider-input'].backward==='divider-input-before',focus);
  await page.screenshot({path:path.join(root,`images/v3/${name}-short-parents.png`),fullPage:true});
  const sample=page.getByTestId('block24');
  await sample.scrollIntoViewIfNeeded();
  await page.emulateMedia({forcedColors:'active'});
  const forced=await page.evaluate(()=>({active:matchMedia('(forced-colors:active)').matches,background:getComputedStyle(document.querySelector('[data-testid="block24"]')!).backgroundColor,canvas:getComputedStyle(document.querySelector('[data-testid="canvas-probe"]')!).color}));
  check(`${name}/DIV-V01/forced-background`,forced.active&&forced.background===forced.canvas,forced);
  await page.screenshot({path:path.join(root,`images/v3/${name}-forced-colors.png`),fullPage:true});
  results.engines.push({name,version:browser.version(),geometry,focus,forced,errors});
  await context.close();await browser.close();
}
results.finishedAt=new Date().toISOString();await writeFile(path.join(root,'raw/audit-boundaries-v3.json'),JSON.stringify(results,null,2));
process.stdout.write(JSON.stringify({checks:results.checks.length,failed:results.checks.filter((r:any)=>!r.pass).map((r:any)=>({name:r.name,overflow:r.detail.overflow}))},null,2));
