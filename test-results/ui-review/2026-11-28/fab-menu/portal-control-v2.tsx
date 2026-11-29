import { useCallback, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, FabMenu, FabMenuItem } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const icon=<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></svg>;
function App(){
  const early=useRef(null);const late=useRef(null);
  const earlyContainer=useCallback(()=>early.current,[]);
  const lateContainer=useCallback(()=>late.current,[]);
  return <ThemeProvider colorScheme="light" data-harness-version="fab-menu-portal-v2" style={{minHeight:'100vh',fontFamily:'Roboto,sans-serif',background:'var(--md-sys-color-surface)',color:'var(--md-sys-color-on-surface)'}}>
    <style>{'html,body{margin:0}h1{font-size:22px;padding:24px}'}</style>
    <h1>FabMenu custom portal timing control</h1>
    <p>Both targets inherit a dark theme. Early target mounts before its menu; late target mounts after its menu.</p>
    <ThemeProvider colorScheme="dark"><div id="early-host" ref={early}/></ThemeProvider>
    <FabMenu label="Early host actions" icon={icon} style={{position:'fixed',right:360,bottom:40}} menuProps={{container:earlyContainer,'data-testid':'early-popup'}}>
      <FabMenuItem icon={icon}>Early document</FabMenuItem><FabMenuItem icon={icon}>Early folder</FabMenuItem>
    </FabMenu>
    <FabMenu label="Late host actions" icon={icon} style={{position:'fixed',right:40,bottom:40}} menuProps={{container:lateContainer,'data-testid':'late-popup'}}>
      <FabMenuItem icon={icon}>Late document</FabMenuItem><FabMenuItem icon={icon}>Late folder</FabMenuItem>
    </FabMenu>
    <ThemeProvider colorScheme="dark"><div id="late-host" ref={late}/></ThemeProvider>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
