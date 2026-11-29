import React from 'react';
import{createRoot}from'react-dom/client';
import{NavigationItem,NavigationBar,ThemeProvider}from'@flaut-travel/react-md3e';
import'@fontsource/roboto/400.css';
import'@fontsource/roboto/500.css';
(window as any).events=[];
const icon=<svg viewBox="0 0 24 24" aria-label="Decorative icon"><path d="M3 3h18v18H3z"/></svg>;
createRoot(document.getElementById('root')!).render(<ThemeProvider data-harness-version="navigation-item-v2" style={{padding:24}}><main><h1>NavigationItem API edges v2</h1><input aria-label="Before edge navigation" data-testid="before"/><NavigationBar aria-label="Empty initial selection" data-testid="empty" onChange={(_event,value)=>(window as any).events.push(value)}><NavigationItem data-testid="iconOnly" value="icon" icon={icon} aria-label="Named icon destination"/><NavigationItem data-testid="disabledLink" href="#disabled" disabled onClick={()=>(window as any).events.push('disabled')}>Disabled link</NavigationItem><NavigationItem data-testid="next" value="next" icon={icon}>Next</NavigationItem></NavigationBar><NavigationBar aria-label="Router owned selection" data-testid="router"><NavigationItem data-testid="routeCurrent" selected icon={icon}>Current route</NavigationItem><NavigationItem data-testid="routeOther" icon={icon}>Other route</NavigationItem></NavigationBar><input aria-label="After edge navigation" data-testid="after"/></main></ThemeProvider>);
