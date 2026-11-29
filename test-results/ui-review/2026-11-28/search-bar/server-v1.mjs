import { chromium } from '@playwright/test';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { SearchBar } from '@flaut-travel/react-md3e';
import { readFile, writeFile } from 'node:fs/promises';
const dir=new URL('./artifacts/',import.meta.url);
const result={startedAt:new Date().toISOString(),checks:[],console:[],stream:[]};
const check=(name,pass,detail)=>{result.checks.push({name,status:pass?'PASS':'FAIL',detail});console.log(pass?'PASS':'FAIL',name);};
const html=renderToStaticMarkup(createElement(SearchBar,{label:'SSR independent query',name:'q',defaultValue:'Rome'}));
check('ordinary CSS-free Node SSR',{value:html.includes('value="Rome"'),name:html.includes('name="q"'),role:html.includes('role="searchbox"')} .value&&html.includes('name="q"')&&html.includes('role="searchbox"'),{html});
const entry=await readFile('packages/react-md3e/dist/components/search/search-bar/search-bar.component.js','utf8');
const root=await readFile('packages/react-md3e/dist/index.js','utf8');
check('intentional emitted client boundary and passive root barrel',entry.startsWith('"use client";')||entry.startsWith("'use client';"),{componentFirstLines:entry.split('\n').slice(0,5),rootClientDirective:root.startsWith('"use client"')||root.startsWith("'use client'")});
const response=await fetch('http://127.0.0.1:3100/search');const text=await response.text();
const native=text.match(/<input[^>]*aria-label="Server search bar"[^>]*>/)?.[0];
check('production server HTML contains persistent SearchBar',response.status===200&&!!native&&native.includes('value="Server-rendered query"'),{status:response.status,contentType:response.headers.get('content-type'),native});
const rscResponse=await fetch('http://127.0.0.1:3100/search',{headers:{RSC:'1'}});const rsc=await rscResponse.text();
const relevant=rsc.split('\n').filter(line=>line.includes('Server search bar')||line.includes('SearchBar'));
check('actual Next RSC route returns server-authored SearchBar client reference',rscResponse.headers.get('content-type')?.includes('text/x-component')&&rsc.includes('Server search bar')&&rsc.includes('Server-rendered query'),{status:rscResponse.status,contentType:rscResponse.headers.get('content-type'),relevantLines:relevant.map(line=>line.slice(0,2400)),limit:'Next actual RSC execution, not standalone react-server import.'});
const streaming=await fetch('http://127.0.0.1:3100/streaming');const reader=streaming.body.getReader();let all='';const origin=Date.now();while(true){const {value,done}=await reader.read();if(done){break;}const chunk=new TextDecoder().decode(value);all+=chunk;result.stream.push({milliseconds:Date.now()-origin,bytes:value.length,hasSearchBar:chunk.includes('Streamed search bar'),hasFallback:chunk.includes('streaming-loading')});}
check('production streaming delivers SearchBar after shell',all.includes('streaming-shell')&&all.includes('Streamed search bar')&&all.includes('Streamed query'),{chunks:result.stream,label:all.includes('Streamed search bar'),initialQuery:all.includes('Streamed query')});
const browser=await chromium.launch({headless:true});try{
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:850}});const server=await nojs.newPage();await server.goto('http://127.0.0.1:3100/search');const f=server.getByRole('searchbox',{name:'Server search bar',exact:true});await f.waitFor();
 check('real JS-disabled server bar is visible and styled',await f.inputValue()==='Server-rendered query'&&await f.locator('..').evaluate(n=>n.getBoundingClientRect().height)===56,{value:await f.inputValue(),geometry:await f.locator('..').boundingBox()});await server.screenshot({path:new URL('chromium-next-nojs.png',dir).pathname,fullPage:true});await nojs.close();
 const context=await browser.newContext({viewport:{width:1000,height:850}});const page=await context.newPage();page.on('pageerror',e=>result.console.push({type:'pageerror',text:e.message}));page.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){result.console.push({type:m.type(),text:m.text()});}});
 await page.goto('http://127.0.0.1:3100/search');const field=page.getByRole('searchbox',{name:'Server search bar',exact:true});await field.click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('Hydrated query');await field.locator('..').getByRole('button',{name:'Clear search'}).click();
 check('production server-authored bar hydrates for edit and clear',await field.inputValue()===''&&await field.evaluate(n=>n===document.activeElement),{value:await field.inputValue(),console:result.console});
 await page.goto('http://127.0.0.1:3100/streaming');const streamField=page.getByRole('searchbox',{name:'Streamed search bar',exact:true});await streamField.waitFor();await streamField.click();await page.keyboard.press('ControlOrMeta+A');await page.keyboard.type('Streaming edit');check('streamed SearchBar hydrates for actual typing',await streamField.inputValue()==='Streaming edit',{value:await streamField.inputValue(),console:result.console});await context.close();
}finally{await browser.close();}
result.finishedAt=new Date().toISOString();await writeFile(new URL('server-v1.json',dir),JSON.stringify(result,null,2));
