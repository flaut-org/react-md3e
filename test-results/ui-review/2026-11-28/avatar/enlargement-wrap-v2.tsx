import React from 'react';
import { createRoot } from 'react-dom/client';
import { Avatar, List, ListItem, ThemeProvider } from '@flaut-travel/react-md3e';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
document.documentElement.style.fontSize='200%';
function App(){return <ThemeProvider data-harness-version="avatar-enlargement-wrap-v2"><style>{`body{margin:0;font:16px Roboto,sans-serif}main{padding:20px;color:var(--md-sys-color-on-surface);background:var(--md-sys-color-surface)}h1{font:500 22px Roboto;margin:0 0 12px}h2{font:500 16px Roboto}.matrix{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.card{padding:12px;border:1px solid #aaa;border-radius:8px}.sample{min-height:85px;border-bottom:1px dotted #999;margin-bottom:10px;padding-bottom:8px}.caption{font:12px/18px Roboto;margin:0 0 8px}.native{font:500 1rem/1.5rem Roboto;letter-spacing:.0125rem;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;border-radius:9999px;background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);overflow-wrap:anywhere}`}</style><main><h1>Root font200%: direct text / wrapping controls</h1><div className="matrix">{[['small',32],['medium',40],['large',56]].map(([size,px])=><section className="card" key={size}><h2>{size} / {px}px</h2>
<div className="sample"><div className="caption">Standalone Avatar direct text AB</div><Avatar data-case="standalone-direct" data-size-control={size} size={size} alt="Alex Brown">AB</Avatar></div>
<div className="sample"><div className="caption">ListItem Avatar direct text AB</div><List><ListItem primary="Alex Brown" leading={<Avatar data-case="listitem-direct" data-size-control={size} size={size}>AB</Avatar>} leadingKind="avatar"/></List></div>
<div className="sample"><div className="caption">ListItem Avatar span child AB (original control)</div><List><ListItem primary="Alex Brown" leading={<Avatar data-case="listitem-span" data-size-control={size} size={size}><span>AB</span></Avatar>} leadingKind="avatar"/></List></div>
<div className="sample"><div className="caption">ListItem Avatar direct + consumer nowrap (control)</div><List><ListItem primary="Alex Brown" leading={<Avatar data-case="listitem-nowrap" data-size-control={size} size={size} style={{whiteSpace:'nowrap'}}>AB</Avatar>} leadingKind="avatar"/></List></div>
<div className="sample"><div className="caption">Bare rem mask + overflow-wrap:anywhere, direct AB</div><span data-case="native-anywhere" data-size-control={size} className="native" style={{width:px,height:px}}>AB</span></div>
</section>)}</div></main></ThemeProvider>}
createRoot(document.getElementById('root')).render(<App/>);
