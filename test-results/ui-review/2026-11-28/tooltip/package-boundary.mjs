import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {Tooltip} from '@flaut-travel/react-md3e/tooltip';
const root='test-results/ui-review/2026-11-28/tooltip/';
const files=['packages/react-md3e/dist/components/tooltip/tooltip.component.js','packages/react-md3e/dist/components/tooltip/tooltip.styles.js','packages/react-md3e/dist/node/components/tooltip/tooltip.styles.js','packages/react-md3e/dist/tooltip.js','packages/react-md3e/dist/node/tooltip.js','packages/react-md3e/package.json'];
const evidence=[];
for(const file of files){const text=await readFile(file,'utf8');evidence.push({file,sha256:createHash('sha256').update(text).digest('hex'),clientDirective:text.startsWith('"use client";'),cssImportLines:text.split('\n').filter(l=>l.includes('import ')&&l.includes('.css')),runtimeStyleGenerator:/from ["'](?:@linaria|@emotion|styled-components)/.test(text)});}
const html=renderToString(React.createElement(Tooltip,{title:'Server description'},React.createElement('button',null,'Server trigger')));await writeFile(root+'native-node-ssr.html',html);await writeFile(root+'package-boundary.json',JSON.stringify({nativeNodeExportResolves:typeof Tooltip==='function',ssrTriggerPresent:html.includes('Server trigger'),ssrPopupPresent:html.includes('role="tooltip"'),evidence},null,2));
