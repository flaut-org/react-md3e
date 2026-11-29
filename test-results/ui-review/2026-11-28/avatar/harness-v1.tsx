import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Avatar, ThemeProvider, List, ListItem, Dialog, DialogTitle, DialogContent, Popover } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';

const source = '/qa-avatar-network/static.svg';
window.avatarEvents = [];
window.avatarRefs = {};
const log = (type, event) => window.avatarEvents.push({ type, source: event?.currentTarget?.currentSrc, time: performance.now() });

function App() {
  const [src, setSrc] = useState(undefined);
  const [counter, setCounter] = useState(0);
  const [scheme, setScheme] = useState('light');
  const [rtl, setRtl] = useState(false);
  const [dialog, setDialog] = useState(false);
  const choose = (name) => { setCounter((n) => n + 1); setSrc(name ? `/qa-avatar-network/${name}.svg?${counter}` : undefined); };
  return <ThemeProvider colorScheme={scheme} data-harness-version="avatar-v1" dir={rtl ? 'rtl' : 'ltr'}>
    <style>{`body{margin:0;font-family:Roboto,sans-serif}main{padding:24px;color:var(--md-sys-color-on-surface);background:var(--md-sys-color-surface);min-height:100vh;box-sizing:border-box}h1{font-size:24px}h2{font-size:18px;margin:24px 0 12px}.matrix{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}.sample{padding:10px;border:1px solid #888;border-radius:6px;min-width:0}.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.caption{font-size:13px;margin-top:8px}.controls{display:flex;gap:6px;flex-wrap:wrap}button{font:inherit;padding:6px 10px}.dynamic-row{display:flex;align-items:center;gap:12px;height:56px}.narrow{display:flex;width:120px;border:1px solid;overflow:auto;gap:8px}.enlarged{font-size:200%}.hidden-control{display:flex;gap:20px;align-items:center;min-height:56px}.bare-pic{width:40px;height:40px}.native-label{display:block}#lazy-region{margin-top:4500px}output{display:block;white-space:pre-wrap}`}</style>
    <main id="audit-root">
      <h1>Avatar independent QA</h1>
      <div className="controls"><button id="before">Before avatars</button><button id="scheme" onClick={() => setScheme((s) => s === 'light' ? 'dark' : 'light')}>Toggle scheme</button><button id="direction" onClick={() => setRtl((v) => !v)}>Toggle direction</button></div>
      <h2>Sizes and shapes</h2>
      <div className="matrix" id="size-matrix">{['small','medium','large'].flatMap((size) => ['circular','rounded','square'].map((variant) => <div className="sample" key={`${size}-${variant}`}><Avatar id={`${size}-${variant}`} size={size} variant={variant} alt={`${size} ${variant}`}>AM</Avatar><div className="caption">{size} / {variant}</div></div>))}</div>
      <h2>Sources, names and fallback</h2>
      <div className="matrix" id="fallback-matrix">
        <div className="sample"><Avatar id="static-photo" src={source} alt="Photo identity" /><div className="caption">Wide source; circle crop</div></div>
        <div className="sample"><Avatar id="srcset-only" srcSet="/qa-avatar-network/srcset.svg 1x, /qa-avatar-network/srcset2.svg 2x" alt="SrcSet identity" imgProps={{ sizes: '40px', decoding: 'async' }} /><div className="caption">srcSet only</div></div>
        <div className="sample"><Avatar id="automatic" alt="   Alex Morgan" /><div className="caption">trimmed initial A</div></div>
        <div className="sample"><Avatar id="unicode" alt="👩🏽‍💻 Coder" /><div className="caption">first Unicode codepoint 👩</div></div>
        <div className="sample"><Avatar id="silhouette" /><div className="caption">decorative silhouette</div></div>
        <div className="sample"><Avatar id="aria-label" alt="Unused alt" aria-label="Chosen name">CN</Avatar><div className="caption">aria-label override</div></div>
        <div className="sample"><span id="person-label">Labelled person</span><Avatar id="aria-labelledby" aria-labelledby="person-label">LP</Avatar></div>
        <div className="sample"><Avatar id="suppressed" alt="Suppressed person" aria-hidden="true">SP</Avatar><div className="caption">explicit aria-hidden</div></div>
        <div className="sample"><Avatar id="long-children" alt="Long fallback">ABCDEFGHIJK</Avatar><div className="caption">long consumer fallback (clip allowed)</div></div>
      </div>
      <h2>Image lifecycle</h2>
      <div className="controls">{['slow','success','error','recovery','old','new'].map((name) => <button id={`choose-${name}`} key={name} onClick={() => choose(name)}>{name}</button>)}<button id="choose-empty" onClick={() => choose(undefined)}>no source</button></div>
      <div className="dynamic-row"><Avatar id="dynamic" alt="Sam Rivers" src={src} ref={(node) => { window.avatarRefs.dynamic = node; }} imgProps={{ ref: (node) => { window.avatarRefs.dynamicImage = node; }, onLoad: (e) => log('load',e), onError: (e) => log('error',e), loading: 'eager', draggable: false, 'data-image-prop': 'forwarded' }}>SR</Avatar><span id="neighbor">Stable neighbor</span></div>
      <h2>Native props and visibility</h2>
      <div className="sample" id="native-panel"><div className="hidden-control"><div><span className="native-label">Avatar hidden=true</span><Avatar id="root-hidden" hidden title="Must be hidden" alt="Hidden person">HP</Avatar></div><div><span className="native-label">bare span hidden=true</span><span id="bare-hidden" hidden>BARE HIDDEN</span></div></div>
      <div className="hidden-control"><div><span className="native-label">imgProps.hidden</span><Avatar id="image-hidden" src={source} imgProps={{ hidden: true }} alt="Hidden image">HI</Avatar></div><div><span className="native-label">bare img hidden=true</span><img id="bare-image-hidden" className="bare-pic" src={source} alt="Bare hidden image" hidden /></div></div>
      <Avatar id="forwarded" title="Forwarded span" data-native="passed" tabIndex={0} ref={(node) => { window.avatarRefs.root = node; }} onClick={(e) => log('root-click',e)} alt="Explicitly focusable">EF</Avatar><span id="forward-label">Native span callback/ref test</span></div>
      <button id="after">After avatars</button>
      <h2>Constrained composition</h2><div className="narrow" id="narrow"><Avatar id="constrained" size="large" alt="Constrained">AB</Avatar><span>Text wraps here</span></div>
      <div className="enlarged"><List><ListItem primary="Alexandria Morgan with a long name" secondary="Trip organizer" leading={<Avatar id="in-list">AM</Avatar>} leadingKind="avatar" /></List></div>
      <ThemeProvider colorScheme="dark"><div className="sample"><Avatar id="nested-dark" alt="Dark scope">DS</Avatar><span>Nested dark scope</span></div></ThemeProvider>
      <h2>Nested overlay integration</h2><button id="open-dialog" onClick={() => setDialog(true)}>Open identity dialog</button>
      <Dialog open={dialog} onClose={() => setDialog(false)}><DialogTitle>Identity</DialogTitle><DialogContent><Avatar id="dialog-avatar" src={source} alt="Dialog identity">DI</Avatar><Popover aria-label="Nested identity" trigger={<button id="open-popover">Open nested identity</button>}><Avatar id="popover-avatar" src={source} alt="Popover identity">PI</Avatar><button id="nested-action" onClick={(e) => log('nested-action',e)}>Confirm identity</button></Popover><button id="close-dialog" onClick={() => setDialog(false)}>Close identity dialog</button></DialogContent></Dialog>
      <section id="lazy-region"><h2>Offscreen lazy image</h2><Avatar id="lazy" src="/qa-avatar-network/lazy.svg" alt="Lazy identity" imgProps={{ loading: 'lazy', onLoad: (e) => log('lazy-load',e) }}>LI</Avatar></section>
    </main>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App />);
