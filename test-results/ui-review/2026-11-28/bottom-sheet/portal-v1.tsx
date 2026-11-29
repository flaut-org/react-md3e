import React, { useCallback, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BottomSheet, ThemeProvider, Button } from '@flaut-travel/react-md3e';
const q = new URLSearchParams(location.search);
function App(){
 const ref=useRef<HTMLDivElement>(null);const [host,setHost]=useState(false);const [open,setOpen]=useState(false);const calls=useRef<any[]>([]);
 const resolve=useCallback(()=>{const node=q.get('host')==='early'?document.getElementById('early-host'):ref.current;calls.current.push({at:performance.now(),id:node?.id||null});return node;},[]);
 (window as any).qa={calls:calls.current};
 return <ThemeProvider data-harness-version="bottom-sheet-portal-v1"><h1>Portal controls</h1><Button onClick={()=>setHost(true)}>Mount late host</Button><BottomSheet aria-label="Portal sheet" trigger={<Button>Open portal sheet</Button>} container={resolve} {...(q.get('controlled')==='1'?{open,onOpenChange:(next:boolean)=>setOpen(next)}:{})}><input aria-label="Portal content"/></BottomSheet>{(q.get('host')==='sibling'||host)&&<div id="late-host" ref={ref}/>}</ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
