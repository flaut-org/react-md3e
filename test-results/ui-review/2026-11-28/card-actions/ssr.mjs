import React, { Suspense } from 'react';
import { renderToStaticMarkup, renderToPipeableStream } from 'react-dom/server';
import { CardActions as rootCardActions } from '@flaut-travel/react-md3e';
import { CardActions } from '@flaut-travel/react-md3e/card';
import { readFile, writeFile } from 'node:fs/promises';
import { Writable } from 'node:stream';
const root='test-results/ui-review/2026-11-28/card-actions/';
const element=React.createElement(CardActions,{id:'server-actions','data-server':'yes'},React.createElement('button',{type:'button'},'Server action'));
const html=renderToStaticMarkup(element);await writeFile(root+'raw/node-ssr.html',html);
let ready=false;const wait=new Promise(r=>setTimeout(()=>{ready=true;r();},40));
function StreamedActions(){if(!ready)throw wait;return React.createElement(CardActions,{id:'streamed-actions'},React.createElement('a',{href:'#done'},'Streamed action'));}
const chunks=[];const sink=new Writable({write(chunk,encoding,callback){chunks.push({at:new Date().toISOString(),text:chunk.toString()});callback();}});
const done=new Promise((resolve,reject)=>{sink.on('finish',resolve);sink.on('error',reject);});
const stream=renderToPipeableStream(React.createElement(Suspense,{fallback:React.createElement('p',null,'Waiting')},React.createElement(StreamedActions)),{onShellReady(){stream.pipe(sink);},onError(e){chunks.push({error:String(e)});}});await done;await writeFile(root+'raw/node-stream.json',JSON.stringify(chunks,null,2));
const emitted=await readFile('packages/react-md3e/dist/components/card/card-actions/card-actions.component.js','utf8');const emittedNode=await readFile('packages/react-md3e/dist/node/components/card/card-actions/card-actions.component.js','utf8');
await writeFile(root+'raw/node-server-contract.json',JSON.stringify({rootSubpathSame:rootCardActions===CardActions,html,hasClientDirective:/['"]use client['"]/.test(emitted),hasHooks:/\buse(State|Effect|LayoutEffect|Context|Memo|Ref)\b/.test(emitted),nodeGraphCssImport:/import.*\.css/.test(emittedNode),streamContainsActions:chunks.some(c=>c.text?.includes('streamed-actions')),streamHasFallback:chunks.some(c=>c.text?.includes('Waiting')),streamChunks:chunks.length},null,2));
console.log('SSR, stream and emitted static-module diagnostics saved.');
