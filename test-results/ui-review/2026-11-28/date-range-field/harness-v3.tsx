import React, {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {DateRangeField, ThemeProvider, Dialog, DialogTitle, DialogContent, Button, Popover} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import themes from '../../../../stories/themes.generated.json';
const params=new URLSearchParams(location.search);
const mode=params.get('mode')||'core';
const scheme=params.get('scheme')||'light';
const direction=params.get('dir')||'ltr';
const locale=params.get('locale')||'en-US';
const scale=Number(params.get('scale')||1);
const theme=structuredClone(themes[params.get('brand')||'material']);
if(scale!==1){for(const [key,value] of Object.entries(theme.cssVariables)){if(key.includes('typescale')&&/(size|line-height)$/.test(key)&&typeof value==='string'&&/(px|rem)$/.test(value)){theme.cssVariables[key]=`${parseFloat(value)*scale}${value.endsWith('rem')?'rem':'px'}`;}}}
const qa={version:'drf-v3',events:[],refs:{},getForm:()=>{const f=document.querySelector('form');return f?Object.fromEntries(new FormData(f)):{};}};
window.qa=qa;
function log(kind,data={}){qa.events.push({kind,...data,at:performance.now()});}
const defaults=['2024-02-29','2024-03-10'];
function Field({qaId, ...props}){return <div data-qa-field={qaId}><DateRangeField {...props} valueFormat="iso" locale={locale} today="2024-02-29" onChange={(value,context)=>{log('change',{id:qaId,value,context});props.onChange?.(value,context);}} onError={(error,value)=>log('error',{id:qaId,error,value})} ref={node=>{qa.refs[qaId]=node?.tagName||null;}} inputRef={node=>{qa.refs[`${qaId}Input`]=node?.tagName||null;}}/></div>;}
function App(){
 const [value,setValue]=useState(defaults);
 const [locked,setLocked]=useState(false);
 const [cancel,setCancel]=useState(false);
 const [dialog,setDialog]=useState(false);
 const [fieldset,setFieldset]=useState(true);
 const form=useRef(null);
 useEffect(()=>{const f=form.current;if(!f){return;}const cap=(e)=>{qa.lastResetEvent=e;log('reset-capture',{prevented:e.defaultPrevented,trusted:e.isTrusted});if(cancel&&params.get('cancel')==='capture'){e.preventDefault();}queueMicrotask(()=>log('reset-final',{prevented:e.defaultPrevented,trusted:e.isTrusted,form:Object.fromEntries(new FormData(f))}));};const native=(e)=>{if(cancel&&params.get('cancel')==='native'){e.preventDefault();}log('reset-native',{prevented:e.defaultPrevented,trusted:e.isTrusted});};f.addEventListener('reset',cap,true);f.addEventListener('reset',native);return()=>{f.removeEventListener('reset',cap,true);f.removeEventListener('reset',native);};},[cancel]);
 return <ThemeProvider data-harness-version="drf-v3" theme={theme} colorScheme={scheme} dir={direction} style={{fontFamily:'Roboto,sans-serif',minHeight:'100vh',background:'light-dark(#fffbfe,#171419)',color:'light-dark(#1d1b20,#e6e1e5)'}}><main style={{padding:20,maxWidth:900}}><h1 style={{fontSize:24}}>DateRangeField QA — {mode}</h1><input aria-label="Before sentinel" id="before" placeholder="Before"/>
 {mode==='core'&&<form ref={form} onSubmit={e=>{e.preventDefault();log('submit',{form:Object.fromEntries(new FormData(e.currentTarget))});}} onInvalid={e=>log('invalid',{target:e.target.id,message:e.target.validationMessage})}>
 <section><h2>Single</h2><Field qaId="single" label="Travel dates" name="trip" clearable fullWidth helperText="MM/DD/YYYY – MM/DD/YYYY"/></section>
 <section><h2>Multi</h2><Field qaId="multi" fieldType="multi-input" startLabel="Departure" endLabel="Return" name="multi" clearable fullWidth helperText="MM/DD/YYYY"/></section>
 <section><h2>Constraints</h2><Field qaId="bounds" label="Bounded dates" name="bounds" minDate="2024-02-01" maxDate="2024-03-31" required fullWidth helperText="February through March 2024"/></section>
 <section><h2>Predicate</h2><Field qaId="predicate" label="Endpoint predicate" name="predicate" fullWidth shouldDisableDate={(day,position)=>position==='end'&&day.toString()==='2024-03-10'}/></section>
 <button type="submit">Submit form</button></form>}
 {mode==='forms'&&<><label><input type="checkbox" checked={cancel} onChange={e=>setCancel(e.target.checked)}/>Cancel reset</label><form ref={form} id="qa-form" onReset={e=>{log('reset-react-before',{prevented:e.defaultPrevented,trusted:e.nativeEvent.isTrusted});if(cancel&&(!params.get('cancel')||params.get('cancel')==='react')){e.preventDefault();}log('reset-react-after',{prevented:e.defaultPrevented});}} onSubmit={e=>{e.preventDefault();log('submit',{form:Object.fromEntries(new FormData(e.currentTarget))});}}>
 <Field qaId="resetSingle" label="Reset single" defaultValue={defaults} name="trip" clearable fullWidth/>
 <Field qaId="resetMulti" fieldType="multi-input" startLabel="Reset start" endLabel="Reset end" defaultValue={defaults} startName="depart" endName="arrive" clearable fullWidth/>
 <label>Bare single <input aria-label="Bare single" name="bareSingle" defaultValue="02/29/2024 – 03/10/2024"/></label><label>Bare start <input aria-label="Bare start" name="bareStart" defaultValue="02/29/2024"/></label><label>Bare end <input aria-label="Bare end" name="bareEnd" defaultValue="03/10/2024"/></label>
 <button type="reset">Reset form</button><button type="submit">Submit form</button></form>
 <Field qaId="external" label="External dates" name="external" form="qa-form" defaultValue={defaults}/></>}
 {mode==='rules'&&<form ref={form} onSubmit={e=>{e.preventDefault();log('submit',{form:Object.fromEntries(new FormData(e.currentTarget))});}} onInvalid={e=>log('invalid',{target:e.target.id,message:e.target.validationMessage})}>
 <Field qaId="past" label="No past dates" disablePast name="past" fullWidth/>
 <Field qaId="future" label="No future dates" disableFuture name="future" fullWidth/>
 <Field qaId="month" label="No April" shouldDisableMonth={day=>{log('monthPredicate',{value:day.toString()});return day.month===4;}} name="month" fullWidth/>
 <Field qaId="year" label="No 2025" shouldDisableYear={day=>{log('yearPredicate',{value:day.toString()});return day.year===2025;}} name="year" fullWidth/>
 <Field qaId="yearFirst" label="Year first" format="yyyy-MM-dd" name="yearFirst" fullWidth onInput={e=>log('native-input',{type:e.type,value:e.currentTarget.value})}/>
 <DateRangeField label="Temporal range" today="2024-02-29" onChange={(value,context)=>log('temporal-change',{value:value.map(x=>x?.toString()??null),types:value.map(x=>x?.constructor.name??null),context})}/>
 <button type="submit">Submit rules</button></form>}
 {mode==='controlled'&&<form ref={form}><Field qaId="echo" label="Echoed controlled" value={value} onChange={setValue} name="echo" fullWidth clearable/><Field qaId="frozen" label="Frozen controlled" value={defaults} name="frozen" fullWidth clearable/><button type="button" onClick={()=>setValue(['2025-01-01','2025-01-04'])}>External replacement</button><button type="reset">Reset controlled</button></form>}
 {mode==='disabled'&&<form ref={form}><label><input type="checkbox" checked={fieldset} onChange={e=>setFieldset(e.target.checked)}/>Disable fieldset</label><fieldset disabled={fieldset}><legend><Field qaId="legend" label="Legend dates" defaultValue={defaults} name="legend" clearable/><input aria-label="Native legend" name="nativeLegend" defaultValue="enabled"/></legend><Field qaId="fieldset" label="Fieldset dates" defaultValue={defaults} name="fieldset" clearable/><input aria-label="Native fieldset" name="nativeFieldset" defaultValue="disabled"/></fieldset><Field qaId="disabled" label="Disabled dates" defaultValue={defaults} name="disabled" disabled clearable/><Field qaId="readonly" label="Readonly dates" defaultValue={defaults} name="readonly" readOnly clearable/><input aria-label="Native readonly" name="nativeReadonly" defaultValue="read only" readOnly/></form>}
 {mode==='layout'&&<div style={{width:params.get('width')||'280px',maxWidth:'100%',overflow:'hidden',border:'1px dashed #888',padding:4,boxSizing:'border-box'}} data-layout-host><Field qaId="longSingle" label="Дуже довга дата початку та завершення туристичної подорожі" name="long" clearable fullWidth defaultValue={defaults} helperText="Дати подорожі у форматі день/місяць/рік"/><Field qaId="longMulti" fieldType="multi-input" startLabel="Надзвичайно довга дата відправлення" endLabel="Надзвичайно довга дата повернення" name="longmulti" clearable fullWidth defaultValue={defaults} helperText="День/місяць/рік"/></div>}
 {mode==='motion'&&<div data-motion-host style={{width:560,maxWidth:'100%'}}><Field qaId="motion" variant={params.get('variant')||'outlined'} label="Motion dates" fullWidth clearable/></div>}
 {mode==='nested'&&<><Button onClick={()=>setDialog(true)}>Open booking</Button><div style={{width:280,height:130,overflow:'hidden',transform:'translateZ(0)',border:'1px solid #777'}}><Field qaId="hidden" label="Clipped parent dates" fullWidth clearable defaultValue={defaults}/></div><Dialog open={dialog} onClose={()=>setDialog(false)} role="dialog" aria-label="Booking dialog" data-qa-dialog><DialogTitle>Booking integration</DialogTitle><DialogContent><Field qaId="dialog" label="Dialog dates" fullWidth clearable defaultValue={defaults}/><Popover trigger={<Button>Open extra dates</Button>} aria-label="Extra date details"><Field qaId="popover" label="Popover dates" clearable defaultValue={defaults}/></Popover><Button onClick={()=>setDialog(false)}>Close booking</Button></DialogContent></Dialog></>}
 <input aria-label="After sentinel" id="after" placeholder="After"/><style>{`body{margin:0}section{margin:16px 0}h2{font-size:18px;margin:8px 0}[data-qa-field]{margin:16px 0}main>button,form>button{margin:8px}input:not([type=hidden]){box-sizing:border-box}form>label{display:inline-block}#before,#after{margin:8px 0;max-width:100%}`}</style></main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
