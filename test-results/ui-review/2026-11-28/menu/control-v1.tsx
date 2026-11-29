import React, { useCallback, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, MenuItem, ThemeProvider } from '@flaut-travel/react-md3e';
import { Menu as PrimitiveMenu } from '@base-ui/react/menu';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const p = new URLSearchParams(location.search);
const events:any[]=[];
const log=(kind:string,data:any={})=>events.push({kind,...data,time:performance.now(),active:document.activeElement?.getAttribute('data-testid')||document.activeElement?.tagName});
function App(){
  const host=useRef<HTMLDivElement>(null);const trigger=useRef<HTMLButtonElement>(null);const [open,setOpen]=useState(false);const [rerender,setRerender]=useState(0);
  const container=useCallback(()=>{log('resolveContainer',{found:!!host.current});return host.current;},[]);
  (window as any).qaControl={events,host,trigger,setOpen,setRerender,version:'menu-control-v1'};
  const cancel=(event:Event)=>{if(p.has('prevent')){event.preventDefault();return;}return false;};
  const target=<div ref={host} data-testid="custom-host" style={{'--md-sys-color-surface-container-low':'#d4f0e0'} as React.CSSProperties}/>;
  const rows=[<MenuItem key="a" data-testid="a" onClick={()=>log('action',{label:'Alpha'})}>Alpha</MenuItem>,<MenuItem key="b" data-testid="b" onClick={()=>log('action',{label:'Beta'})}>Beta</MenuItem>,<MenuItem key="c" data-testid="c" onClick={()=>log('action',{label:'Charlie'})}>Charlie</MenuItem>];
  const button=<button ref={trigger} data-testid="trigger" onClick={()=>log('triggerClick')}>Menu actions</button>;
  return <ThemeProvider colorScheme="light" data-harness-version="menu-control-v1" style={{padding:40,minHeight:'100vh',fontFamily:'Roboto'}}>
    <main><h1>Menu root controls</h1>{p.get('container')==='early'&&target}
    <form onSubmit={(event)=>{event.preventDefault();log('submit');}}><button data-testid="before" type="button" onClick={()=>log('before')}>Before</button>
    {p.has('primitive')?<PrimitiveMenu.Root modal onOpenChange={(next,details)=>{log('primitiveChange',{next,reason:details.reason,event:details.event.type});if(p.has('cancel')&&!next){details.cancel();}}}><PrimitiveMenu.Trigger data-testid="trigger">Menu actions</PrimitiveMenu.Trigger><PrimitiveMenu.Portal><PrimitiveMenu.Positioner sideOffset={4}><PrimitiveMenu.Popup data-testid="menu" style={{background:'white',padding:8}}>{['Alpha','Beta','Charlie'].map((x,i)=><PrimitiveMenu.Item data-testid={['a','b','c'][i]} key={x}>{x}</PrimitiveMenu.Item>)}</PrimitiveMenu.Popup></PrimitiveMenu.Positioner></PrimitiveMenu.Portal></PrimitiveMenu.Root>:<Menu data-testid="menu" trigger={button} loopFocus={p.get('loop')!=='false'} modal={p.get('modal')!=='false'} {...(p.has('controlled')?{open}: {})} {...(p.has('container')?{container}: {})}
      onOpenChange={(next,event)=>{log('openChange',{next,type:event.type,prevented:event.defaultPrevented});if(p.get('cancel')==='change'&&!next){return cancel(event);}if(p.has('controlled')){setOpen(next);}}}
      onClose={(event,reason)=>{log('close',{reason,type:event.type,prevented:event.defaultPrevented});if(p.get('cancel')==='close'){return cancel(event);}}}>{rows}</Menu>}
    <button data-testid="after" type="button" onClick={()=>log('outsideAction')}>Outside action</button></form>
    {p.get('container')==='late'&&target}<p data-testid="stable">Counter {rerender}</p>
    <div style={{height:1000}}/>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
