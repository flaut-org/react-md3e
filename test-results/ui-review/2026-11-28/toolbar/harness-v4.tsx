import React, {useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Toolbar,ToolbarOverflow,Button,IconButton,Fab,Divider,Menu,MenuItem,Dialog,DialogTitle,DialogContent} from '@flaut-travel/react-md3e';
import {ThemeProvider} from '@flaut-travel/react-md3e';
import themes from './themes-v1.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const p=new URLSearchParams(location.search);
const scene=p.get('scene')||'basic';
if(p.get('large')==='1')document.documentElement.style.fontSize='200%';
const vertical=p.get('vertical')==='1';
const rtl=p.get('rtl')==='1';
const width=Number(p.get('width')||800);
const log=(name,extra={})=>{window.qaEvents.push({name,...extra,at:performance.now()});};
window.qaEvents=[];
function CustomControl(props){return <div {...props} ref={props.ref} role="button" tabIndex={0} style={{minWidth:48,minHeight:48,display:'grid',placeItems:'center',border:'1px solid currentColor'}} onKeyDown={e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();props.onClick?.(e);}}}/>;}
function App(){
 const [expanded,setExpanded]=useState(true);
 const [items,setItems]=useState(['One','Two','Three']);
 const [wide,setWide]=useState(false);
 const [dialog,setDialog]=useState(false);
 const [hidden,setHidden]=useState(false);
 const scroll=useRef(null);
 const rootRef=useRef(null);
 const action=(name,props={})=><IconButton key={name} data-testid={name.toLowerCase().replaceAll(' ','-')} aria-label={name} variant="standard" onClick={()=>log(name)} {...props}>{name[0]}</IconButton>;
 const basic=<>{action('One')}{action('Disabled',{disabled:true})}{action('Two')}{action('Three')}</>;
 const button=(name,props={})=><Button key={name} variant="text" style={p.get('noshink')==='1'?{flexShrink:0}:undefined} onClick={()=>log(name)} {...props}>{name}</Button>;
 const chosenTheme=themes[p.get('scheme')==='standard'?'standard':p.get('brand')==='custom'?'custom':'expressive'];
 let content;
 if(scene==='basic'||scene==='passive'||scene==='dynamic'||scene==='edit'){
   const controls=scene==='dynamic'?items.map(n=>action(n,{onClick:()=>{log(n);if(n==='Two')setItems(v=>v.filter(x=>x!==n));}})):scene==='edit'?<>{action('One')}<CustomControl data-testid="custom-control" onClick={()=>log('Custom')}>Custom</CustomControl><input aria-label="Native editor" defaultValue="abcdef"/><select aria-label="Native select" defaultValue="a"><option value="a">A</option><option value="b">B</option></select><input aria-label="Native range" type="range" defaultValue="40"/><div contentEditable suppressContentEditableWarning aria-label="Editable text" role="textbox" tabIndex={0}>editable</div></>:basic;
   content=<><input id="before" aria-label="Before toolbar"/><Toolbar data-testid="subject" ref={rootRef} aria-label="QA actions" variant={p.get('floating')==='1'||vertical?'floating':'docked'} orientation={vertical?'vertical':'horizontal'} dir={rtl?'rtl':'ltr'} color={p.get('color')||'standard'} keyboardNavigation={scene!=='passive'} loopFocus={p.get('loop')!=='0'} dense={p.get('dense')==='1'} shape={p.get('rounded')==='1'?'rounded':'square'}>{controls}</Toolbar><input id="after" aria-label="After toolbar"/></>;
 } else if(scene==='layout'){
   const long=p.get('long')==='1';
   const children=long?(p.get('english')==='1'?['Undo changes','Redo changes','Share document']:['Rückgängig machen','Wiederherstellen','Докладні налаштування','حفظ المستند']).map(n=>button(n)):basic;
   content=<><button onClick={()=>setWide(v=>!v)}>Resize parent</button><div data-testid="pane" style={{width:wide?Math.min(650,width*2):width,maxWidth:'100%',height:vertical?260:'auto',position:'relative',border:'1px dashed',overflow:p.get('clip')==='1'?'hidden':'visible',transform:p.get('clip')==='1'?'translateZ(0)':undefined}}><Toolbar data-testid="subject" aria-label="Layout actions" variant={p.get('floating')==='1'||vertical?'floating':'docked'} orientation={vertical?'vertical':'horizontal'} dir={rtl?'rtl':'ltr'} color={p.get('color')||'standard'} primaryAction={p.get('primary')==='1'?<Button data-testid="primary" onClick={()=>log('Publish')}>Publish</Button>:undefined} trailing={p.get('primary')==='1'?button('Settings'):undefined} fab={p.get('fab')==='1'?<Fab data-testid="fab" aria-label="Create" onClick={()=>log('Create')}>+</Fab>:undefined} position={p.get('absolute')==='1'?'absolute':'static'} placement={p.get('placement')||'bottom'}>{children}</Toolbar><div data-testid="sentinel">Next document block</div></div></>;
 } else if(scene==='motion'){
   const fab=p.get('fab')==='1';
   content=<><button data-testid="toggle" onClick={()=>{setExpanded(v=>!v);log('toggle');}}>Toggle toolbar</button><div data-testid="pane" style={{position:'relative',width,maxWidth:'100%',minHeight:vertical?500:150}}><Toolbar data-testid="subject" aria-label="Motion commands" variant="floating" orientation={vertical?'vertical':'horizontal'} dir={rtl?'rtl':'ltr'} color={p.get('color')||'vibrant'} expanded={expanded} onExpandedChange={(v,e)=>{log('expanded-request',{value:v,type:e.type});if(p.get('cancel')==='1')return false;setExpanded(v);}} primaryAction={!fab?<IconButton data-testid="primary" aria-label="Persistent action" onClick={()=>log('Primary')}>+</IconButton>:undefined} fab={fab?<Fab data-testid="fab" aria-label="Create" onClick={()=>log('Create')}>+</Fab>:undefined}>{basic}</Toolbar><div data-testid="sentinel">Next document block</div></div><button data-testid="external-collapse" onClick={()=>setTimeout(()=>setExpanded(false),150)}>Delayed collapse</button></>;
 } else if(scene==='scroll'){
   const behavior=p.get('behavior')||'collapse';
   content=<><input id="before" aria-label="Before toolbar"/><div data-testid="pane" style={{position:'relative',height:320,width,maxWidth:'100%',overflow:'hidden',border:'1px solid'}}><div data-testid="scroller" ref={scroll} style={{height:'100%',overflow:'auto'}}><div style={{height:1600,padding:20}}>Scrollable document</div></div><Toolbar data-testid="subject" aria-label="Scroll actions" variant="floating" position="absolute" placement={p.get('placement')||'bottom'} dir={rtl?'rtl':'ltr'} scrollBehavior={behavior} scrollTarget={()=>scroll.current} expanded={p.get('held')==='1'?true:undefined} onExpandedChange={(v,e)=>{log('request',{value:v,type:e.type});if(p.get('cancel')==='1')return false;}} fab={behavior==='collapse'?<Fab data-testid="fab" aria-label="Create" onClick={()=>log('Create')}>+</Fab>:undefined}>{basic}<Menu trigger={<Button variant="text" data-testid="menu-trigger">Options</Button>}><MenuItem onClick={()=>log('Menu command')}>Menu command</MenuItem></Menu></Toolbar></div><input id="after" aria-label="After toolbar"/></>;
 } else if(scene==='integration'){
   const toolbar=<Toolbar data-testid="subject" aria-label="Nested commands" variant="floating" color="vibrant"><ToolbarOverflow label="More actions" actions={['Copy','Paste','Share','Download','Archive'].map(n=>({id:n,control:button(n),menuItem:<MenuItem onClick={()=>log(n)}>{n}</MenuItem>}))}/></Toolbar>;
   content=<><button onClick={()=>setDialog(true)}>Open dialog</button><div data-testid="pane" style={{width:wide?640:220,maxWidth:'100%',position:'relative',overflow:'hidden',transform:'translateZ(0)',border:'1px dashed'}}>{toolbar}</div><button onClick={()=>setWide(v=>!v)}>Resize parent</button><Dialog open={dialog} onClose={()=>setDialog(false)}><DialogTitle>Document dialog</DialogTitle><DialogContent><div style={{width:240,maxWidth:'100%'}}>{dialog?toolbar:null}</div><Button onClick={()=>setDialog(false)}>Close dialog</Button></DialogContent></Dialog></>;
 } else if(scene==='hidden'){
   content=<><button onClick={()=>setHidden(v=>!v)}>Toggle hidden</button><Toolbar hidden={!hidden} data-testid="subject" aria-label="Hidden commands">{basic}</Toolbar><div hidden={!hidden} data-testid="native-hidden"><button>Native hidden action</button></div><input id="after" aria-label="After toolbar"/></>;
 } else if(scene==='compare'){
 const names=['Undo changes','Redo changes','Share document'];
 const rowStyle={display:'flex',width:width-48,gap:4,overflowX:'auto',marginBottom:24,border:'1px dashed'};
 content=<><h2>Floating Toolbar</h2><div style={{width}}><Toolbar data-testid="subject" variant="floating" aria-label="Compare actions">{names.map(n=>button(n))}</Toolbar></div><h2>Same Button bare flex, same row width</h2><div data-testid="bare-flex" style={rowStyle}>{names.map(n=>button(n))}</div><h2>Native nowrap controls, intrinsic minimum</h2><div data-testid="native-flex" style={rowStyle}>{names.map(n=><button key={n} style={{whiteSpace:'nowrap',minHeight:48}}>{n}</button>)}</div><h2>Native nowrap controls, explicit 48px minimum</h2><div data-testid="native-48-flex" style={rowStyle}>{names.map(n=><button key={n} style={{whiteSpace:'nowrap',minWidth:48,minHeight:48}}>{n}</button>)}</div></>;
 } else if(scene==='palette-control'){
 const glyph=<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d="M3 5H21M12 5V21" stroke="currentColor" strokeWidth="3" fill="none"/></svg>;
 const selected=(label,child)=><IconButton aria-label={label} variant="tonal" selected>{child}</IconButton>;
 content=<><h2>Toolbar selected</h2><Toolbar data-testid="subject" variant="floating" aria-label="Palette control">{selected('Inside text','T')}{selected('Inside SVG',glyph)}</Toolbar><h2>Standalone selected</h2>{selected('Outside text','T')}{selected('Outside SVG',glyph)}<h2>Bare native same system colors</h2>{['auto','none'].map(adjust=><button key={adjust} aria-pressed="true" aria-label={'Native text '+adjust} style={{display:'inline-flex',alignItems:'center',justifyContent:'center',width:48,height:48,background:'transparent',border:'1px solid ButtonText',color:'HighlightText',forcedColorAdjust:adjust}}><span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',width:40,height:40,borderRadius:'50%',background:'Highlight',color:'HighlightText'}}>T</span></button>)}<span data-testid="system-palette" style={{background:'Highlight',color:'HighlightText',forcedColorAdjust:'none'}}>Highlight / HighlightText</span></>;
 } else if(scene==='colors'){


   content=<><Toolbar data-testid="subject" aria-label="Color commands" color={p.get('color')||'standard'} variant="floating" fab={<Fab aria-label="Create">+</Fab>}><IconButton variant="standard" aria-label="Standard action">S</IconButton><IconButton variant="tonal" aria-label="Selected action" selected>T</IconButton><IconButton variant="tonal" aria-label="Unselected action" selected={false}>U</IconButton><IconButton variant="standard" aria-label="Disabled action" disabled>D</IconButton><Button variant="text">Text action</Button><Divider orientation="vertical" flexItem/></Toolbar><Button variant="tonal" data-testid="outside">Outside toolbar</Button><button id="native-fc" style={{color:'red',background:'yellow'}}>Native forced color</button></>;
 }
 return <ThemeProvider theme={chosenTheme} colorScheme={p.get('dark')==='1'?'dark':'light'}><main data-harness-version="toolbar-v4" style={{fontFamily:'Roboto, sans-serif',fontSize:p.get('large')==='1'?'200%':undefined,padding:12}} dir={rtl?'rtl':'ltr'}><h1>Toolbar QA: {scene}</h1><div style={{width,maxWidth:'100%'}}>{content}</div><output data-testid="events" aria-label="Action events"/></main></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
