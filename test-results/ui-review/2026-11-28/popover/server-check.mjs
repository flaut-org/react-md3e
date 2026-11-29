import React from 'react';
import { renderToString } from 'react-dom/server';
import { Popover, ThemeProvider } from '@flaut-travel/react-md3e';
import { readFile, writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url).pathname;
const checks=[];
for(const props of [{},{defaultOpen:true},{defaultOpen:true,keepMounted:true}]){
 const html=renderToString(React.createElement(ThemeProvider,null,React.createElement(Popover,{...props,'aria-label':'Server probe',trigger:React.createElement('button',null,'Server native trigger')},React.createElement('p',null,'Portal content'))));
 checks.push({props,trigger:html.includes('Server native trigger'),portal:html.includes('Portal content'),button:html.includes('<button'),serverHTML:html});
}
const browser=await readFile('packages/react-md3e/dist/components/popover/popover.component.js','utf8');
const node=await readFile('packages/react-md3e/dist/node/components/popover/popover.component.js','utf8');
const root=await readFile('packages/react-md3e/dist/index.js','utf8');
await writeFile(`${dir}/raw/server-boundary.json`,JSON.stringify({at:new Date().toISOString(),checks,moduleBoundary:{browserClient:browser.startsWith('"use client"')||browser.startsWith("'use client'"),nodeClient:node.startsWith('"use client"')||node.startsWith("'use client'"),rootClient:/^['"]use client/.test(root),browserStaticCss:browser.includes('.css'),nodeStaticCss:node.includes('.css'),browserRuntimeCompiler:/from\s+["'](?:@linaria|@wyw)/.test(browser)}},null,2));
