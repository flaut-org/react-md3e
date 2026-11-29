import React,{useState} from 'react';
import { createRoot } from 'react-dom/client';
import { SearchBar,ThemeProvider } from '@flaut-travel/react-md3e';
import { Input as BaseInput } from '@base-ui/react/input';
import '@fontsource/roboto/400.css';
(window as any).resetLog=[];
const log=(kind:string,detail:any={})=>(window as any).resetLog.push({time:performance.now(),kind,...detail});
function Pair({id,cancel}:{id:string,cancel?:boolean}){
 const [controlled,setControlled]=useState('Initial');
 return <form id={id} onReset={e=>{log('React reset',{id,defaultPrevented:e.defaultPrevented});if(cancel){e.preventDefault();log('React prevented',{id,defaultPrevented:e.defaultPrevented});}}}>
  <h2>{id}</h2>
  <SearchBar label={`${id} SearchBar`} id={`${id}-bar`} name="q" defaultValue="Initial" onChange={(e,value,reason)=>log('SearchBar change',{id,event:e.type,value,reason,defaultPrevented:e.defaultPrevented})} />
  <label>Bare uncontrolled <input id={`${id}-bare`} name="bare" defaultValue="Initial" /></label>
  <label>Base UI uncontrolled <BaseInput id={`${id}-base`} name="base" defaultValue="Initial" onChange={e=>log('Base change',{id,value:e.target.value})} /></label>
  <SearchBar label={`${id} controlled SearchBar`} id={`${id}-controlled`} name="controlled" value={controlled} onChange={(e,value,reason)=>{log('Controlled change',{id,event:e.type,value,reason});setControlled(value);}} />
  <button type="reset" id={`${id}-reset`}>Reset {id}</button>
 </form>;
}
createRoot(document.querySelector('#root')!).render(<ThemeProvider data-harness-version="search-bar-reset-v1"><main style={{padding:24,fontFamily:'Roboto,sans-serif'}}><Pair id="react" cancel/><Pair id="native"/><Pair id="capture"/><Pair id="program"/><Pair id="ordinary"/></main></ThemeProvider>);
