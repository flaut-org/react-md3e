import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CardContent as RootContent} from '@flaut-travel/react-md3e';
import {CardContent as SubContent} from '@flaut-travel/react-md3e/card';
import {writeFile,readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const dir='test-results/ui-review/2026-11-28/card-content';
const markup=renderToStaticMarkup(React.createElement(RootContent,{id:'ssr-content',lang:'ar',dir:'rtl','aria-label':'Server content'},React.createElement('h2',null,'Server heading'),React.createElement('p',null,'Readable without hydration')));
const code='import {CardContent as A} from "@flaut-travel/react-md3e";import {CardContent as B} from "@flaut-travel/react-md3e/card";console.log(JSON.stringify({type:typeof A,same:A===B}));';
const rsc=spawnSync(process.execPath,['--conditions=react-server','--input-type=module','-e',code],{encoding:'utf8'});
const moduleText=await readFile('packages/react-md3e/dist/node/components/card/card-content/card-content.component.js','utf8');
const stylesText=await readFile('packages/react-md3e/dist/node/components/card/card-content/card-content.styles.js','utf8');
const summary={accessedAt:new Date().toISOString(),node:process.version,rootSubpathSame:RootContent===SubContent,ssrMarkup:markup,rscImport:{status:rsc.status,stdout:rsc.stdout,stderr:rsc.stderr},contentModule:{hasClientDirective:/['"]use client['"]/.test(moduleText),hasHooks:/\b(useState|useEffect|useContext|useLayoutEffect)\b/.test(moduleText),imports:[...moduleText.matchAll(/from "([^"]+)"/g)].map(m=>m[1])},styleModule:{hasClientDirective:/['"]use client['"]/.test(stylesText),hasRuntimeStyling:/insertRule|createElement|linaria/.test(stylesText)}};
for(const route of ['/surfaces','/streaming']){
 const response=await fetch('http://127.0.0.1:3100'+route,{signal:AbortSignal.timeout(25000)});const html=await response.text();summary[route]={status:response.status,htmlBytes:html.length,contentPartCount:(html.match(/data-md3-card-content/g)||[]).length,containsExpected:route==='/surfaces'?html.includes('A server-created surface.'):html.includes('Streamed card content'),containsStreamedCard:html.includes('data-testid="streamed-card"')};
}
await writeFile(`${dir}/raw/server-results.json`,JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
