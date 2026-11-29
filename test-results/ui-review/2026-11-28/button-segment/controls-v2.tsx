import React from 'react';
import {createRoot} from 'react-dom/client';
import {ButtonSegment,SegmentedButton} from '@flaut-travel/react-md3e/segmented-button';
import {ThemeProvider} from '@flaut-travel/react-md3e/theme-provider';
import standardTheme from './standard-theme.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
window.auditEvents=[];
const event=(e,v)=>window.auditEvents.push({type:'change',value:v,at:performance.now()});
const icon=<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 4h12v10H3z"/></svg>;
const mode=new URL(location.href).searchParams.get('mode');
function Pair({id,icons=false,iconOnly=false}){return <SegmentedButton id={id} aria-label={id} defaultValue="a" onChange={event} fullWidth><ButtonSegment id={`${id}-a`} value="a" icon={icons?icon:undefined} aria-label={iconOnly?'Calendar day':undefined}>{iconOnly?undefined:'Day'}</ButtonSegment><ButtonSegment id={`${id}-b`} value="b" icon={icons?icon:undefined} aria-label={iconOnly?'Calendar week':undefined}>{iconOnly?undefined:'Week'}</ButtonSegment></SegmentedButton>;}
createRoot(document.getElementById('root')).render(<ThemeProvider colorScheme="light" data-harness-version="button-segment-controls-v2"><main style={{padding:16,fontFamily:'Roboto,sans-serif'}}><h1 style={{fontSize:20}}>ButtonSegment controls</h1><div style={{maxWidth:300}}><Pair id="pair"/><p>Icon and text</p><Pair id="icontext" icons/><p>Icon only</p><Pair id="onlyicons" icons iconOnly/><p>Standard motion</p><ThemeProvider theme={standardTheme}><Pair id="standardpair"/></ThemeProvider></div>{mode!=='mobile'&&<section id="hidden-control" style={{marginTop:24}}><h2>Native hidden attribute</h2><SegmentedButton id="hidden-pair" aria-label="Hidden control" defaultValue="a" onChange={event}><ButtonSegment id="hidden-a" value="a">Visible</ButtonSegment><ButtonSegment id="hidden-b" value="b" hidden onClick={()=>window.auditEvents.push({type:'hidden-click'})}>Hidden</ButtonSegment><ButtonSegment id="hidden-c" value="c">Other</ButtonSegment></SegmentedButton><button id="bare-hidden-v2" type="button" hidden>Bare hidden</button><p>Second segment has hidden=true. Bare hidden control follows.</p></section>}</main></ThemeProvider>);
