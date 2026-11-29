import React from 'react';
import {createRoot} from 'react-dom/client';
import {ThemeProvider,Tooltip} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
const events=[];
window.__sourceTooltipControl={version:'source-coordination-v1',events};
const record=(id)=>(open,event)=>events.push({id,open,type:event.type,time:performance.now()});
createRoot(document.getElementById('root')!).render(<ThemeProvider data-harness-version="source-coordination-v1"><main style={{fontFamily:'Roboto, sans-serif',minHeight:'100vh',padding:40}}><h1>Uncontrolled tooltip switching</h1><div style={{display:'flex',gap:240,marginTop:180}}><Tooltip title="First contextual hint" enterDelay={30} leaveDelay={1500} onOpenChange={record('first')} data-testid="first-tip"><button id="first-trigger" type="button" style={{font:'inherit',padding:16}}>First control</button></Tooltip><Tooltip title="Second contextual hint" enterDelay={0} leaveDelay={1500} onOpenChange={record('second')} data-testid="second-tip"><button id="second-trigger" type="button" style={{font:'inherit',padding:16}}>Second control</button></Tooltip></div></main></ThemeProvider>);
