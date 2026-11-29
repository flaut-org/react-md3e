import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AppBar, IconButton, Search, Popover, PopoverClose, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const params = new URLSearchParams(location.search);
const initial = Object.fromEntries(params);
const rootStyle = document.createElement('style');
rootStyle.textContent = `html {font-size:${initial.font || 16}px} body {margin:0;font-family:Roboto,sans-serif} *{box-sizing:border-box} #setup {display:flex;gap:8px;flex-wrap:wrap;padding:8px;background:#e8e8e8;color:#151515;font:12px Roboto,sans-serif} #panel {height:420px;overflow:auto;max-width:100%;margin:auto;position:relative;isolation:isolate} #panel.window {height:auto;overflow:visible} #content {height:1600px;padding:18px;background:repeating-linear-gradient(#eee9fb 0px,#eee9fb 49px,#f9f5ff 50px,#f9f5ff 99px);color:#222} #content p{margin:20px 0} #other {height:90px;overflow:auto;background:#ddd} .heading-reset {font:inherit;margin:0} .surface-probe {position:absolute;visibility:hidden;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface)} #gallery{display:grid;gap:16px;margin:auto;max-width:640px} #panel.tall .nav-tall{height:96px;min-width:48px} button,input,select{font:inherit} #extra{position:relative;overflow:auto;height:100px;background:#fafafa} #extra div {height:500px} #after {padding:16px} `;
document.head.append(rootStyle);
(window as any).auditEvents = [];
function log(type: string, detail: unknown = null) { (window as any).auditEvents.push({time:performance.now(),type,detail}); }

function Audit() {
  const [variant,setVariant] = useState<any>(initial.v || 'largeFlexible');
  const [behavior,setBehavior] = useState<any>(initial.b || 'exitUntilCollapsed');
  const [target,setTarget] = useState(initial.target || 'nearest');
  const [long,setLong] = useState(initial.title || 'short');
  const [mode,setMode] = useState<any>(initial.mode || 'light');
  const [override,setOverride] = useState(initial.override || 'auto');
  const [count,setCount] = useState(0);
  const [value,setValue] = useState('preserve-me');
  const panelRef = useRef<HTMLDivElement>(null);
  const otherRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const resolver = useCallback(() => target === 'other' ? otherRef.current : target === 'window' ? window : panelRef.current, [target]);
  const title = long === 'long' ? (initial.dir === 'rtl' ? 'مجموعة الرحلات المحفوظة للعائلة والأصدقاء خلال العطلات الطويلة في أنحاء العالم' : 'A collection of saved journeys for family and friends across the world during the long holiday') : long === 'word' ? 'PneumonoultramicroscopicsilicovolcanoconiosisCollectionIdentifier' : 'Saved journeys';
  const subtitle = initial.sub === '0' ? undefined : initial.dir === 'rtl' ? 'التفاصيل والمعلومات الإضافية' : 'Recently added to your collection';
  const nav = initial.tall === '1' ? <button className="nav-tall" id="nav" aria-label="Navigate back" onClick={() => log('nav')}>←</button> : <IconButton id="nav" aria-label="Navigate back" variant="standard" onClick={() => log('nav')}>←</IconButton>;
  const actions = <><IconButton id="increment" variant="standard" aria-label={`Increment +${count}`} onClick={() => {setCount(n=>n+1);log('increment');}}><span aria-hidden="true">+{count}</span></IconButton><Popover aria-label="Header options" trigger={<IconButton id="options" variant="standard" aria-label="Open header popover">⋮</IconButton>}><p>Header options</p><button onClick={()=>log('popover-action')}>Popover action</button><PopoverClose>Close options</PopoverClose></Popover></>;
  useEffect(()=> {log('mounted');(window as any).qa = {header: headerRef.current}; document.documentElement.dataset.harnessVersion='app-bar-v3';},[]);
  return <ThemeProvider colorScheme={mode} data-harness-version="app-bar-v3" dir={initial.dir || 'ltr'} style={initial.brand === '1' ? {'--md-sys-color-surface':'#fff5ec','--md-sys-color-on-surface':'#3a1900','--md-sys-color-surface-container':'#ffe2cb','--md-sys-color-surface-container-highest':'#f3c5a0'} as any : undefined}>
    <div id="setup">
      <label>Variant <select aria-label="Variant" value={variant} onChange={e=>setVariant(e.target.value)}>{['small','mediumFlexible','largeFlexible','search'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Behavior <select aria-label="Behavior" value={behavior} onChange={e=>setBehavior(e.target.value)}>{['none','pinned','exitUntilCollapsed','enterAlways'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Target <select aria-label="Target" value={target} onChange={e=>setTarget(e.target.value)}>{['nearest','other','window','panel'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Title <select aria-label="Title content" value={long} onChange={e=>setLong(e.target.value)}>{['short','long','word'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Scheme <select aria-label="Scheme" value={mode} onChange={e=>setMode(e.target.value)}>{['light','dark'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Surface <select aria-label="Surface override" value={override} onChange={e=>setOverride(e.target.value)}>{['auto','false','true'].map(x=><option key={x}>{x}</option>)}</select></label>
      <button id="refcheck" onClick={()=>log('header-ref',{tag:headerRef.current?.tagName,id:headerRef.current?.id})}>Check ref</button>
    </div>
    {initial.case === 'gallery' ? <main id="gallery">{['small','mediumFlexible','largeFlexible'].flatMap((v:any)=>[false,true].map(s=><AppBar key={v+String(s)} data-testid={v+(s?'-subtitle':'')} title={v} subtitle={s ? 'Recently added' : undefined} navigationIcon={nav} actions={actions} variant={v} position="static" />))}<AppBar data-testid="search-gallery" variant="search" position="static" title="Ignored title" subtitle="Ignored subtitle" navigationIcon={nav} actions={actions}><Search label="Gallery search" /></AppBar></main> : <>
    <div id="panel" className={`${initial.window === '1' ? 'window' : ''} ${initial.tall === '1' ? 'tall' : ''}`} ref={panelRef} style={{width:initial.width || 640, transform: initial.transform === '1' ? 'translateZ(0)' : undefined}}>
      <AppBar id="bar" data-testid="audit-bar" aria-label="Page header" ref={headerRef} variant={variant} title={<h1 id="single-title" className="heading-reset">{title}</h1>} subtitle={subtitle} titleAlign={initial.align === 'center' ? 'center' : 'start'} position={(initial.position || 'sticky') as any} scrollBehavior={behavior} scrollTarget={target === 'nearest' ? undefined : resolver} scrolled={override === 'auto' ? undefined : override === 'true'} navigationIcon={nav} actions={actions}>
        {variant === 'search' ? <Search label="Search journeys" value={value} onChange={(_e,v)=>{setValue(v);log('search-change',v);}} onOpenChange={(open)=>log('search-open',open)}><button id="result" onClick={()=>log('search-result')}>Explore result</button></Search> : initial.custom === '1' ? <input id="custom-input" aria-label="Custom title input" value={value} onChange={e=>setValue(e.target.value)} /> : undefined}
      </AppBar>
      <div id="content" onClick={()=>log('content-click')}>
        <button id="first-content">First content action</button>
        <p id="content-reference">Scroll content underneath the reserved AppBar frame.</p>
        <div id="extra"><div>Nested scroll control</div></div>
        {Array.from({length:18},(_,i)=><p key={i}>Row {i+1}: saved journey collection content.</p>)}
        <button id="last-content">Last content action</button>
      </div>
    </div>
    <div id="other" ref={otherRef}><div style={{height:1500}}>Separate explicit scroll target</div></div>
    <div id="after"><button id="after-button">After panel</button></div>
    </>}
    <span className="surface-probe" id="surface-probe">color probe</span>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<Audit />);
