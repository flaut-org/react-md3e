import React, { useState, useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Snackbar, Button, ThemeProvider, Dialog, DialogTitle, DialogContent } from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import motionSchemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const defaults = {mode:'controlled',initial:false,hold:false,veto:'',duration:null,ignoreBlur:false,action:true,actionLabel:'Undo',close:true,message:'Travel preferences saved',label:'Notifications test',closeText:'Close notification test',priority:'polite',vertical:'bottom',horizontal:'center',scheme:'light',brand:'material',motion:'expressive',dir:'ltr',scale:1,constraint:false,host:'default',nested:false,hidden:false,footer:false};
window.qaEvents=[];
function log(type,details={}){window.qaEvents.push({type,time:performance.now(),...details});}
function Consumer({config:c}){
 const [open,setOpen]=useState(c.initial); const [dialog,setDialog]=useState(c.nested);const ref=useRef(null);const customHost=useRef(null);
 useLayoutEffect(()=>{window.qa.setOpen=setOpen;window.qa.setDialog=setDialog;window.qa.getRef=()=>ref.current;},[]);
 const theme={...themes[c.brand],...motionSchemes[c.motion],cssVariables:{...themes[c.brand].cssVariables,...motionSchemes[c.motion].cssVariables,...(c.scale===2?{'--md-sys-typescale-body-medium-size':'28px','--md-sys-typescale-body-medium-line-height':'40px','--md-sys-typescale-label-large-size':'28px','--md-sys-typescale-label-large-line-height':'40px'}:{})}};
 const close=(e,reason)=>{log('close',{reason,eventType:e?.type??null,defaultPrevented:e?.defaultPrevented??null});if(c.veto==='closeFalse')return false;if(c.veto==='closePrevent'&&e)e.preventDefault();};
 const change=(next,e)=>{log('change',{open:next,eventType:e?.type??null,defaultPrevented:e?.defaultPrevented??null});if(c.veto==='changeFalse')return false;if(c.veto==='changePrevent'&&e){e.preventDefault();return;}if(c.mode==='controlled'&&!c.hold)setOpen(next);};
 const snackbar=<Snackbar key="notice" {...(c.mode==='controlled'?{open}:{defaultOpen:c.initial})} ref={ref} id="notice" data-testid="notice" title="QA message" style={c.surfaceStyle} hidden={c.hidden} message={c.message} action={c.action?<Button variant="text" data-testid="action" onClick={()=>log('action')}>{c.actionLabel}</Button>:undefined} showCloseButton={c.close} notificationsLabel={c.label} closeText={c.closeText} priority={c.priority} autoHideDuration={c.duration} disableWindowBlurListener={c.ignoreBlur} anchorOrigin={{vertical:c.vertical,horizontal:c.horizontal}} container={c.host==='default'?undefined:()=>customHost.current} onClose={close} onOpenChange={change} onPointerEnter={()=>log('pointerEnter')} onPointerLeave={()=>log('pointerLeave')} onFocus={()=>log('focus')} onBlur={()=>log('blur')} onKeyDown={e=>log('keydown',{key:e.key})}/>;
 return <ThemeProvider theme={theme} colorScheme={c.scheme} dir={c.dir} data-harness-version="snackbar-v3" id="theme-root" style={{minHeight:'calc(100vh - 16px)',fontFamily:'Roboto, sans-serif',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',padding:8,boxSizing:'border-box'}}>
 <main><h1>Snackbar independent audit</h1><div id="sentinel"><label>Before<input id="before" aria-label="Before"/></label><Button data-testid="opener" onClick={()=>{log('open');setOpen(true)}}>Open notification</Button><Button data-testid="hide" onClick={()=>{log('hide');setOpen(false)}}>Hide notification</Button><button id="native">Native keyboard control</button><label>After<input id="after" aria-label="After"/></label></div>
 <div id="bare-hidden" hidden={c.hidden}>Bare hidden notification</div>
 <div id="ua-auto" style={{background:'red',color:'yellow',border:'2px solid blue'}}>Auto colors</div><div id="ua-none" style={{background:'red',color:'yellow',border:'2px solid blue',forcedColorAdjust:'none'}}>No color adjustment</div>
 <p>Current task remains available while feedback is shown.</p><div id="custom-host" ref={customHost} style={c.host==='transformed'?{transform:'translateZ(0)',position:'relative',width:240,height:180,overflow:'hidden',border:'2px solid teal'}:{}}/>
 <div id="constraint" style={c.constraint?{width:170,height:65,overflow:'hidden',border:'2px solid purple'}:{}}>{!c.nested&&snackbar}</div>
 <Button data-testid="dialog-opener" onClick={()=>setDialog(true)}>Open dialog</Button><Dialog open={dialog} onClose={(e,reason)=>{log('dialogClose',{reason});setDialog(false)}}><DialogTitle>Notification integration</DialogTitle><DialogContent><label>Dialog input<input aria-label="Dialog input"/></label><Button data-testid="nested-open" onClick={()=>setOpen(true)}>Notify in dialog</Button><button onClick={()=>setDialog(false)}>Close dialog</button>{c.nested&&snackbar}</DialogContent></Dialog>
 </main>{c.footer&&<footer style={{position:'fixed',bottom:0,left:0,right:0,height:64,background:'#dee',display:'flex',justifyContent:'center',alignItems:'center'}}><button id="footer-target">Frequently used footer action</button></footer>}</ThemeProvider>;
}
function App(){const [state,setState]=useState({config:defaults,key:0});window.qa={...window.qa,patch:config=>setState(s=>({...s,config:{...s.config,...config}})),mount:config=>{window.qaEvents=[];setState(s=>({config:{...defaults,...config},key:s.key+1}));},read:()=>window.qaEvents};return <Consumer key={state.key} config={state.config}/>;}
createRoot(document.getElementById('root')).render(<App/>);
