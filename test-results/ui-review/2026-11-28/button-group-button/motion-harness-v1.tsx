import React from 'react';
import { createRoot } from 'react-dom/client';
import { ButtonGroup, ButtonGroupButton, ThemeProvider } from '@flaut-travel/react-md3e';
import themes from './motion-themes.json';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
const scheme = new URLSearchParams(location.search).get('scheme') === 'standard' ? 'standard' : 'expressive';
createRoot(document.getElementById('root')!).render(<ThemeProvider theme={themes[scheme]} colorScheme="light">
  <style>{`body{margin:0;font:16px Roboto,Arial}main{padding:32px;width:640px;box-sizing:border-box}h1{font-size:22px}section{padding:18px 0}#standard{width:576px}#after-marker{border-top:1px solid #888;padding-top:12px}#connected{width:380px}`}</style>
  <main data-harness-version="bgb-motion-v1" data-scheme={scheme}>
    <h1>ButtonGroupButton — {scheme} motion</h1>
    <section><ButtonGroup id="standard" selectionMode="none" variant="standard" aria-label="Standard actions"><ButtonGroupButton id="one" value="one"><span id="label-one">Previous</span></ButtonGroupButton><ButtonGroupButton id="two" value="two"><span id="label-two">Continue</span></ButtonGroupButton><ButtonGroupButton id="three" value="three"><span id="label-three">Later</span></ButtonGroupButton></ButtonGroup></section>
    <div id="after-marker">Surrounding content stays anchored</div>
    <section><ButtonGroup id="connected" defaultValue="first" aria-label="Own selection"><ButtonGroupButton id="first" value="first">First</ButtonGroupButton><ButtonGroupButton id="second" value="second">Second</ButtonGroupButton></ButtonGroup></section>
  </main>
</ThemeProvider>);
