import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Checkbox, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
const events:unknown[]=[];
(window as any).qaFieldset={events};
function App(){
 const [disabled,setDisabled]=useState(true);
 return <ThemeProvider data-harness-version="checkbox-fieldset-v1"><style>{`body{font-family:Roboto,sans-serif;margin:20px}main{max-width:700px}fieldset{min-inline-size:0}label{display:flex;align-items:center;gap:8px;margin:8px}button{padding:8px;margin:8px}`}</style><main><h1>Checkbox and native disabled fieldset</h1><button id="before">Before fieldset</button><form id="native-form"><fieldset disabled={disabled} id="native-fieldset"><legend><label><Checkbox data-testid="legend-custom" name="legend-custom" onChange={(e,next)=>events.push({id:'legend-custom',next,type:e.type})}/>First legend custom</label><label><input id="legend-native" type="checkbox" name="legend-native"/>First legend native</label></legend><label><Checkbox data-testid="inherited-custom" name="inherited-custom" onChange={(e,next)=>events.push({id:'inherited-custom',next,type:e.type})}/>Inherited disabled Checkbox</label><label><input id="inherited-native" type="checkbox" name="inherited-native"/>Inherited disabled native checkbox</label><label><Checkbox disabled data-testid="explicit-disabled" name="explicit-disabled" onChange={(e,next)=>events.push({id:'explicit-disabled',next,type:e.type})}/>Explicit disabled Checkbox</label></fieldset></form><button id="enable" onClick={()=>setDisabled(false)}>Enable fieldset</button><button id="after">After fieldset</button></main></ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
