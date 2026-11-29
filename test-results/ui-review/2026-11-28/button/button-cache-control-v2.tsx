import React,{forwardRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Button,ThemeProvider} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';import '@fontsource/roboto/500.css';
const CustomDiv=forwardRef<HTMLDivElement,React.ComponentProps<'div'>>((props,ref)=><div {...props} ref={ref}/>);
window.qaEvents=[];
createRoot(document.getElementById('root')!).render(<ThemeProvider data-harness-version="button-cache-control-20261128-v2" colorScheme="light" style={{padding:16,minHeight:'100vh',fontFamily:'Roboto',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)'}}>
<h1 style={{fontSize:20}}>Button: 280px parent</h1><p>Default styles, fullWidth. Text resized by root font-size only.</p>
<div data-testid="parent" style={{width:280,border:'1px dashed red',margin:'32px 0'}}><Button data-testid="fullwidth" fullWidth>Nach verfügbaren Flügen suchen</Button></div>
<p data-testid="neighbor">Content after the button</p>
<div style={{marginTop:32}}><Button component="div" data-testid="native-div" onClick={()=>window.qaEvents.push('native-div')}>String div</Button><Button component={CustomDiv} data-testid="custom-div" onClick={()=>window.qaEvents.push('custom-div')}>Custom div</Button></div>
</ThemeProvider>);
