import React,{useState,useRef,useEffect,useCallback} from 'react';
import {createRoot} from 'react-dom/client';
import {SideSheet,ThemeProvider,Button,Typography,Popover,Autocomplete} from '@flaut-travel/react-md3e';
import themes from '../../../../stories/themes.generated.json';
import schemes from '../../../../stories/motion-schemes.generated.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const q=new URLSearchParams(location.search);const standard=q.has('standard');const c=q.get('control');const theme=themes[q.get('brand')||'material'];const motion=schemes[q.get('motion')||'expressive'];
document.documentElement.dir=q.get('inheritedDir')||'ltr';
window.qaEvents=[];const log=(type,extra={})=>window.qaEvents.push({type,time:performance.now(),...extra});
const stableContainer=()=>document.getElementById('late-host');
function App(){
 const [open,setOpen]=useState(q.has('open'));const [nested,setNested]=useState(false);const field=useRef(null);const final=useRef(null);const panel=useRef(null);const host=useRef(null);const getStableHost=useCallback(()=>host.current,[]);
 useEffect(()=>{window.qaApi={open:()=>setOpen(true),close:()=>setOpen(false),ref:()=>panel.current,events:()=>window.qaEvents,dir:(v)=>{document.documentElement.dir=v;},host:()=>host.current};document.documentElement.dir=q.get('inheritedDir')||'ltr';},[]);
 const content=<>
 <label style={{display:'block'}}>Setting note<input id="note" aria-label="Setting note" defaultValue="Initial value" ref={field} style={{boxSizing:'border-box',width:'100%',font:'inherit'}} /></label>
 <p>Choose travel settings while keeping context visible. Readable text wraps within the surface.</p>
 <div id="swipe-area" style={{height:65,background:'color-mix(in srgb,currentColor 8%,transparent)',touchAction:'pan-y'}}>Swipe area</div>
 <div id="swipe-ignore" data-base-ui-swipe-ignore="" style={{height:50,background:'color-mix(in srgb,currentColor 12%,transparent)',touchAction:'none'}}>Ignored gesture</div>
 <Popover aria-label="Child popover" trigger={<Button id="child-popover">Child popover</Button>}><input aria-label="Child value"/><Button>Child action</Button></Popover>
 <Autocomplete label="Nested destination" options={['Paris','Rome','Tokyo']}/>
 <SideSheet aria-label="Child sheet" trigger={<Button>Child sheet</Button>}><input aria-label="Child sheet input"/></SideSheet>
 {q.has('long')&&Array.from({length:25},(_,i)=><p key={i}>Item {i+1}: Secondary information with ordinary words and wrapping text for constrained vertical scrolling. Details must remain reachable without moving the primary page.</p>)}
 <Button id="last-control">Last content action</Button>
 </>;
 const sheet=<SideSheet id="qa-sheet" data-testid="qa-panel" ref={panel} aria-label="Travel preferences" variant={standard?'standard':'modal'} anchor={q.get('anchor')||undefined} dir={q.get('dir')||undefined} trigger={standard?undefined:<Button id="opener">Open preferences</Button>}
 {...(c?{open}:q.has('open')?{defaultOpen:true}:{})} keepMounted={q.has('keep')} disableEscapeKeyDown={q.has('disableEscape')} disableSwipe={q.has('disableSwipe')}
 container={q.has('sibling')?getStableHost:q.has('late')?stableContainer:q.has('custom')?()=>host.current:undefined} initialFocus={q.has('noFocus')?false:q.has('focus')?field:undefined} finalFocus={q.has('focus')?final:undefined}
 showCloseButton={!q.has('noClose')} closeText={q.has('localized')?'Fermer les préférences':undefined}
 hidden={q.has('hidden')||undefined} onClick={()=>log('panel-click')}
 header={<Typography component="h2" variant="titleLarge">Travel preferences</Typography>}
 actions={<Button id="save" onClick={()=>{log('save');if(c){setOpen(false);}}}>Save settings</Button>}
 onOpenChange={(next,event)=>{log('change',{next,event:event.type,cancelable:event.cancelable,defaultPrevented:event.defaultPrevented});if(q.get('veto')==='change'){return false;}if(q.get('veto')==='changePrevent'){event.preventDefault();}if(c==='update'){setOpen(next);}}}
 onClose={(event,reason)=>{log('close',{reason,event:event.type,cancelable:event.cancelable,defaultPrevented:event.defaultPrevented});if(q.get('veto')==='close'){return false;}if(q.get('veto')==='prevent'){event.preventDefault();}}}
 onOpenChangeComplete={(next)=>log('complete',{next})}>
 {content}
 </SideSheet>;
 const vars={...theme.cssVariables,...motion.cssVariables,...(q.has('largeText')?{'--md-sys-typescale-body-large-size':'32px','--md-sys-typescale-body-large-line-height':'48px'}:{})};
 return <ThemeProvider data-harness-version="v4" data-testid="scope" theme={{...theme,...motion,cssVariables:vars}} colorScheme={q.get('scheme')||'light'} style={{minHeight:'100vh',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)',fontFamily:'Roboto,sans-serif',padding:16,boxSizing:'border-box'}}>
 <h1>SideSheet independent QA</h1><label>Before sheet <input id="before" aria-label="Before sheet"/></label>
 {!q.has('sibling')&&<div id="custom-host" ref={host}/>}
 <div id="frame" style={q.has('constrain')?{width:240,height:120,overflow:'hidden',transform:'translateZ(0)',border:'2px solid red'}:standard?{display:'flex',width:q.has('narrowParent')?480:'min(100%,900px)',maxWidth:'100%',gap:16,border:'1px solid'}:{}}>
 {standard&&<div id="primary" style={{flex:'1 1 0',minWidth:0}}>Primary content remains usable <input aria-label="Primary task" style={{maxWidth:'100%',boxSizing:'border-box'}}/></div>}
 {sheet}
 </div>
 {q.has('sibling')&&<div id="custom-host" ref={host}/>}
 <label>After sheet <input id="after" ref={final} aria-label="After sheet"/></label><Button id="outside" onClick={()=>log('outside')}>Outside action</Button>
 <button id="native-button">Native control</button><input aria-label="Native input"/>
 <div id="forced-auto" style={{forcedColorAdjust:'auto',backgroundColor:'rgb(12,34,56)',color:'rgb(123,234,111)'}}>Forced auto</div><div id="forced-none" style={{forcedColorAdjust:'none',backgroundColor:'rgb(12,34,56)',color:'rgb(123,234,111)'}}>Forced none</div>
 <div style={{height:1200}}>Body scroll control</div>
 </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
