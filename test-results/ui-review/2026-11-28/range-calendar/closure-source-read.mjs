import { chromium } from '@playwright/test';
import {writeFile}from'node:fs/promises';
const dir=new URL('.',import.meta.url).pathname;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1100}});p.setDefaultTimeout(25000);
const entries=[];
const url='https://m3.material.io/components/date-pickers/specs';const response=await p.goto(url,{waitUntil:'domcontentloaded'});
await p.getByRole('heading',{name:'Tokens & specs',exact:true}).waitFor();
async function capture(slug,status){const article=p.locator('article');const body=await article.innerText();await writeFile(`${dir}official-${slug}.txt`,body);const entry={requestedURL:`https://m3.material.io/components/date-pickers/${slug}`,finalURL:p.url(),status,accessDate:new Date().toISOString(),ready:'exact article heading or changed article body after actual component tab link',articleChars:body.length,title:await p.title(),headings:await article.locator('h1,h2,h3').allTextContents(),links:await article.locator('a[href]').evaluateAll(xs=>xs.filter(x=>/touch|accessib|date-pickers|spec|guideline/.test(x.href)).map(x=>({text:x.textContent,url:x.href})))};entries.push(entry);return body;}
let prior=await capture('specs',response?.status());
for(const slug of ['guidelines','accessibility']){const nextURL=`https://m3.material.io/components/date-pickers/${slug}`;let docStatus=null;const onResponse=r=>{if(r.url().split('#')[0]===nextURL)docStatus=r.status();};p.on('response',onResponse);await p.locator(`a[href="/components/date-pickers/${slug}"],a[href="${nextURL}"]`).first().click();await p.waitForURL(nextURL);await p.waitForFunction(old=>{const a=document.querySelector('article');return a&&a.innerText.length>500&&a.innerText!==old;},prior);await p.evaluate(()=>document.fonts.ready);prior=await capture(slug,docStatus??'SPA client navigation, initial document200');p.off('response',onResponse);}
await writeFile(`${dir}official-exact-browser-read.json`,JSON.stringify(entries,null,2));
const body=await p.locator('article').innerText();const target=p.getByText(/48dp|48 dp|touch target/i).filter({visible:true});console.log(JSON.stringify({entries,touchTexts:await target.allTextContents()}));
await p.getByText(/48dp|48 dp/).last().scrollIntoViewIfNeeded();
await p.screenshot({path:`${dir}official-accessibility-touch-target-crop.png`,clip:{x:340,y:150,width:1080,height:850}});
await writeFile(`${dir}official-accessibility-touch-context.txt`,body);
await b.close();
