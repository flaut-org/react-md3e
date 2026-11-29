import { chromium, webkit, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, writeFile } from 'node:fs/promises';

const base=new URL('./',import.meta.url).pathname;
const result={at:new Date().toISOString(),aria:[],keyboard:[],a11y:[],contrast:[]};
for (const [name,engine] of Object.entries({chromium,webkit})) {
  const browser=await engine.launch({headless:true});
  const context=await browser.newContext({viewport:{width:1000,height:720},reducedMotion:'reduce'});
  for (const key of ['Tab','Alt+Tab']) {
    const page=await context.newPage();
    await page.setContent('<!doctype html><html lang="en"><title>Native comparator</title><body><button id="native-button">Native opener</button><a id="native-link" href="#details">Native details</a><button id="native-close">Close</button></body></html>');
    const focus=[];
    for(let i=0;i<4;i+=1) {
      await page.keyboard.press(key);
      focus.push(await page.evaluate(()=>document.activeElement.id||document.activeElement.tagName));
    }
    result.keyboard.push({browser:name,source:'bare native HTML',key,focus});
    await page.close();
  }
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/dialog-content-text/harness-v2.html');
  await page.locator('[data-harness-version="dct-v2"]').waitFor();
  await page.waitForFunction(()=>Boolean(window.qa));
  const set=async(values)=>{
    await page.evaluate(next=>window.qa.set(next),values);
    await page.waitForFunction(next=>Object.entries(next).every(([key,value])=>window.qa.getState()[key]===value),values);
  };
  await set({link:true});
  const key=name==='webkit'?'Alt+Tab':'Tab';
  const focus=[];
  await page.keyboard.press(key);
  focus.push(await page.evaluate(()=>document.activeElement.id));
  await expect(page.locator('#opener')).toBeFocused();
  await page.keyboard.press('Enter');
  focus.push(await page.evaluate(()=>document.activeElement.id));
  await expect(page.locator('#description-link')).toBeFocused();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(()=>window.qa.events.filter(event=>event.type==='link-activate').length)).toBe(1);
  for (const pressed of [key,key,name==='webkit'?'Alt+Shift+Tab':'Shift+Tab']) {
    await page.keyboard.press(pressed);
    focus.push(await page.evaluate(()=>document.activeElement.id));
  }
  result.keyboard.push({browser:name,source:'DCT accepted native link composition',key,focus});
  await set({link:false});
  for(const mode of ['omit','undefined','explicit']) {
    await set({undefinedDescription:mode==='undefined',explicitDescription:mode==='explicit'});
    const data=await page.getByTestId('popup').evaluate(node=>({aria:node.getAttribute('aria-describedby'),pId:node.querySelector('[data-testid="description"]').id,text:node.querySelector('[data-testid="description"]').textContent}));
    const expected=mode==='omit'?'Keep your favorite journeys together so you can find them later.':mode==='explicit'?'Explicit alternate description.':'';
    await expect(page.getByTestId('popup')).toHaveAccessibleDescription(expected);
    result.aria.push({browser:name,mode,...data});
  }
  await set({undefinedDescription:false,explicitDescription:false,scheme:'light',brand:'material'});
  const axe=await new AxeBuilder({page}).include('[data-testid="popup"]').analyze();
  result.a11y.push({browser:name,scope:'short paragraph without overflow',violations:axe.violations});
  await writeFile(`${base}raw/${name}-short-axe.json`,JSON.stringify(axe,null,2));
  for(const brand of ['material','forest']) {
    for(const scheme of ['light','dark']) {
      await set({brand,scheme});
      result.contrast.push(await page.getByTestId('description').evaluate((node,{brand,scheme})=>({brand,scheme,color:getComputedStyle(node).color,background:getComputedStyle(document.querySelector('[data-testid="popup"]')).backgroundColor,font:getComputedStyle(node).fontFamily}),{brand,scheme}));
    }
  }
  await context.close();
  await browser.close();
}
const rgb=color=>color.match(/[\d.]+/g).slice(0,3).map(Number);
const luminance=color=>rgb(color).map(c=>{const v=c/255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;}).reduce((sum,c,i)=>sum+c*[0.2126,0.7152,0.0722][i],0);
for(const row of result.contrast) {
 const a=luminance(row.color); const b=luminance(row.background);
 row.ratio=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
}
await writeFile(`${base}raw/controls.json`,JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
