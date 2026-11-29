import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const out=fileURLToPath(new URL('./',import.meta.url));
const data={startedAt:new Date().toISOString(),invariant:'DF-10 / retained v1 inventory',url:'http://127.0.0.1:3100/date-pickers',javaScriptEnabled:false,cssResponses:[],console:[],requestFailures:[]};
const browser=await chromium.launch({headless:true});
data.browser={name:'Chromium',version:browser.version(),os:process.platform,architecture:process.arch};
try{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:1280,height:800},locale:'en-US',timezoneId:'UTC'});
 const page=await context.newPage();
 page.on('response',response=>{if(response.request().resourceType()==='stylesheet')data.cssResponses.push({url:response.url(),status:response.status()});});
 page.on('pageerror',error=>data.console.push({type:'pageerror',message:error.message}));
 page.on('console',message=>{if(['warning','error'].includes(message.type()))data.console.push({type:message.type(),message:message.text()});});
 page.on('requestfailed',request=>data.requestFailures.push({url:request.url(),type:request.resourceType(),error:request.failure()?.errorText}));
 const response=await page.goto(data.url,{waitUntil:'networkidle',timeout:45000});
 data.httpStatus=response.status();
 const field=page.getByRole('textbox',{name:'Server date',exact:true});
 await field.waitFor({state:'visible'});
 await page.evaluate(()=>document.fonts.ready);
 data.nameMatched='Server date';data.roleMatched='textbox';data.value=await field.inputValue();data.visible=await field.isVisible();
 data.dom=await field.evaluate(input=>{
  const root=input.closest('[data-md3-date-entry]'),container=input.closest('[data-md3-field-container]'),label=container.querySelector('label'),outline=container.querySelector('fieldset');
  const rect=node=>{const r=node.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
  const typography=node=>{const s=getComputedStyle(node);return{fontFamily:s.fontFamily,fontSize:s.fontSize,lineHeight:s.lineHeight,fontWeight:s.fontWeight,color:s.color,display:s.display};};
  const border=getComputedStyle(outline);
  return{input:{id:input.id,ariaLabelledby:input.getAttribute('aria-labelledby'),valueAttribute:input.getAttribute('value'),rect:rect(input),typography:typography(input)},label:{text:label.textContent,htmlFor:label.htmlFor,rect:rect(label),typography:typography(label)},root:rect(root),container:{rect:rect(container),display:getComputedStyle(container).display,paddingInline:getComputedStyle(container).paddingInline},outline:{rect:rect(outline),borderTopWidth:border.borderTopWidth,borderTopStyle:border.borderTopStyle,borderTopColor:border.borderTopColor,borderRadius:border.borderRadius},viewport:{width:innerWidth,height:innerHeight},loadedStylesheets:[...document.styleSheets].map(sheet=>({href:sheet.href,disabled:sheet.disabled,rules:sheet.cssRules.length})),fontLoaded:document.fonts.check('16px Roboto')};
 });
 assert.equal(data.httpStatus,200);assert.equal(data.value,'02/29/2024');assert.equal(data.visible,true);
 assert.equal(data.dom.label.text,'Server date');assert.equal(data.dom.label.htmlFor,data.dom.input.id);
 assert.equal(data.dom.container.rect.width,280);assert.equal(data.dom.container.rect.height,56);
 assert.equal(data.dom.input.typography.fontSize,'16px');assert.equal(data.dom.input.typography.lineHeight,'24px');
 assert.match(data.dom.input.typography.fontFamily,/Roboto/);assert.equal(data.dom.outline.borderTopWidth,'1px');assert.equal(data.dom.outline.borderTopStyle,'solid');
 assert.ok(data.cssResponses.length>0);assert.ok(data.cssResponses.every(r=>r.status===200));assert.ok(data.dom.loadedStylesheets.some(sheet=>sheet.rules>0));
 const root=data.dom.root,clip={x:Math.max(0,root.x-12),y:Math.max(0,root.y-12),width:Math.min(root.width+24,1280-Math.max(0,root.x-12)),height:root.height+24};
 data.screenshot='test-results/ui-review/2026-11-28/date-field/df10-pre-js-server-date.png';
 await page.screenshot({path:`${out}/df10-pre-js-server-date.png`,clip,animations:'allow'});
 data.status='PASS';data.finishedAt=new Date().toISOString();
 await context.close();
}catch(error){data.status='FAIL';data.error=error.stack;}
finally{await browser.close();data.browserClosed=true;await writeFile(`${out}/df10-pre-js-server-date.json`,JSON.stringify(data,null,2));}
console.log(JSON.stringify(data,null,2));
