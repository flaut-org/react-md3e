import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button, ButtonGroup, ButtonGroupButton, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
const highlight: React.CSSProperties = {background:'Highlight',color:'HighlightText',padding:'12px',border:'1px solid ButtonText'};
createRoot(document.getElementById('root')!).render(<ThemeProvider colorScheme="light"><style>{`body{margin:0;font:16px Roboto,Arial}main{padding:24px}section{margin:16px 0;padding:12px;border:1px solid #888}h1{font-size:24px}h2{font-size:18px}button{font:500 14px Roboto,Arial}#auto,#none{padding:10px;display:inline-block;margin:8px}`}</style><main data-harness-version="bgb-forced-v1"><h1>Forced-colors: selected label readability</h1>
<section><h2>Unmodified public ButtonGroupButton</h2><ButtonGroup aria-label="Forced choices" defaultValue="selected"><ButtonGroupButton id="group-selected" value="selected">Selected option</ButtonGroupButton><ButtonGroupButton id="group-unselected" value="other">Other option</ButtonGroupButton></ButtonGroup></section>
<section><h2>Shared Button comparison</h2><Button id="button-selected" variant="tonal" selected>Selected Button</Button></section>
<section><h2>Equivalent native system-color controls</h2><button id="native-ordinary">Native ordinary</button> <button id="native-flat" style={highlight}>Native Highlight text</button> <button id="native-nested" style={highlight}><span>Native Highlight span</span></button> <button id="native-none" style={{...highlight,forcedColorAdjust:'none'}}><span>Native span, adjustment none</span></button></section>
<section><h2>Actual UA adjustment control</h2><div id="auto" style={{color:'red',background:'yellow'}}>Auto adjustment red/yellow</div><div id="none" style={{color:'red',background:'yellow',forcedColorAdjust:'none'}}>None adjustment red/yellow</div></section>
</main></ThemeProvider>);
