import React from 'react';
import {createRoot} from 'react-dom/client';
import {Switch,ThemeProvider} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import themes from './themes.json';

const logs:object[]=[];
const roots:Record<string,HTMLSpanElement|null>={};
const inputs:Record<string,HTMLInputElement|null>={};
Object.assign(window,{switchNativeReset:{version:'switch-native-reset-v1',logs,roots,inputs}});

function App(){
 return <ThemeProvider theme={themes.expressive} colorScheme="light" data-harness-version="switch-native-reset-v1" style={{padding:32,fontFamily:'Roboto,sans-serif',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',minHeight:'100vh'}}>
  <style>{`body{margin:0}h1{font-size:24px}label{display:flex;gap:16px;align-items:center;margin:20px 0}button{font:inherit;padding:10px 16px}small{display:block;margin:8px 0}`}</style>
  <h1>Switch — native uncontrolled form reset</h1>
  <small>No checked prop, application reset state handler or remount.</small>
  <form id="native-reset-form" onReset={event=>logs.push({kind:'form-reset',prevented:event.defaultPrevented,time:performance.now()})}>
   {[false,true].map(initial=><React.Fragment key={String(initial)}>
    <label><Switch defaultChecked={initial} name={`switch-${initial}`} value="enabled" aria-label={`Switch initially ${initial}`} data-qa={`switch-${initial}`} ref={node=>{roots[String(initial)]=node;}} inputRef={node=>{inputs[String(initial)]=node;}} onChange={(event,next)=>logs.push({kind:'switch-change',initial,next,type:event.type,time:performance.now()})}/><span>Switch initially {String(initial)}</span></label>
    <label><input type="checkbox" defaultChecked={initial} name={`native-${initial}`} value="enabled" aria-label={`Native initially ${initial}`} data-qa={`native-${initial}`} onChange={event=>logs.push({kind:'native-change',initial,next:event.currentTarget.checked,type:event.nativeEvent.type,time:performance.now()})}/><span>Bare checkbox initially {String(initial)}</span></label>
   </React.Fragment>)}
   <button type="reset" data-qa="native-reset-button">Native reset button</button>
  </form>
 </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
