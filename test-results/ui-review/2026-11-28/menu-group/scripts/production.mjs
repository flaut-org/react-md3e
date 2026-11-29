import { chromium } from '@playwright/test';
import { writeFile, readFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url).pathname;
const url='http://127.0.0.1:3100/menus';
const result={at:new Date().toISOString(),url,http:{},browser:{}};
for(const [name,headers] of [['html',{}],['rsc',{'RSC':'1'}]]){
 const res=await fetch(url,{headers});const body=await res.text();
 result.http[name]={status:res.status,contentType:res.headers.get('content-type'),bytes:body.length,groupClientReference:body.includes('MenuGroup'),containsViewCaption:body.includes('View'),hasServerComposedGroupedTrigger:body.includes('Vertical menu with gap'),groupNativeDomCount:(body.match(/data-md3-menu-group/g)||[]).length};
 await writeFile(`${root}artifacts/production-${name}-excerpt.txt`,body.split('\n').filter(x=>/MenuGroup|More actions|Main actions|Vibrant menu with gap/.test(x)).map(x=>x.slice(0,1000)).join('\n'));
}
const emitted=await readFile('packages/react-md3e/dist/components/menu/menu-group/menu-group.component.js','utf8');
result.emitted={clientDirective:emitted.startsWith("'use client'")||emitted.startsWith('"use client"'),publicCompositionModule:'components/menu/menu-group/menu-group.component.js',jsxOnlyWrapper:true};
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:900,height:700}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto(url,{waitUntil:'networkidle'});
 await page.getByRole('button',{name:'Vibrant menu with gap',exact:true}).click();await page.waitForTimeout(650);
 const menu=page.getByTestId('vibrant-gap-menu');result.browser={version:browser.version(),aria:await menu.ariaSnapshot(),groups:await menu.locator('[data-md3-menu-group]').evaluateAll(ns=>ns.map(n=>({role:n.getAttribute('role'),nameId:n.getAttribute('aria-labelledby'),text:n.textContent,padding:getComputedStyle(n).padding}))),errors};
 await menu.screenshot({path:`${root}artifacts/production-groups.png`});
 await page.getByRole('menuitem',{name:'Refresh content',exact:true}).click();result.browser.commandDismissed=!(await menu.isVisible());
}finally{await browser.close();}
await writeFile(`${root}artifacts/production.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result));
