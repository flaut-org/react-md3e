import React from 'react';import{createRoot}from'react-dom/client';import{Button,ThemeProvider}from'@flaut-travel/react-md3e';import'@fontsource/roboto/400.css';import'@fontsource/roboto/500.css';
window.hiddenEvents=[];
const click=(name:string)=>(e:any)=>{e.preventDefault();window.hiddenEvents.push(name);};
createRoot(document.getElementById('root')!).render(<ThemeProvider data-harness-version="button-native-hidden-v3" style={{fontFamily:'Roboto',padding:24}}>
<h1>Button native hidden control</h1><p>No consumer display overrides. Hidden=true controls should not appear.</p><button data-testid="before">Start navigation</button>
<h2>Hidden native controls</h2><div><button data-testid="native-hidden" hidden onClick={click('native-hidden')}>Hidden native button</button></div><div><a data-testid="native-anchor-hidden" hidden href="#" onClick={click('native-anchor-hidden')}>Hidden native anchor</a></div>
<h2>Hidden library controls</h2><div><Button data-testid="library-hidden" hidden onClick={click('library-hidden')}>Hidden library button</Button></div><div><Button data-testid="fullwidth-hidden" hidden fullWidth onClick={click('fullwidth-hidden')}>Hidden fullWidth button</Button></div><div><Button data-testid="link-hidden" hidden href="#" onClick={click('link-hidden')}>Hidden library link</Button></div>
<h2>Visible controls</h2><button data-testid="native-visible" hidden={false} onClick={click('native-visible')}>Visible native button</button><Button data-testid="library-visible" hidden={false} onClick={click('library-visible')}>Visible library button</Button><Button data-testid="link-visible" hidden={false} href="#" onClick={click('link-visible')}>Visible library link</Button><button data-testid="after">End navigation</button>
</ThemeProvider>);
