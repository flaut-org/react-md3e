import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ThemeProvider, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import schemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const p=new URLSearchParams(location.search);
const mode=p.get('mode')||'basic';
const log=(type,detail={})=>{window.qa.logs.push({at:performance.now(),type,...detail});};
window.qa={logs:[],version:'search-v2'};
function App(){
 const [query,setQuery]=useState('Initial'); const [open,setOpen]=useState(false); const [parent,setParent]=useState(false); const [locked,setLocked]=useState(p.has('fieldset')); const [loading,setLoading]=useState(p.has('loading'));
 const root=useRef(null),input=useRef(null),view=useRef(null),popup=useRef(null),host=useRef(null);
 const brand=p.get('brand')||'material',scheme=p.get('scheme')||'expressive';
 const theme={...themes[brand],...schemes[scheme],cssVariables:{...themes[brand].cssVariables,...schemes[scheme].cssVariables}};
 window.qa.setOpen=setOpen;window.qa.setQuery=setQuery;window.qa.setLoading=setLoading;window.qa.setLocked=setLocked;window.qa.refs={root,input,view,popup,host};
 const props={
  id:'audited-search',label:p.has('rtl')?'البحث عن الوجهات والأماكن المحفوظة':'Search destinations',layout:p.get('layout')||'auto',
  defaultValue:p.has('long')?'A very long destination search query '.repeat(8):'Initial',name:'query',form:mode==='external'?'external-form':undefined,
  fullWidth:p.has('full'),disabled:p.has('disabled'),readOnly:p.has('readonly'),hidden:p.has('hidden'),keepMounted:p.has('keep'),defaultOpen:p.has('initial'),
  disableEscapeKeyDown:p.has('noescape'),loading,loadingText:'Searching destinations…',statusText:'50 destinations available',emptyText:'No destinations',
  inputRef:input,viewInputRef:view,ref:root,viewProps:{id:'audit-search-view',ref:popup},
  container:p.has('custom')?()=>host.current:undefined,
  onChange:(event,value,reason)=>{log('change',{value,reason,event:event.type});if(mode==='controlled')setQuery(value);},
  onSearch:(event,value)=>{log('search',{value,event:event.type});if(p.has('cancelsearch'))return false;if(p.has('preventsearch'))event.preventDefault();},
  onOpenChange:(next,event)=>{log('open',{next,event:event.type});if(p.has('vetoopen'))return false;if(mode==='controlled'||mode==='freezeopen')setOpen(mode==='freezeopen'?false:next);},
  onClose:(event,reason)=>{log('close',{reason,event:event.type});if(p.has('vetoclose'))return false;if(p.has('preventclose'))event.preventDefault();},
  ...(mode==='controlled'||mode==='freezevalue'?{value:query}:{}),...(mode==='controlled'||mode==='freezeopen'?{open}:{}),
  inputProps:{autoComplete:'off',onFocus:e=>log('inputfocus',{id:e.currentTarget.id}),onBlur:e=>log('inputblur',{id:e.currentTarget.id})},
  trailing:<button type="button" aria-label="Voice search" onClick={()=>log('voice')}>◎</button>,
  viewTrailing:<button type="button" aria-label="View options" onClick={()=>log('options')}>⋮</button>,
 };
 const children=p.has('empty')?undefined:<div id="results-content" data-testid="results-content"><p>Suggestions and destinations</p><button type="button" data-testid="result-first" onClick={()=>log('result',{value:'Paris'})}>Paris</button><button type="button" disabled data-testid="result-disabled">Disabled city</button><a href="#selected" data-testid="result-last" onClick={e=>{e.preventDefault();log('result',{value:'Rome'});}}>Rome</a><label>Result filter<input data-testid="result-filter" defaultValue="Retained" onKeyDown={e=>{if(e.key==='ArrowDown')log('nestedarrow');}}/></label>{!p.has('simple')&&<Popover aria-label="Nested options" trigger={<button type="button" data-testid="nested-trigger">Nested options</button>}><input aria-label="Nested field"/><button type="button">Nested action</button></Popover>}{p.has('long')&&Array.from({length:50},(_,i)=><p key={i}><button type="button">Destination {i+1}: long localized content London القاهرة 東京 Україна</button></p>)}</div>;
 const widget=<Search {...props}>{children}</Search>;
 return <ThemeProvider theme={theme} colorScheme={p.has('dark')?'dark':'light'} dir={p.has('rtl')?'rtl':'ltr'} data-harness-version="search-v2"><style>{`body{margin:0;font-family:Roboto,Arial,sans-serif}main{padding:32px;min-height:${p.has('scroll')?'1600px':'auto'};color:var(--md-sys-color-on-surface);background:var(--md-sys-color-surface)}section{margin:20px 0}.constraint{width:${p.has('narrow')?'240px':'auto'};${p.has('clip')?'overflow:hidden;height:110px':''}}#results-content{padding:16px}#results-content button,#results-content a{font:inherit;min-height:36px}#results-content>button,#results-content>a{margin-inline-end:8px}#results-content label{display:block;margin-block:14px}#results-content input{font:inherit}.grow [data-md3-search-input],.grow #results-content{font-size:32px}.far{margin-top:380px}`}</style><main className={p.has('largefont')?'grow':''}>
 <h1>Search QA harness</h1><input aria-label="Before sentinel"/><button onClick={()=>setParent(true)} data-testid="open-parent">Open parent dialog</button>
 <form id="external-form" onSubmit={e=>{e.preventDefault();log('external-submit',{data:[...new FormData(e.currentTarget)]});}}><button>External submit</button></form>
 {p.has('hostbefore')&&<div ref={host} data-testid="custom-host"/>}<form id="audit-form" onSubmit={e=>{e.preventDefault();log('submit',{data:[...new FormData(e.currentTarget)]});}} onReset={()=>log('reset')}>
 <section className={`constraint ${p.has('edge')?'far':''}`}><fieldset disabled={locked}><legend>Search group {p.has('legend')&&widget}</legend>{!p.has('legend')&&widget}<label>Native control<input data-testid="native-query" name="native-query" defaultValue="Initial"/></label><button type="button" data-testid="native-action">Native action</button></fieldset></section>
 <button type="reset" data-testid="reset">Native reset</button><button type="submit" data-testid="submit">Submit form</button></form>
 {!p.has('hostbefore')&&<div ref={host} data-testid="custom-host"/>}<input aria-label="After sentinel"/><p id="sibling">Stationary sibling</p><div hidden data-testid="native-hidden">Hidden native div</div>
 <Dialog open={parent} onClose={()=>setParent(false)} aria-label="Parent dialog"><DialogTitle>Parent search task</DialogTitle><DialogContent><input aria-label="Parent sentinel"/><Search label="Nested Search" layout="docked"><button type="button">Nested result</button></Search><button onClick={()=>setParent(false)}>Close parent</button></DialogContent></Dialog>
 </main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
