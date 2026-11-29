import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Tabs, TabList, Tab, TabPanel, ThemeProvider, Dialog, DialogTitle, DialogContent, Button, Popover } from '@flaut-travel/react-md3e';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const q=new URLSearchParams(location.search);
const mode=q.get('mode')||'basic';
const idmode=q.get('ids')||'omit';
const brand=q.get('brand')||'material';
const scheme=q.get('motion')||'expressive';
const dir=q.get('dir')||'ltr';
const dark=q.get('dark')==='1';
const theme={...themes[brand],...motionSchemes[scheme],cssVariables:{...themes[brand].cssVariables,...motionSchemes[scheme].cssVariables}};
const events=[];
let sequence=0;
window.qa={events,version:'tab-panel-v2',mode,idmode};
const log=(type,extra={})=>events.push({type,time:performance.now(),...extra});
document.addEventListener('focusin',e=>log('focus',{target:e.target.id||e.target.getAttribute('aria-label')||e.target.tagName}));
function panelIds(i){return idmode==='panel'||idmode==='both'?{id:`consumer-panel-${i}`} : (idmode==='undefined'||idmode==='panel-undefined')?{id:undefined}:{};}
function tabIds(i){return idmode==='tab'||idmode==='both'?{id:`consumer-tab-${i}`} : idmode==='undefined'?{id:undefined}:{};}
function Stateful({name}){
 const [count,setCount]=useState(0);const token=useRef(++sequence);
 return <div data-child={name} data-identity={token.current}>
  <label>{name} input <input aria-label={`${name} input`} defaultValue={`${name} initial`} /></label>
  <button type="button" onClick={()=>{setCount(c=>c+1);log('child-click',{name});}}>{name} count {count}</button>
 </div>;
}
function PublicTabs({dialog=false}){
 const staticOnly=mode==='static';
 const [value,setValue]=useState(null);
 const baseProps=mode==='null'?{value}:mode==='fixed'?{value:0}:{defaultValue:0};
 return <>
 <Tabs {...baseProps} id={dialog?'dialog-tabs':'public-tabs'} data-testid={dialog?'dialog-tabs':'public-tabs'} onChange={(event,next)=>log('change',{value:next,event:event.type})}>
  <TabList aria-label={dialog?'Dialog sections':'Panel sections'} id={dialog?'dialog-list':'public-list'}>
   <Tab value={0} {...tabIds(0)}>Overview</Tab><Tab value="one" {...tabIds(1)}>Details</Tab>
  </TabList>
  <TabPanel value={0} keepMounted={mode==='keep'} {...panelIds(0)} data-testid={dialog?'dialog-panel-a':'panel-a'} title="Native panel title" data-contract="forwarded" className="consumer-panel" style={{lineHeight:1.6}} ref={node=>{window.qa.ref=node?{tag:node.tagName,id:node.id,title:node.title,contract:node.dataset.contract,className:node.className,lineHeight:node.style.lineHeight}:null;}} onClick={()=>log('panel-click',{value:0})}>
   {(mode==='boundary'||mode==='clipped')?<><p id="breakable-copy">{dir==='rtl'?'رحلة إلى المدينة مع محتوى واضح وقراءة مريحة. '.repeat(12):'Related travel information wraps in the available content area. '.repeat(12)}</p><label>Boundary input <input aria-label="Boundary input" style={{width:'100%',boxSizing:'border-box'}} /></label><button type="button" onClick={()=>log('boundary-click')}>Read details</button></>:
   mode==='nested'?<><p>Parent overview content</p><Tabs defaultValue="inner-a" data-testid="inner-tabs"><TabList aria-label="Inner sections"><Tab value="inner-a">Inner first</Tab><Tab value="inner-b">Inner second</Tab></TabList><TabPanel value="inner-a">Inner first content</TabPanel><TabPanel value="inner-b">Inner second content</TabPanel></Tabs></>:
   staticOnly?<p>Overview static reading content.</p>:dialog?<><p>Overview content remains coupled with the dialog surface.</p><input aria-label="Dialog panel input" defaultValue="dialog" /><Popover trigger={<button type="button">Panel help</button>} aria-label="Nested panel help"><input aria-label="Nested help input" defaultValue="nested" /></Popover></>:<Stateful name="Overview"/>}
  </TabPanel>
  <TabPanel value="one" {...panelIds(1)} data-testid={dialog?'dialog-panel-b':'panel-b'} style={{lineHeight:1.6}}>
   {staticOnly?<p>Details static reading content.</p>:dialog?<><p>Details content remains coupled with the dialog surface.</p><input aria-label="Dialog detail input" defaultValue="details" /></>:<Stateful name="Details"/>}
  </TabPanel>
 </Tabs>
 {mode==='null'&&<button type="button" onClick={()=>setValue(0)}>Select overview externally</button>}
 </>;
}
function BaseControl(){return <BaseTabs.Root defaultValue={0} id="base-control"><BaseTabs.List aria-label="Base sections"><BaseTabs.Tab value={0} {...tabIds(0)}>Base overview</BaseTabs.Tab><BaseTabs.Tab value="one" {...tabIds(1)}>Base details</BaseTabs.Tab></BaseTabs.List><BaseTabs.Panel value={0} {...panelIds(0)}>Base overview content</BaseTabs.Panel><BaseTabs.Panel value="one" {...panelIds(1)}>Base details content</BaseTabs.Panel></BaseTabs.Root>;}
function App(){
 const [open,setOpen]=useState(false);
 return <ThemeProvider theme={theme} colorScheme={dark?'dark':'light'} dir={dir} data-harness-version="tab-panel-v2" style={{fontFamily:'Roboto, sans-serif',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',minHeight:'100vh'}}>
 <main style={{padding:16,maxWidth:['boundary','clipped','hidden'].includes(mode)?260:720, fontSize:q.get('large')==='1'?'32px':'16px',overflow:mode==='hidden'?'hidden':(mode==='boundary'||mode==='clipped')?'auto':undefined,maxHeight:mode==='clipped'?320:undefined,transform:mode==='clipped'||mode==='hidden'?'translateX(0)':undefined}} id="parent"><h1 style={{fontSize:24}}>TabPanel independent QA</h1>
 <input aria-label="Before sentinel" id="before" />
 {mode==='dialog'?<><Button onClick={()=>setOpen(true)} id="open-dialog">Open panel dialog</Button><Dialog open={open} onClose={()=>setOpen(false)} role="dialog" data-testid="integration-dialog"><DialogTitle>Panel integration</DialogTitle><DialogContent><PublicTabs dialog/><Button onClick={()=>setOpen(false)} id="close-dialog">Close panel dialog</Button></DialogContent></Dialog></>:mode==='base'?<BaseControl/>:<PublicTabs/>}
 <input aria-label="After sentinel" id="after" />
 <div id="native-controls"><input aria-label="Native before"/><button type="button" id="bare-button">Native button</button><div tabIndex={0} id="bare-panel">Native focusable reading region</div><input aria-label="Native after"/></div>
 </main></ThemeProvider>;
}
createRoot(document.getElementById('app')).render(<App/>);
