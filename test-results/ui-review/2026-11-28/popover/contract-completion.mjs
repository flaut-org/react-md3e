import React from 'react';
import { renderToString } from 'react-dom/server';
import { ThemeProvider, Popover } from '@flaut-travel/react-md3e';
import { chromium, firefox, webkit } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
const dir=new URL('./',import.meta.url).pathname;
const tree=()=>React.createElement(ThemeProvider,null,React.createElement('h1',null,'Hydration default-open probe'),React.createElement(Popover,{defaultOpen:true,keepMounted:true,'aria-label':'Hydrated initial panel',trigger:React.createElement('button',{id:'hydrated-trigger'},'Hydrated trigger')},React.createElement('label',null,'Hydrated note',React.createElement('input',{'aria-label':'Hydrated note',defaultValue:'Server-owned child'}))));
const server=renderToString(tree());
await writeFile(`${dir}/hydration.html`,`<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Popover default-open hydration</title></head><body><div id="root">${server}</div><script type="module" src="./hydration-v1.mjs"></script></body></html>`);
await writeFile(`${dir}/hydration-v1.mjs`,`import React from 'react';import{hydrateRoot}from'react-dom/client';import{ThemeProvider,Popover}from'@flaut-travel/react-md3e';const tree=()=>React.createElement(ThemeProvider,null,React.createElement('h1',null,'Hydration default-open probe'),React.createElement(Popover,{defaultOpen:true,keepMounted:true,'aria-label':'Hydrated initial panel',trigger:React.createElement('button',{id:'hydrated-trigger'},'Hydrated trigger')},React.createElement('label',null,'Hydrated note',React.createElement('input',{'aria-label':'Hydrated note',defaultValue:'Server-owned child'}))));hydrateRoot(document.getElementById('root'),tree());document.documentElement.dataset.hydrationHarness='popover-hydration-v1';`);
const themes=JSON.parse(await readFile('stories/themes.generated.json','utf8'));
const rgb=hex=>`rgb(${hex.slice(1).match(/../g).map(s=>parseInt(s,16)).join(', ')})`;
const rows=[];
for(const[engine,launcher]of Object.entries({chromium,firefox,webkit})){
 await mkdir('/private/tmp/react-md3e-qa-firefox-popover',{recursive:true});
 const browser=await launcher.launch(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-popover'}}:{});
 const context=await browser.newContext({viewport:{width:1000,height:800}});const page=await context.newPage();const errors=[];
 page.on('pageerror',e=>errors.push({kind:'pageerror',message:e.message}));page.on('console',m=>{if(m.type()==='error')errors.push({kind:'console',message:m.text()});});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/hydration.html',{waitUntil:'networkidle'});await page.waitForTimeout(450);
 const hydration={marker:await page.locator('html').getAttribute('data-hydration-harness'),serverTrigger:server.includes('Hydrated trigger'),serverPortal:server.includes('Server-owned child'),visible:await page.getByRole('dialog',{name:'Hydrated initial panel',exact:true}).isVisible(),value:await page.getByLabel('Hydrated note',{exact:true}).inputValue(),errors:[...errors]};
 await page.screenshot({path:`${dir}/images/${engine}-default-open-hydration.png`});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness-v2.html',{waitUntil:'networkidle'});
 const closedAxe=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations;
 const colors=[];
 for(const[brand,scheme]of[['material','light'],['forest','dark'],['expressive','light']]){
  await page.goto(`http://127.0.0.1:6206/test-results/ui-review/2026-11-28/popover/harness-v2.html?brand=${brand}&scheme=${scheme}`,{waitUntil:'networkidle'});await page.locator('#options-trigger').click();await page.waitForTimeout(450);
  const actual=await page.getByTestId('popup').evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}));const expected={background:rgb(themes[brand].schemes[scheme].surfaceContainerHigh),color:rgb(themes[brand].schemes[scheme].onSurface)};
  colors.push({brand,scheme,actual,expected,pass:actual.background===expected.background&&actual.color===expected.color});
 }
 rows.push({engine,hydration,closedAxe:closedAxe.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),colors,allErrors:errors});
 await context.close();await browser.close();
}
const browserStyles=await readFile('packages/react-md3e/dist/components/popover/popover.styles.js','utf8');const nodeStyles=await readFile('packages/react-md3e/dist/node/components/popover/popover.styles.js','utf8');
await writeFile(`${dir}/raw/contract-completion.json`,JSON.stringify({at:new Date().toISOString(),rows,cssGraph:{browserStylesStaticCss:browserStyles.includes('.css'),nodeStylesCssFree:!nodeStyles.includes('.css'),browserCompilerFree:!/@linaria|@wyw/.test(browserStyles),note:'Direct component-file CSS string was false in server-boundary.json because the static import lives in its styles module. Full styles modules inspected; no implementation edit.'}},null,2));
console.log(rows.map(r=>({engine:r.engine,hydrated:r.hydration.visible,hydrationErrors:r.hydration.errors.length,closedAxe:r.closedAxe.length,colors:r.colors.every(c=>c.pass)})));
