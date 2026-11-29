import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Slider} from '@flaut-travel/react-md3e';
import {readFile,writeFile} from 'node:fs/promises';
const names=i=>i===0?'Minimum':'Maximum';
const cases=[['clamp-high',{defaultValue:200}],['sorted-range',{variant:'range',defaultValue:[80,20],getAriaLabel:names}],['fractional-grid',{min:-.3,max:.7,step:.1,defaultValue:.2}],['invalid-bounds',{min:1,max:1}],['invalid-step',{step:0}],['invalid-range-separation',{variant:'range',minStepsBetweenValues:101,getAriaLabel:names}],['1001-marks',{marks:true,step:.1}],['too-many-marks',{marks:true,step:.01}]];
const results=[];for(const [id,props]of cases){try{const html=renderToStaticMarkup(React.createElement(Slider,{label:id,...props}));results.push({id,htmlLength:html.length,values:[...html.matchAll(/aria-valuenow="([^"]+)"/g)].map(m=>m[1]),error:null});}catch(e){results.push({id,error:{name:e.name,message:e.message}});}}
const files=['packages/react-md3e/dist/components/slider/slider.component.js','packages/react-md3e/dist/node/index.js','packages/react-md3e/dist/components/slider/index.js','packages/react-md3e/dist/theme/theme-provider/theme-provider.component.js'];const boundaries=[];for(const file of files){try{const content=await readFile(file,'utf8');boundaries.push({file,starts:content.slice(0,180),hasUseClient:content.startsWith('"use client"')||content.startsWith("'use client'"),runtimeStyleInsertion:/insertRule|insertAdjacentHTML|createElement\(["']style/.test(content)});}catch(e){boundaries.push({file,error:String(e)});}}
await writeFile('test-results/ui-review/2026-11-28/slider/raw/api-boundaries.json',JSON.stringify({cases:results,boundaries},null,2));console.log(JSON.stringify({cases:results,boundaries},null,2));
