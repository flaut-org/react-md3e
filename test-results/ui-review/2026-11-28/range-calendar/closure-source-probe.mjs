import { chromium } from '@playwright/test';
import { writeFile,stat } from 'node:fs/promises';
const dir=new URL('.',import.meta.url).pathname;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1100}});
p.setDefaultTimeout(20000);
const url='https://m3.material.io/components/date-pickers/specs';
const response=await p.goto(url,{waitUntil:'domcontentloaded'});
let readyError;
try{await p.getByText('Anatomy',{exact:true}).first().waitFor({timeout:30000});}catch(e){readyError=e.message;}
const data=await p.evaluate(()=>({title:document.title,finalURL:location.href,bodyLength:document.body.innerText.length,headings:[...document.querySelectorAll('h1,h2,h3')].map(h=>({tag:h.tagName,text:h.textContent})),links:[...document.querySelectorAll('a[href]')].filter(a=>/spec|guideline|accessib/i.test(a.textContent)||a.href.includes('/date-pickers/')).map(a=>({text:a.textContent,href:a.href})),mainCount:document.querySelectorAll('main').length,articleCount:document.querySelectorAll('article').length}));
await writeFile(`${dir}official-specs-initial.txt`,await p.locator('body').innerText());
await writeFile(`${dir}official-specs-probe.json`,JSON.stringify({accessDate:new Date().toISOString(),status:response?.status(),requestedURL:url,exposureSavedAt:(await stat(`${dir}source-native-exposure.md`)).mtime.toISOString(),readyError,...data},null,2));
console.log(JSON.stringify({status:response?.status(),readyError,...data}));
await b.close();
