import {chromium,firefox,webkit} from 'playwright';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const base='test-results/ui-review/2026-11-28/switch';
const url='http://127.0.0.1:6206/'+base+'/native-form-reset.html';
const out={component:'Switch',scope:'Native uncontrolled form reset only; controlled reset excluded',startedAt:new Date().toISOString(),firstUiCheckAt:null,publicApi:{defaultChecked:'explicit boolean false/true, uncontrolled',name:'switch-false/switch-true',value:'enabled',checkedProp:false,applicationResetStateHandler:false,applicationRemount:false,resetEventLogOnly:true,publicPackage:'@flaut-travel/react-md3e'},method:{realUserToggles:'Playwright real pointer click on each Switch and equivalent bare native checkbox',resetMethods:['Actual button type=reset click','DOM HTMLFormElement.reset()'],settling:'650ms plus two requestAnimationFrame callbacks after native reset',criteria:'SW-13 in native-form-reset-inventory.md, saved before this follow-up UI observation',onChangeOnResetRequired:false,geometryTolerancePx:.5},browsers:{},cases:[],errors:[]};
const q=id=>`[data-qa="${id}"]`;
const save=()=>writeFile(base+'/native-form-reset-control.json',JSON.stringify(out,null,2));
async function snapshot(page){return page.evaluate(()=>{
 const state=window.switchNativeReset;
 const controls={};
 for(const initial of [false,true]){
  const key=String(initial),root=state.roots[key],input=state.inputs[key],native=document.querySelector(`[data-qa="native-${key}"]`),r=root.getBoundingClientRect(),thumb=root.querySelector('[data-md3-switch-handle]').getBoundingClientRect();
  controls[key]={initial,switch:{nativeChecked:input.checked,nativeDefaultChecked:input.defaultChecked,nativeCheckedAttribute:input.hasAttribute('checked'),ariaChecked:root.getAttribute('aria-checked'),dataChecked:root.hasAttribute('data-checked'),dataUnchecked:root.hasAttribute('data-unchecked'),thumbCenterFromRoot:thumb.x+thumb.width/2-r.x,thumbWidth:thumb.width,rootWidth:r.width,rootHeight:r.height,name:input.name,value:input.value},bareNative:{checked:native.checked,defaultChecked:native.defaultChecked,checkedAttribute:native.hasAttribute('checked'),name:native.name,value:native.value}};
 }
 return {time:performance.now(),version:state.version,controls,formData:[...new FormData(document.getElementById('native-reset-form'))],logs:[...state.logs],activeElement:document.activeElement?.getAttribute('data-qa')};
});}
async function settled(page){await page.waitForTimeout(650);await page.evaluate(async()=>{await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);});}
for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
 let browser;
 try{
  await mkdir('/private/tmp/react-md3e-qa-firefox-switch',{recursive:true});
  browser=await type.launch({headless:true,...(engine==='firefox'?{env:{...process.env,CFFIXED_USER_HOME:'/private/tmp/react-md3e-qa-firefox-switch'}}:{})});out.browsers[engine]=browser.version();
  const page=await browser.newPage({viewport:{width:900,height:700},deviceScaleFactor:1});page.setDefaultTimeout(6000);page.on('pageerror',e=>out.errors.push({engine,kind:'pageerror',error:String(e)}));
  for(const method of ['reset-button','form-reset-api']){
   const executionStartedAt=new Date().toISOString();
   const response=await page.goto(url);await page.waitForFunction(()=>window.switchNativeReset?.version==='switch-native-reset-v1'&&window.switchNativeReset.inputs.true);await page.evaluate(()=>document.fonts.ready);
   if(!out.firstUiCheckAt){out.firstUiCheckAt=new Date().toISOString();await save();}
   const initial=await snapshot(page);
   await page.screenshot({path:`${base}/images/native-reset-${engine}-${method}-initial.png`,animations:'allow'});
   for(const original of [false,true]){await page.locator(q('switch-'+original)).click();await page.locator(q('native-'+original)).click();}
   await settled(page);const toggled=await snapshot(page);
   await page.screenshot({path:`${base}/images/native-reset-${engine}-${method}-toggled.png`,animations:'allow'});
   const resetIssuedAt=new Date().toISOString();
   if(method==='reset-button'){await page.locator(q('native-reset-button')).click();}else{await page.evaluate(()=>document.getElementById('native-reset-form').reset());}
   await settled(page);const afterReset=await snapshot(page);
   await page.screenshot({path:`${base}/images/native-reset-${engine}-${method}-after-reset.png`,animations:'allow'});
   const comparison=Object.fromEntries(Object.entries(afterReset.controls).map(([key,v])=>[key,{nativeRestored:v.switch.nativeChecked===v.initial,bareNativeRestored:v.bareNative.checked===v.initial,ariaMatchesNative:(v.switch.ariaChecked==='true')===v.switch.nativeChecked,dataMatchesNative:v.switch.dataChecked===v.switch.nativeChecked,thumbMatchesNative:Math.abs(v.switch.thumbCenterFromRoot-(v.switch.nativeChecked?36:16))<=.5,ariaRestored:(v.switch.ariaChecked==='true')===v.initial}]));
   out.cases.push({engine,method,executionStartedAt,resetIssuedAt,completedAt:new Date().toISOString(),status:response.status(),initial,toggled,afterReset,comparison,resetCallbacks:{switchBefore:toggled.logs.filter(x=>x.kind==='switch-change').length,switchAfter:afterReset.logs.filter(x=>x.kind==='switch-change').length,nativeBefore:toggled.logs.filter(x=>x.kind==='native-change').length,nativeAfter:afterReset.logs.filter(x=>x.kind==='native-change').length,resetEvents:afterReset.logs.filter(x=>x.kind==='form-reset').length},evidence:[`${base}/images/native-reset-${engine}-${method}-initial.png`,`${base}/images/native-reset-${engine}-${method}-toggled.png`,`${base}/images/native-reset-${engine}-${method}-after-reset.png`]});await save();
  }
 }catch(error){out.errors.push({engine,kind:'execution',error:String(error),stack:error.stack});await save();}finally{await browser?.close();}
}
out.completedAt=new Date().toISOString();out.outcome=out.errors.length?'UNVERIFIED':'OBSERVED: inspect comparison and native/proxy alignment; no inferred cross-component outcome';await save();
console.log(JSON.stringify({startedAt:out.startedAt,firstUiCheckAt:out.firstUiCheckAt,browsers:out.browsers,errors:out.errors,cases:out.cases.map(c=>({engine:c.engine,method:c.method,comparison:c.comparison,resetCallbacks:c.resetCallbacks,initialForm:c.initial.formData,toggledForm:c.toggled.formData,resetForm:c.afterReset.formData}))},null,2));
