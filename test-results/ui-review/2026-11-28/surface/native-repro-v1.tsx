import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Surface } from '@flaut-travel/react-md3e/surface';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

(window as any).nativeEvents = [];
const log = (kind: string) => (window as any).nativeEvents.push(kind);
const clipStyle = { width:160,height:96,borderRadius:28,overflow:'hidden',position:'relative',background:'#e8def8',marginTop:20 } as const;
const childStyle = { position:'absolute',left:-10,top:-10,width:120,height:42,background:'#17633d',color:'white',border:0 } as const;

function App() {
  const [hidden, setHidden] = useState(true);

  return <ThemeProvider colorScheme="light" data-harness-version="surface-native-v1" style={{padding:24,fontFamily:'Arial,sans-serif'}}>
    <h1>Surface native attribute control</h1>
    <button id="toggle-hidden" onClick={() => setHidden(!hidden)}>Toggle native hidden ({String(hidden)})</button>
    <p>Surface below receives hidden=true. The plain div uses the identical native attribute.</p>
    <Surface id="minimal-hidden-surface" hidden={hidden} color="errorContainer"><button id="minimal-hidden-action" onClick={() => log('hidden-action')}>This Surface action should be hidden</button></Surface>
    <div id="minimal-hidden-div" hidden={hidden}><button id="minimal-div-action">This native action should be hidden</button></div>
    <h2>Clipped corners: Surface and native CSS</h2>
    <div style={{display:'flex',gap:60,marginBottom:24}}>
      <div><p>Surface clip=true</p><Surface id="minimal-clip-surface" shape="extraLarge" clip style={{width:160,height:96,position:'relative'}} color="secondaryContainer"><button id="minimal-surface-child" style={childStyle} onClick={() => log('surface-corner')}>Surface child</button></Surface></div>
      <div><p>Native CSS control</p><div id="minimal-clip-native" style={clipStyle}><button id="minimal-native-child" style={childStyle} onClick={() => log('native-corner')}>Native child</button></div></div>
    </div>
    <h2>Native keyboard controls</h2>
    <button id="keyboard-before">Before</button>
    <div id="plain-keyboard"><button id="plain-button" onClick={() => log('plain-button')}>Plain button</button><a id="plain-link" href="#native-heading">Plain link</a><input id="plain-input" aria-label="Plain input"/></div>
    <Surface id="surface-keyboard"><button id="surface-button" onClick={() => log('surface-button')}>Surface button</button><a id="surface-link" href="#native-heading">Surface link</a><input id="surface-input" aria-label="Surface input"/></Surface>
    <button id="keyboard-after">After</button>
    <h2 id="native-heading">Inline semantics</h2>
    <p id="native-inline">Before <span id="plain-span">native inline span</span> after</p>
    <p id="surface-inline">Before <Surface id="surface-span" component="span" color="primaryContainer">Surface span</Surface> after</p>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
