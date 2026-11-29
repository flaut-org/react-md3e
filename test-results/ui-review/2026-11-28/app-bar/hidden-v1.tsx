import React from 'react';
import {createRoot} from 'react-dom/client';
import {AppBar,ThemeProvider} from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
function App(){return <ThemeProvider data-harness-version="app-bar-hidden-v1"><main><h1>Native hidden contract control</h1><p>All three headers below have hidden=true and no consumer display override.</p><button id="before">Before hidden headers</button><header id="native-hidden" hidden><p>Native hidden header</p><button id="native-action">Native hidden action</button></header><AppBar id="hidden-static" hidden title="Hidden static AppBar" position="static" actions={<button id="static-action">Hidden static action</button>}/><AppBar id="hidden-auto" hidden title="Hidden scrolling AppBar" position="static" scrollBehavior="pinned" actions={<button id="auto-action">Hidden automatic action</button>}/><button id="after-hidden">After hidden headers</button></main></ThemeProvider>};
createRoot(document.getElementById('root')!).render(<App/>);
