import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DialogContent } from '@flaut-travel/react-md3e/dialog';
import { readFile, writeFile } from 'node:fs/promises';

const html=renderToStaticMarkup(createElement(DialogContent,{id:'server-content',dividers:true,'aria-label':'Server content'},'Server-rendered body'));
const modulePath='packages/react-md3e/dist/node/components/dialog/dialog-content/dialog-content.component.js';
const source=await readFile(modulePath,'utf8');
const result={at:new Date().toISOString(),html,modulePath,hasUseClient:/^["']use client["']/.test(source),imports:[...source.matchAll(/from ["']([^"']+)/g)].map(m=>m[1]),source};
await writeFile('test-results/ui-review/2026-11-28/dialog-content/raw/server-render.json',JSON.stringify(result,null,2));console.log(JSON.stringify({html,hasUseClient:result.hasUseClient,imports:result.imports}));
